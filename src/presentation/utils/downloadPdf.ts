import RNFS from 'react-native-fs';
import {Platform} from 'react-native';
import axios from 'axios';
import moment from 'moment';
import {CommonToastModel} from './ToastMessageModel';
import LocalStorageHelper from '../../infrastructure/adopter/localStorage/LocalStorageHelper';

export type DownloadPdfOptions = {
  endpoint: string;
  formData: FormData;
  fileNamePrefix?: string;
  onSuccess?: (filePath: string) => void;
  onError?: (error: any) => void;
  userDetails: any;
};

export const downloadPdf = async ({
  endpoint,
  formData,
  fileNamePrefix = 'document',
  onSuccess,
  onError,
  userDetails,
}: DownloadPdfOptions) => {
  try {
    const path = Platform.select({
      ios: RNFS.DocumentDirectoryPath,
      android: RNFS.DownloadDirectoryPath,
    });

    if (!path) throw new Error('Could not determine download path');

    const fileName = `${fileNamePrefix}_${moment().format(
      'YYYY-MM-DD_HH-mm',
    )}.pdf`;
    const filePath = `${path}/${fileName}`;

    const deviceInfo = LocalStorageHelper.get('deviceInfo', 'object') as
      | any
      | null;
    const token = LocalStorageHelper.get('UserToken', 'string') as string;

    const axiosConfig = {
      method: 'post',
      url: endpoint,
      data: formData,
      headers: {
        UUID: deviceInfo?.uuid || '',
        Token: token || '',
        UserId: userDetails.userId || '',
        Accept: 'application/pdf',
        'Content-Type': 'multipart/form-data',
      },
      responseType: 'arraybuffer' as const,
    };

    let response;
    try {
      response = await axios(axiosConfig);
    } catch (error) {
      CommonToastModel('error', 'Failed to download PDF', 3000);
      onError?.(error);
      return;
    }

    function arrayBufferToBase64(buffer: ArrayBuffer) {
      let binary = '';
      const bytes = new Uint8Array(buffer);
      const len = bytes.byteLength;
      for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      return global.btoa(binary);
    }

    const base64Data = arrayBufferToBase64(response.data);

    if (!base64Data) {
      CommonToastModel('error', 'No PDF data received', 3000);
      onError?.('No PDF data');
      return;
    }

    await RNFS.writeFile(filePath, base64Data, 'base64');
    const exists = await RNFS.exists(filePath);
    if (!exists) {
      CommonToastModel('error', 'PDF file not found after download', 3000);
      onError?.('File not found');
      return;
    }
    const stat = await RNFS.stat(filePath);
    if (!stat.size || stat.size === 0) {
      CommonToastModel('error', 'Downloaded PDF is empty', 3000);
      onError?.('Empty file');
      return;
    }

    CommonToastModel('success', 'PDF downloaded.', 3000);
    onSuccess?.(filePath);
  } catch (error) {
    CommonToastModel('error', 'Failed to download PDF', 3000);
    onError?.(error);
  }
};
