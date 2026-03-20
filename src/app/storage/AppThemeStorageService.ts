import RNSecureStorage, { ACCESSIBLE } from 'rn-secure-storage';
import { StorageService } from './StorageService';
import { ThemeColors, ThemeMode } from '../theme/ThemeContext';

export namespace AppThemeStorageService {
  export async function storeSelectedThemeColors(
    themeColors: ThemeColors,
  ): Promise<string | null> {
    try {
      const jsonString = JSON.stringify(themeColors);
      return await RNSecureStorage.setItem(
        StorageService.getStorageKey('selectedThemeColors'),
        jsonString,
        {
          accessible: ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
        },
      );
    } catch (error) {
      console.log('Failed to store theme colors', error);
      return null;
    }
  }

  export async function getSelectedThemeColors(): Promise<ThemeColors | null> {
    try {
      const jsonString = await RNSecureStorage.getItem(
        StorageService.getStorageKey('selectedThemeColors'),
      );
      if (jsonString) {
        const themeColors: ThemeColors = JSON.parse(jsonString);
        return themeColors;
      }
      return null;
    } catch (error) {
      console.log('Failed to retrieve theme colors:', error);
      return null;
    }
  }

  export async function storeSelectedThemeMode(
    themeMode: ThemeMode,
  ): Promise<string | null> {
    try {
      return await RNSecureStorage.setItem(
        StorageService.getStorageKey('selectedThemeMode'),
        themeMode,
        {
          accessible: ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
        },
      );
    } catch (error) {
      console.log('Failed to store theme mode', error);
      return null;
    }
  }

  export async function getSelectedThemeMode(): Promise<ThemeMode | null> {
    try {
      const themeMode = await RNSecureStorage.getItem(
        StorageService.getStorageKey('selectedThemeMode'),
      );
      return themeMode as ThemeMode;
    } catch (error) {
      console.log('Failed to retrieve theme mode:', error);
      return null;
    }
  }
}
