import RNSecureStorage from 'rn-secure-storage';

export namespace StorageService {
  const StorageKeys = {
    selectedLanguage: 'selectedLanguage',
    allLanguages: 'allLanguages',
    languageTranslations: 'languageTranslations',
    accessToken: 'accessToken',
    refreshToken: 'refreshToken',
    selectedThemeColors: 'selectedThemeColors',
    selectedThemeMode: 'selectedThemeMode',
  };

  type StorageKey = keyof typeof StorageKeys;

  export function getStorageKey(keyType: StorageKey): string {
    return StorageKeys[keyType];
  }

  export async function clearStorage(): Promise<string | null> {
    try {
      return await RNSecureStorage.clear();
    } catch (error) {
      return null;
    }
  }
}
