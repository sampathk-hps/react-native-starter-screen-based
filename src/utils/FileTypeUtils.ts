// Exported constants for extensions
export const IMAGE_EXTENSIONS = [
  'jpg',
  'jpeg',
  'png',
  'gif',
  'bmp',
  'webp',
  'svg',
  'tiff',
  'ico',
  'heic',
  'heif',
];

export const VIDEO_EXTENSIONS = [
  'mp4',
  'mov',
  'avi',
  'mkv',
  'webm',
  'wmv',
  'flv',
  'mpeg',
  '3gp',
  'm4v',
  'mpg',
];
export const DOCUMENT_EXTENSIONS = [
  'pdf',
  'doc',
  'docx',
  'xls',
  'xlsx',
  'ppt',
  'pptx',
  'txt',
  'rtf',
  'odt',
  'ods',
  'odp',
  'csv',
  'tsv',
  'epub',
  'md',
];

// File type mapping
export const FILE_TYPES = {
  IMAGE: { id: 1, extensions: IMAGE_EXTENSIONS },
  VIDEO: { id: 2, extensions: VIDEO_EXTENSIONS },
  DOCUMENT: { id: 3, extensions: DOCUMENT_EXTENSIONS },
};
// Utility function to get ID by extension
export function getFileTypeIdByExtension(extension: string): number | null {
  const normalizedExt = extension.trim().toLowerCase();

  for (const typeKey in FILE_TYPES) {
    if (
      FILE_TYPES[typeKey as keyof typeof FILE_TYPES].extensions.includes(
        normalizedExt as any,
      )
    ) {
      return FILE_TYPES[typeKey as keyof typeof FILE_TYPES].id;
    }
  }
  return null;
}

// Example usage
// console.log(getFileTypeIdByExtension('pdf')); // 3
// console.log(getFileTypeIdByExtension('jpg')); // 1
// console.log(getFileTypeIdByExtension('mp4')); // 2
