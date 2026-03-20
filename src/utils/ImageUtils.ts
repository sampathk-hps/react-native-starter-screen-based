import {
  Asset,
  launchCamera,
  launchImageLibrary,
  PhotoQuality,
} from 'react-native-image-picker';
import { AlertUtils } from './AlertUtils';
import FileExtensionType from '../models/enums/FileExtensionType';
import { FileManageUtils } from './FilesManageUtils';
import ImagePickerErrorTypes from '../models/enums/ImagePickerErrorTypes';

export namespace ImageUtil {
  export const captureImageFromCamera = async ({
    quality,
    customFileName,
  }: {
    quality?: PhotoQuality;
    customFileName?: string;
  } = {}): Promise<Asset | null> => {
    const result = await launchCamera({
      mediaType: 'photo',
      includeBase64: true,
      quality: quality,
    });
    if (result.didCancel) {
      console.log('User cancelled image picker');
      return null;
    } else if (result.errorMessage) {
      console.log('ImagePicker Error: ', result.errorMessage);
      return null;
    } else if (result.assets && result.assets.length > 0) {
      console.log('Result found: ', result.assets[0].fileName);
      console.log('Result found: ', result.assets[0].type);

      const asset = result.assets[0];
      if (customFileName && asset.fileName) {
        const extension = asset.fileName.split('.').pop();
        asset.fileName = `${customFileName}.${extension}`;
      }

      return asset ?? null;
    } else {
      console.log('Pick image: nothing found: ', result);
      if (result.errorCode === 'camera_unavailable') {
        AlertUtils.showErrorAlert({
          message: 'Camera is not available to capture the image.',
        });
      } else if (result.errorCode === 'permission') {
        AlertUtils.showErrorAlert({
          message:
            'Please provide necessary permissions to capture the image using camera.',
        });
      }
      return null;
    }
  };

  export const pickImageFromGallery = async ({
    size,
    maxImages,
    minImages,
    extensions,
  }: {
    size?: number;
    maxImages?: number;
    minImages?: number;
    extensions?: FileExtensionType[];
  } = {}): Promise<
    | { assets: Asset[]; error?: { isError: true; errorMessage: string } }
    | ImagePickerErrorTypes
    | null
  > => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      includeBase64: true,
      selectionLimit: maxImages ?? 0,
    });
    if (result.didCancel) {
      console.log('User cancelled image picker');
      return ImagePickerErrorTypes.USER_CANCELLED;
    } else if (result.errorMessage) {
      AlertUtils.showErrorAlert({ message: result.errorMessage });
      return null;
    } else if (result.assets && result.assets.length > 0) {
      let filteredAssets = [...result.assets];
      let errorMessage = '';

      if (extensions && extensions.length > 0) {
        const originalCount = filteredAssets.length;
        filteredAssets = filteredAssets.filter(
          asset =>
            asset.fileName &&
            extensions.includes(
              FileManageUtils.getFileExtension(
                asset.fileName,
              ) as FileExtensionType,
            ),
        );
        if (filteredAssets.length < originalCount) {
          errorMessage =
            'Some images were skipped due to invalid file extensions.';
        }
      }

      if (size) {
        const originalCount = filteredAssets.length;
        filteredAssets = filteredAssets.filter(
          asset => asset.fileSize && asset.fileSize <= size * 1024 * 1024,
        );
        if (filteredAssets.length < originalCount) {
          errorMessage = errorMessage
            ? `Some images were skipped due to invalid file extensions and size limits. Maximum allowed size is ${size} MB.`
            : `Some images were skipped due to size limits. Maximum allowed size is ${size} MB.`;
        }
      }

      if (minImages && filteredAssets.length < minImages) {
        return {
          assets: [],
          error: {
            isError: true,
            errorMessage: errorMessage
              ? errorMessage
              : `Please select at least ${minImages} images.`,
          },
        };
      }

      if (maxImages && filteredAssets.length > maxImages) {
        filteredAssets = filteredAssets.slice(0, maxImages);
        errorMessage = errorMessage
          ? `${errorMessage} Only first ${maxImages} images were selected.`
          : `Only first ${maxImages} images were selected due to maximum limit.`;
      }

      return {
        assets: filteredAssets,
        ...(errorMessage && { error: { isError: true, errorMessage } }),
      };
    } else {
      console.log('Pick image: nothing found');
      return ImagePickerErrorTypes.OTHER;
    }
  };

  export const pickVideoFromGallery = async ({
    size,
    maxVideos,
    minVideos,
    extensions,
  }: {
    size?: number;
    maxVideos?: number;
    minVideos?: number;
    extensions?: FileExtensionType[];
  } = {}): Promise<
    | { assets: Asset[]; error?: { isError: true; errorMessage: string } }
    | ImagePickerErrorTypes
    | null
  > => {
    console.log('extensions-->', extensions);
    const result = await launchImageLibrary({
      mediaType: 'video',
      includeBase64: false, // usually videos are large, so avoid base64
      selectionLimit: maxVideos ?? 0,
    });

    if (result.didCancel) {
      console.log('User cancelled video picker');
      return ImagePickerErrorTypes.USER_CANCELLED;
    } else if (result.errorMessage) {
      AlertUtils.showErrorAlert({ message: result.errorMessage });
      return null;
    } else if (result.assets && result.assets.length > 0) {
      let filteredAssets = [...result.assets];
      let errorMessage = '';

      //  Extension filter (e.g., only .mp4, .mov, etc.)
      if (extensions && extensions.length > 0) {
        const originalCount = filteredAssets.length;
        filteredAssets = filteredAssets.filter(
          asset =>
            asset.fileName &&
            extensions.includes(
              FileManageUtils.getFileExtension(
                asset.fileName,
              ) as FileExtensionType,
            ),
        );
        if (filteredAssets.length < originalCount) {
          errorMessage =
            'Some videos were skipped due to invalid file extensions.';
        }
      }

      //  Size filter
      if (size) {
        const originalCount = filteredAssets.length;
        filteredAssets = filteredAssets.filter(
          asset => asset.fileSize && asset.fileSize <= size * 1024 * 1024,
        );
        if (filteredAssets.length < originalCount) {
          errorMessage = errorMessage
            ? 'Some videos were skipped due to invalid file extensions and size limits.'
            : 'Some videos were skipped due to size limits.';
        }
      }

      //  Min videos validation
      if (minVideos && filteredAssets.length < minVideos) {
        return {
          assets: [],
          error: {
            isError: true,
            errorMessage: errorMessage
              ? errorMessage
              : `Please select at least ${minVideos} videos.`,
          },
        };
      }

      //  Max videos limit
      if (maxVideos && filteredAssets.length > maxVideos) {
        filteredAssets = filteredAssets.slice(0, maxVideos);
        errorMessage = errorMessage
          ? `${errorMessage} Only first ${maxVideos} videos were selected.`
          : `Only first ${maxVideos} videos were selected due to maximum limit.`;
      }

      return {
        assets: filteredAssets,
        ...(errorMessage && { error: { isError: true, errorMessage } }),
      };
    } else {
      console.log('Pick video: nothing found');
      return ImagePickerErrorTypes.OTHER;
    }
  };
}
