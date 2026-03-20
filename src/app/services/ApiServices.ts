import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
import axiosInstance from './AxiosInterceptor';

interface ApiError {
  status?: number;
  data?: any;
}

type Result<T, E = ApiError> =
  | {
      success: true;
      data: T;
      message: string;
    }
  | {
      success: false;
      error: E;
      message: string;
    };

export type APIResult<T = any> = Result<T>;

/**
 * Makes a GET request to the specified endpoint using axios
 * @template T - The expected type of the response data
 * @param {string} endPoint - The API endpoint to make the GET request to
 * @param {AxiosRequestConfig<any> | undefined} [config] - Optional configuration for the request
 * @returns {Promise<Result<AxiosResponse<T>>>} A promise that resolves to a Result object containing either:
 *- success: true with the axios response data
 *- success: false with the handled error
 */
export const get = async <T = any>(
  endPoint: string,
  config?: AxiosRequestConfig<any> | undefined,
): Promise<Result<AxiosResponse<T>>> => {
  try {
    const response: any = await axiosInstance.get(endPoint, config);
    return {
      success: true,
      data: response.response_body,
      message: response.response_message,
    };
  } catch (err: any) {
    return {
      success: false,
      error: handleApiError(err),
      message: err.response?.data?.response_message || 'An error occurred',
    };
  }
};

/**
 * Makes a GET request to the specified endpoint using axios and returns a blob
 * @template T - The expected type of the response data
 * @param {string} endPoint - The API endpoint to make the GET request to
 * @param {AxiosRequestConfig<any> & { responseType: string }} config - Configuration for the request with mandatory responseType
 * @returns {Promise<Result<AxiosResponse<T>>>} A promise that resolves to a Result object containing either:
 *- success: true with the axios response data
 *- success: false with the handled error
 */
export const getFileContent = async <T = any>(
  endPoint: string,
  config: AxiosRequestConfig<any> & { responseType: string },
): Promise<Result<AxiosResponse<T>>> => {
  try {
    const response: any = await axiosInstance.get(endPoint, {
      ...config,
    });
    return {
      success: true,
      data: response,
      message: response.response_message,
    };
  } catch (err: any) {
    return {
      success: false,
      error: handleApiError(err),
      message: err.response?.data?.response_message || 'An error occurred',
    };
  }
};

export const get4Sight = async <T = any>(
  endPoint: string,
  config?: AxiosRequestConfig<any> | undefined,
): Promise<Result<AxiosResponse<T>>> => {
  try {
    const response: any = await axiosInstance.get(endPoint, config);
    return {
      success: true,
      data: response,
      message: response.response_message,
    };
  } catch (err: any) {
    return {
      success: false,
      error: handleApiError(err),
      message: err.response?.data?.response_message || 'An error occurred',
    };
  }
};

/**
 * Makes a POST request to the specified endpoint using axios
 * @template T - The expected type of the response data
 * @param {string} endPoint - The API endpoint to make the POST request to
 * @param {any} [data] - Optional payload to send with the POST request
 * @param {AxiosRequestConfig<any> | undefined} [config] - Optional configuration for the request
 * @returns {Promise<Result<AxiosResponse<T>>>} A promise that resolves to a Result object containing either:
 *- success: true with the axios response data
 *- success: false with the handled error
 */
export const post = async <T = any>(
  endPoint: string,
  data?: any,
  config?: AxiosRequestConfig<any> | undefined,
): Promise<Result<AxiosResponse<T>>> => {
  try {
    const response: any = await axiosInstance.post(endPoint, data, config);
    return {
      success: true,
      data: response.response_body,
      message: response.response_message,
    };
  } catch (err: any) {
    return {
      success: false,
      error: handleApiError(err),
      message:
        err.response?.data?.response_message ||
        err.response?.data?.response_body?.message ||
        'An error occurred',
    };
  }
};

/**
 * Makes a DELETE request to the specified endpoint using axios
 * @template T - The expected type of the response data
 * @param {string} endPoint - The API endpoint to make the DELETE request to
 * @returns {Promise<Result<AxiosResponse<T>>>} A promise that resolves to a Result object containing either:
 *- success: true with the axios response data
 *- success: false with the handled error
 */
export const deleteMethod = async <T = any>(
  endPoint: string,
): Promise<Result<AxiosResponse<T>>> => {
  try {
    const response: any = await axiosInstance.delete(endPoint);
    return {
      success: true,
      data: response.response_body,
      message: response.response_message,
    };
  } catch (err: any) {
    return {
      success: false,
      error: handleApiError(err),
      message: err.response?.data?.response_message || 'An error occurred',
    };
  }
};

/**
 * Makes a PUT request to the specified endpoint using axios
 * @template T - The expected type of the response data
 * @param {string} endPoint - The API endpoint to make the PUT request to
 * @param {any} [data] - Optional payload to send with the PUT request
 * @returns {Promise<Result<AxiosResponse<T>>>} A promise that resolves to a Result object containing either:
 *- success: true with the axios response data
 *- success: false with the handled error
 */
export const put = async <T = any>(
  endPoint: string,
  data?: any,
): Promise<Result<AxiosResponse<T>>> => {
  try {
    const response: any = await axiosInstance.put(endPoint, data);
    return {
      success: true,
      data: response.response_body,
      message: response.response_message,
    };
  } catch (err: any) {
    return {
      success: false,
      error: handleApiError(err),
      message: err.response?.data?.response_message || 'An error occurred',
    };
  }
};

const handleApiError = (error: any): ApiError => {
  if (axios.isAxiosError(error)) {
    return {
      status: error.response?.status,
      data: error.response?.data || null,
    };
  }
  return { data: null };
};
