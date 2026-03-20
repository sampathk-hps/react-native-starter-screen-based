import { Platform } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import Share, { ShareOptions } from 'react-native-share';
import { encode, decode } from 'base-64';
import RNFS from 'react-native-fs';
import { PermissionsUtils } from './PermissionsUtils';
import {
  DocumentPickerResponse,
  pick,
  types,
} from '@react-native-documents/picker';
import FileExtensionType from '../models/enums/FileExtensionType';
import { AlertUtils } from './AlertUtils';

export namespace FileManageUtils {
  export function setupBase64Methods() {
    if (!global.btoa) {
      global.btoa = encode;
    }
    if (!global.atob) {
      global.atob = decode;
    }
  }

  // Working - in Android
  export async function saveBase64Pdf({
    base64String,
    fileName,
  }: {
    base64String: string;
    fileName: string;
  }): Promise<boolean> {
    try {
      console.log('file name:', fileName);
      console.log('base64String length:', base64String.length);

      if (Platform.OS === 'ios') {
        const binary = getBinaryFromBase64(base64String);
        const dirs = ReactNativeBlobUtil.fs.dirs;
        const res = await ReactNativeBlobUtil.config({
          fileCache: true,
          appendExt: 'pdf',
          path: `${dirs.DocumentDir}/${fileName}`,
        }).fetch('GET', `data:application/pdf;base64,${btoa(binary)}`);

        if (res) {
          const filePath = res.path();
          const options: ShareOptions = {
            type: 'application/pdf',
            url: filePath,
            saveToFiles: true,
          };
          const resp = await Share.open(options);
          if (resp && resp.success) {
            return true;
          }
          return false;
        } else {
          return false;
        }
      } else if (Platform.OS === 'android') {
        if (await PermissionsUtils.requestStoragePermissionAndroid()) {
          const filePath = `${RNFS.DownloadDirectoryPath}/${fileName}`;

          await RNFS.writeFile(filePath, base64String, 'base64');

          const exists = await RNFS.exists(filePath);
          if (!exists) {
            throw new Error('File creation failed');
          }

          await Share.open({
            url: `file://${filePath}`,
            type: 'application/pdf',
            saveToFiles: true,
          });
          console.log('FILE WRITTEN!');
          return true;
        } else {
          console.log('Storage permission denied');
          return false;
        }
      } else {
        console.log('Platform not supported');
        return false;
      }
    } catch (error) {
      console.log('SaveBase64Pdf Error -> ', error);
      return false;
    }
  }

  // Working - in Android
  export async function downloadFileFromUrl({
    url,
    fileName,
  }: {
    url: string;
    fileName: string;
  }): Promise<boolean> {
    try {
      const extension = getFileExtension(fileName);
      const nameWithoutExt = fileName.substring(0, fileName.lastIndexOf('.'));
      const timestamp = Date.now();
      const uniqueFileName = extension
        ? `${nameWithoutExt}_${timestamp}.${extension}`
        : `${fileName}_${timestamp}`;

      const dirs = ReactNativeBlobUtil.fs.dirs;
      const filePath = `${dirs.CacheDir}/${uniqueFileName}`;

      const res = await ReactNativeBlobUtil.config({
        fileCache: true,
        path: filePath,
      }).fetch('GET', url);

      const savedPath = res.path();

      if (!savedPath) {
        console.log('Error: file path returned null');
        return false;
      }

      if (Platform.OS === 'android') {
        await ReactNativeBlobUtil.MediaCollection.copyToMediaStore(
          {
            name: uniqueFileName,
            parentFolder: '',
            mimeType: '*/*',
          },
          'Download',
          savedPath,
        );
        await ReactNativeBlobUtil.fs.unlink(savedPath);
      } else {
        await Share.open({
          url: savedPath,
          saveToFiles: true,
        });
      }
      return true;
    } catch (err) {
      console.log('Download failed:', err);
      return false;
    }
  }

