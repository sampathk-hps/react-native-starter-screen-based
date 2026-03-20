import axios, { AxiosResponse } from 'axios';
import { ServiceConfig } from './ServiceConfig';
import { TokenStorageService } from '../storage/TokenStorageService';
import { AppNavigationUtils } from '../navigation/AppNavigationUtils';
import { AlertUtils } from '../../utils/AlertUtils';
import { ToastUtils } from '../../utils/ToastUtils';
import { LoggerConfiguration } from '../configuration/LoggerConfiguration';

const axiosInstance = axios.create({
  baseURL: ServiceConfig.serverDetails.baseUrl,
  timeout: ServiceConfig.timeOut,
  headers: {
    'Content-Type': 'application/json',
  },
});

let finalError = false;
let requestError = false;
let isRefreshing = false;
let failedQueue: Array<{ resolve: Function; reject: Function }> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });

  failedQueue = [];
};

const handleLogout = async () => {
  await TokenStorageService.removeTokens();
  AppNavigationUtils.logout();
  ToastUtils.showBasicToast({
    message: 'Session Timeout..! Please login again.',
  });
  // RNRestart.restart();
};

// Request Interseptor
axiosInstance.interceptors.request.use(
  async function (config: any) {
    const method = config.method?.toLowerCase() || '';
    const { url, headers } = config;

    const isGetRequest = method === 'get';

    const authToken = await TokenStorageService.retrieveAccessToken();

    // Determine which token to use
    if (authToken) {
      headers.Authorization = authToken;
    }

    // Include language code in the API call
    config.url = await ServiceConfig.includeLanguageCodeForAPICall(url);

    // Log API requests if enabled
    if (LoggerConfiguration.showApiRequestLogs) {
      console.log(`
        ***** REQUEST START *****
        *URL: ${config.baseURL}${config.url}
        *Method: ${config.method}
        *Request Body: ${JSON.stringify(config.data)}
        ***** REQUEST END *****
        `);
    }
    return config;
  },
  function (error: any) {
    // Do something with request error
    return Promise.reject(error);
  },
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  // Any status code that lie within the range of 2xx cause this function to trigger
  function (response: AxiosResponse) {
    LoggerConfiguration.showApiResponseLogs &&
      console.log(`
    ***** RESPONSE START *****
    *URL: ${response.config.baseURL}${response.config.url}
    *Status: ${response.status}
    *Response Message: ${response.data.response_message}
    ***** RESPONSE END *****
    `);
    return response.data;
  },

  // Any status codes that falls outside the range of 2xx cause this function to trigger
  async function (error: any) {
    if (error.response) {
      console.log(`
      ***** ERROR START *****
      *URL: ${error.response.config.baseURL}${error.response.config.url}
      *Status: ${error.response.status}
      *Method: ${error.response.config.method}
      *Response Message: ${error.response.data.response_message}
      *Response Body: ${JSON.stringify(error.response.data.response_body)}
      *Error: ${JSON.stringify(error)}
      ***** ERROR END *****
    `);
      if (
        error.response.status === 401
      ) {
        const originalRequest = error.config;

        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then(() => {
              return axiosInstance(originalRequest);
            })
            .catch(err => {
              return Promise.reject(err);
            });
        }

        isRefreshing = true;

        try {
          // const refreshSuccess = await AuthController.refreshToken();
          // console.log('refreshSuccess::: ', refreshSuccess);

          // if (refreshSuccess) {
          //   const newToken = await TokenStorageService.retrieveAccessToken();
          //   console.log('newToken::: ', newToken);

          //   if (newToken) {
          //     originalRequest.headers.Authorization = newToken;
          //     processQueue(null, newToken);
          //     return axiosInstance(originalRequest);
          //   }
          // }

          processQueue(error, null);
          await handleLogout();
        } catch (refreshError) {
          processQueue(refreshError, null);
          await handleLogout();
        } finally {
          isRefreshing = false;
        }
      }
    } else if (error.request) {
      // The request was made but no response was received
      console.log(
        'Axios: interceptor: No Response from Server:::',
        error.request,
      );
      if (!requestError) {
        requestError = true;
        AppNavigationUtils.showNetworkErrorPage();
      }
    } else {
      // Something happened in setting up the request that triggered an error
      console.log('Axios: interceptor: Request Error:', error.message);

      if (!finalError) {
        finalError = true;
        AlertUtils.showErrorAlert({
          message:
            'An error occurred while setting up the request. Please try again later.',
          onClose: () => {
            finalError = false;
          },
        });
      }
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
