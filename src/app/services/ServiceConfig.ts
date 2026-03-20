import { URL } from 'react-native-url-polyfill';
import { AppLanguageStorageService } from '../storage/AppLanguageStorageService';
import { EnvironmentConfig } from '../../../environment.config';

interface Endpoint {
  endPoint: string;
}

interface ServerDetails {
  baseUrl: string;
  userName?: string;
  password?: string;
}

export namespace ServiceConfig {
  export const serverDetails: ServerDetails = {
    baseUrl: EnvironmentConfig.baseUrl,
    userName: EnvironmentConfig.userName,
    password: EnvironmentConfig.password,
  };

  export const timeOut: number = 100000;

  export const example: Endpoint = {
    endPoint: 'example/v1/',
  };

  export const getUrlEndpoint = (url: string): string => {
    return url.split('?')[0];
  };

  /**
   * Function to generate query parameters from an object.
   * @param data - The object containing key-value pairs.
   * @returns The generated query parameters as a string.
   */
  export const generateQueryParams = (data: Record<string, any>): string => {
    const queryParams: string[] = [];

    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value) && value.length > 0) {
          // Convert array to a comma-separated string
          queryParams.push(`${encodeURIComponent(key)}=${value.join(',')}`);
        } else if (!Array.isArray(value)) {
          queryParams.push(
            `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`,
          );
        }
      }
    }

    return queryParams.join('&');
  };

  export async function includeLanguageCodeForAPICall(endpoint: string) {
    const languageParam = `language-code=${encodeURIComponent(await AppLanguageStorageService.retrieveSelectedLanguageCode())}`;

    const [path, queryString] = endpoint.split('?');
    let updatedQueryString = queryString;
    if (queryString && queryString !== '') {
      updatedQueryString = `${languageParam}&${updatedQueryString}`;
    } else {
      updatedQueryString = `${languageParam}`;
    }

    const updatedEndpoint = updatedQueryString
      ? `${path}?${updatedQueryString}`
      : path;

    return updatedEndpoint;
  }

  export const getBaseDomain = (url: string): string => {
    try {
      const parsedUrl = new URL(url);
      return parsedUrl.hostname;
    } catch {
      return '';
    }
  };

  export const getQueryParam = (
    url: string,
    key: string,
  ): string | undefined => {
    try {
      const parsedUrl = new URL(url);
      const value = parsedUrl.searchParams.get(key);
      return value ?? undefined;
    } catch (error) {
      console.error('Invalid URL:', error);
      return undefined;
    }
  };
}