  // Working - in Android
  export const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve(reader.result as string);
      };
      reader.onerror = error => {
        reject(error);
      };
      reader.readAsDataURL(blob);
    });
  };

  // Used in iOS
  function getBinaryFromBase64(base64String: string): string {
    global.Buffer = require('buffer').Buffer;
    const byteCharacters = Buffer.from(base64String, 'base64');
    const byteArray = new Uint8Array(byteCharacters);

    let binary = '';
    const bytes = new Uint8Array(byteArray);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return binary;
  }

  export const pickDocumentFromDevice = async (
    documentTypes?: FileExtensionType[],
  ): Promise<DocumentPickerResponse | null> => {
    console.log('Doctypes: ', documentTypes);

    try {
      let type: string[] = [];
      if (documentTypes) {
        documentTypes.forEach((docType: FileExtensionType) => {
          docType === FileExtensionType.DOCX && type.push(types.docx);
          docType === FileExtensionType.DOC && type.push(types.doc);
          docType === FileExtensionType.JSON && type.push(types.json);
          docType === FileExtensionType.PDF && type.push(types.pdf);
        });
        if (type.length === 0) {
          type = [types.allFiles];
        }
      } else {
        type = [types.allFiles];
      }
      console.log('Type: ', type);

      const result = await pick({
        type: type,
      });

      if (result && result.length > 0) {
        console.log('got doc : ', result);

        return result[0];
      }
      return null;
    } catch (error) {
      console.log('Pick doc - error : ', error);
      return null;
    }
  };

  export const pickFilesFromDevice = async ({
    allowedExtensions = [],
    maxFiles = 1,
  }: { allowedExtensions?: string[]; maxFiles?: number } = {}): Promise<
    DocumentPickerResponse[] | null
  > => {
    try {
      const results: DocumentPickerResponse[] = await pick({
        type: [types.allFiles],
        allowMultiSelection: true,
      });

      // Check max files
      if (results.length > maxFiles) {
        AlertUtils.showErrorAlert({
          message: `Please select only up to ${maxFiles} files.`,
        });
        return null;
      }

      // Check allowed extensions
      if (allowedExtensions.length > 0) {
        const invalidFiles = results.filter(file => {
          const ext = file.name?.split('.').pop()?.toLowerCase() ?? '';
          return !allowedExtensions.includes(ext);
        });

        if (invalidFiles.length > 0) {
          AlertUtils.showErrorAlert({
            message: `Invalid file type: ${invalidFiles
              .map(f => f.name)
              .join(', ')}`,
          });
          return null;
        }
      }

      // Check valid filename format
      const invalidNameFiles = results.filter(file => {
        const isValidFilename = /^[a-zA-Z0-9_.-]+$/.test(file.name ?? '');
        return !isValidFilename;
      });

      if (invalidNameFiles.length > 0) {
        AlertUtils.showErrorAlert({
          message: `Invalid file name: ${invalidNameFiles
            .map(f => f.name)
            .join(
              ', ',
            )}. Allowed characters: letters, numbers, underscores, dots, and hyphens.`,
        });
        return null;
      }

      return results;
    } catch (err: unknown) {
      if (typeof err === 'object' && err !== null && 'code' in err) {
        const errorWithCode = err as { code: string };
        if (errorWithCode.code === 'DOCUMENT_PICKER_CANCELED') {
          console.log('User cancelled picker');
          return null;
        }
      }
      console.error(err);
      return null;
    }
  };

  export const getFileExtension = (fileName: string): string | null => {
    const parts = fileName.split('.');
    return parts.length > 1 ? parts[parts.length - 1] : null;
  };

  export const getFileNameFromUrl = (url: string): string | null => {
    const parts = url.split('/');
    return parts.length > 0 ? parts[parts.length - 1] : null;
  };

  export const arrayBufferToBase64 = (buffer: ArrayBuffer): string => {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return global.btoa(binary);
  };

  export async function downloadBase64File({
    base64,
    extension,
  }: {
    base64: string;
    extension: string | undefined;
  }): Promise<boolean> {
    try {
      console.log('downloadBase64File');

      if (!base64 || !extension) {
        console.log('Invalid base64 or extension');
        return false;
      }

      const hasPermission =
        await PermissionsUtils.requestStoragePermissionAndroid();
      if (!hasPermission) {
        console.log('Storage permission not granted');
        return false;
      }

      const fileName = `file.${extension}`;
      const filePath =
        Platform.OS === 'ios'
          ? `${RNFS.DocumentDirectoryPath}/${fileName}`
          : `${RNFS.DownloadDirectoryPath}/${fileName}`;

      await RNFS.writeFile(filePath, base64, 'base64');
      console.log('File saved at:', filePath);

      const shareOptions: ShareOptions = {
        url: `file://${filePath}`,
        saveToFiles: true,
        type: `application/${extension}`,
        failOnCancel: false,
      };

      await Share.open(shareOptions);
      return true;
    } catch (err) {
      console.error('Error saving or sharing file:', err);
      return false;
    }
  }

  export const extractFileName = (
    path: string,
    withExtension: boolean = true,
  ): string => {
    const segments = path.split('/');
    const fullName = segments[segments.length - 1];

    if (withExtension) {
      return fullName;
    }

    const nameWithoutExtension = fullName.split('.').slice(0, -1).join('.');
    return nameWithoutExtension;
  };
}
