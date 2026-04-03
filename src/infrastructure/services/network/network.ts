/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, {AxiosRequestConfig, AxiosResponse, AxiosError} from 'axios';
import ReactNativeBlobUtil from 'react-native-blob-util';
import {I_User_Details_Store} from '../../../domain/repositories/IAuthRepository';
import LocalStorageHelper from '../../adopter/localStorage/LocalStorageHelper';
import {DeviceInfo} from '../../../domain/repositories/IdeviceInfoRepository';

export interface ApiClientConfig {
  baseURL: string;
  headers?: {[key: string]: string};
  params?: {[key: string]: string};
}

export interface ApiResponse<T> {
  data: T | null;
  // status: number;
  // statusText: string;
  // headers: any;
}

export interface ApiError {
  status?: number;
  statusText?: string;
  message: string;
  headers?: any;
  details?: any;
}

export interface RequestHeaders {
  UUID: string;
  Token: string;
  UserId: string;
}

export class ApiClient {
  private readonly axiosInstance;

  constructor(config: ApiClientConfig) {
    this.axiosInstance = axios.create({
      baseURL: config.baseURL,
      headers: config.headers,
      params: config.params,
    });
  }

  async get<T>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    try {
      const response: AxiosResponse = await this.axiosInstance.get(url, config);
      return {
        data: response.data,
      };
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  async post<T>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    try {
      const response: AxiosResponse = await this.axiosInstance.post(
        url,
        data,
        config,
      );
      return {
        data: response.data,
        // status: response.status,
        // statusText: response.statusText,
        // headers: response.headers,
      };
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  async put<T>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    try {
      const response: AxiosResponse = await this.axiosInstance.put(
        url,
        data,
        config,
      );
      return {
        data: response.data,
        // status: response.status,
        // statusText: response.statusText,
        // headers: response.headers,
      };
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  async delete<T>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    try {
      const response: AxiosResponse = await this.axiosInstance.delete(
        url,
        config,
      );
      return {
        data: response.data,
        // status: response.status,
        // statusText: response.statusText,
        // headers: response.headers,
      };
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  private handleError(error: AxiosError): ApiError {
    if (axios.isAxiosError(error)) {
      const apiError: ApiError = {
        message: error.message,
        status: error.response?.status,
        statusText: error.response?.statusText,
        headers: error.response?.headers,
        details: error.response?.data,
      };
      return apiError;
    }

    return {
      message: 'An unexpected error occurred.',
    };
  }
}

export function CREATE_FORMDATA<Q>(formData: any) {
  const formDataObject = new FormData();
  if (formData && Object.keys(formData).length > 0) {
    for (let key in formData) {
      formDataObject.append(key, (formData as any)[key]);
    }
  }
  return formDataObject;
}

export async function postFormDataWithImages<T>(
  url: string,
  formData: any[],
  additionalHeaders?: {[key: string]: string},
): Promise<ApiResponse<T>> {
  try {
    const headers = {
      'Content-Type': 'multipart/form-data',
      ...getHeaders(),
      ...additionalHeaders,
    };

    const response = await ReactNativeBlobUtil.fetch(
      'POST',
      url,
      headers,
      formData,
    );

    const responseData = JSON.parse(response.data);
    return {
      data: responseData,
    };
  } catch (error: any) {
    // Handle error similar to ApiClient
    if (error.response) {
      throw {
        message: error.message || 'Upload failed',
        status: error.response?.status,
        statusText: error.response?.statusText,
        headers: error.response?.headers,
        details: error.response?.data,
      } as ApiError;
    }

    throw {
      message: error.message || 'An unexpected error occurred during upload.',
    } as ApiError;
  }
}

export const getHeaders = (): RequestHeaders => {
  const deviceInfo = LocalStorageHelper.get(
    'deviceInfo',
    'object',
  ) as DeviceInfo | null;
  const token = LocalStorageHelper.get('UserToken', 'string') as string | '';
  const userDetails = LocalStorageHelper.get<I_User_Details_Store>(
    'UserDetails',
    'object',
  );

  return {
    UUID: deviceInfo?.uuid || '',
    Token: token || '',
    UserId: userDetails?.userId || '',
  };
};
