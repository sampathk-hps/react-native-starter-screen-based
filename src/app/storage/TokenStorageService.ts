import RNSecureStorage, { ACCESSIBLE } from 'rn-secure-storage';
import { StorageService } from './StorageService';

export namespace TokenStorageService {
  export async function storeAccessToken(
    token: string,
  ): Promise<string | null> {
    try {
      return await RNSecureStorage.setItem(
        StorageService.getStorageKey('accessToken'),
        token,
        { accessible: ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY },
      );
    } catch (error) {
      return null;
    }
  }

  export async function retrieveAccessToken(): Promise<string | null> {
    try {
      return await RNSecureStorage.getItem(
        StorageService.getStorageKey('accessToken'),
      );
    } catch (error) {
      return null;
    }
  }

  export async function storeRefreshToken(
    token: string,
  ): Promise<string | null> {
    try {
      return await RNSecureStorage.setItem(
        StorageService.getStorageKey('refreshToken'),
        token,
        { accessible: ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY },
      );
    } catch (error) {
      return null;
    }
  }

  export async function retrieveRefreshToken(): Promise<string | null> {
    try {
      return await RNSecureStorage.getItem(
        StorageService.getStorageKey('refreshToken'),
      );
    } catch (error) {
      return null;
    }
  }

  export async function storeTokens(
    accessToken: string,
    refreshToken: string,
  ): Promise<string[] | null> {
    try {
      const items = {
        [StorageService.getStorageKey('accessToken')]: accessToken,
        [StorageService.getStorageKey('refreshToken')]: refreshToken,
      };
      return await RNSecureStorage.multiSet(items, {
        accessible: ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
      });
    } catch (error) {
      return null;
    }
  }

  export async function retrieveTokens(): Promise<{
    [key: string]: string;
  } | null> {
    try {
      return await RNSecureStorage.multiGet([
        StorageService.getStorageKey('accessToken'),
        StorageService.getStorageKey('refreshToken'),
      ]);
    } catch (error) {
      return null;
    }
  }

  export async function removeTokens(): Promise<string | null> {
    try {
      return await RNSecureStorage.multiRemove([
        StorageService.getStorageKey('accessToken'),
        StorageService.getStorageKey('refreshToken'),
      ]);
    } catch (error) {
      return null;
    }
  }
}
