import {Colors} from '../theme/theme';

interface FileIcon {
  name: string;
  color: string;
}

export const getFileIcon = (fileType: string): FileIcon => {
  const type = fileType.toLowerCase();
  if (type.includes('pdf')) {
    return {name: 'file-pdf-o', color: Colors.RedColor};
  } else if (
    type.includes('excel') ||
    type.includes('sheet') ||
    type.includes('xls') ||
    type.includes('xlsx')
  ) {
    return {name: 'file-excel-o', color: Colors.GreenColor};
  } else if (type.includes('word') || type.includes('doc')) {
    return {name: 'file-word-o', color: Colors.primary_shades_bg};
  } else if (type.includes('image')) {
    return {name: 'file-image-o', color: Colors.primary_shades_bg};
  } else {
    return {name: 'file-o', color: Colors.primary_shades_bg};
  }
};
