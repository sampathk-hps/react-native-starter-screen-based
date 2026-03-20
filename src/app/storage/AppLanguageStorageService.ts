import RNSecureStorage, { ACCESSIBLE } from 'rn-secure-storage';
import { StorageService } from './StorageService';
import { Configuration } from '../configuration/Configuration';
import { TranslationStorageModel } from '../localization/i18n';

export namespace AppLanguageStorageService {
  export async function storeAllLanguage(
    languages: any[],
  ): Promise<string | null> {
    try {
      const jsonString = JSON.stringify(languages);
      return await RNSecureStorage.setItem(
        StorageService.getStorageKey('allLanguages'),
        jsonString,
        {
          accessible: ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
        },
      );
    } catch (error) {
      console.error('Failed to store languages:', error);
      return null;
    }
  }

  export async function getStoredAllLanguages(): Promise<
    any[] | null
  > {
    try {
      const jsonString = await RNSecureStorage.getItem(
        StorageService.getStorageKey('allLanguages'),
      );
      if (jsonString) {
        const languages: any[] = JSON.parse(jsonString);
        return languages;
      }
      return null;
    } catch (error) {
      console.error('Failed to retrieve languages:', error);
      return null;
    }
  }

  export async function getStoredActiveLanguages(): Promise<
    any[] | null
  > {
    try {
      const jsonString = await RNSecureStorage.getItem(
        StorageService.getStorageKey('allLanguages'),
      );
      if (jsonString) {
        const languages: any[] = JSON.parse(jsonString);
        const activeLang = languages.filter(lng => lng.status);
        return activeLang;
      }
      return null;
    } catch (error) {
      console.error('Failed to retrieve languages:', error);
      return null;
    }
  }

  export async function getLanguageCodeByName(
    languageName: string,
  ): Promise<string> {
    try {
      const languages = await getStoredAllLanguages();
      if (languages) {
        const foundLanguage = languages.find(
          lang => lang.language === languageName,
        );
        if (foundLanguage) {
          return foundLanguage.language_code;
        }
      }
      return 'en';
    } catch (error) {
      console.error('Failed to retrieve languages:', error);
      return 'en';
    }
  }

  export async function getLanguageNameByCode(
    languageCode: string,
  ): Promise<string> {
    try {
      const languages = await getStoredAllLanguages();
      if (languages) {
        const foundLanguage = languages.find(
          lang => lang.language_code === languageCode,
        );
        if (foundLanguage) {
          return foundLanguage.language;
        }
      }
      return 'English';
    } catch (error) {
      console.error('Failed to retrieve languages:', error);
      return 'English';
    }
  }

  export async function storeSelectedLanguage(
    lng: any,
  ): Promise<string | null> {
    try {
      const jsonString = JSON.stringify(lng);
      return await RNSecureStorage.setItem(
        StorageService.getStorageKey('selectedLanguage'),
        jsonString,
        { accessible: ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY },
      );
    } catch (error) {
      return null;
    }
  }

  export async function retrieveSelectedLanguage(): Promise<any | null> {
    try {
      const jsonString = await RNSecureStorage.getItem(
        StorageService.getStorageKey('selectedLanguage'),
      );
      if (jsonString) {
        const language: any = JSON.parse(jsonString);
        return language;
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  export async function retrieveSelectedLanguageCode(): Promise<string> {
    try {
      const jsonString = await RNSecureStorage.getItem(
        StorageService.getStorageKey('selectedLanguage'),
      );
      if (jsonString) {
        const language: any = JSON.parse(jsonString);
        return language.language_code;
      }
      return Configuration.defaultAppLanguageCode;
    } catch (error) {
      return Configuration.defaultAppLanguageCode;
    }
  }

  export async function storeLanguageTranslations(
    translationJson: any,
    key: string,
  ): Promise<string | null> {
    try {
      const storedTranslations = (await getLanguageTranslations()) || {};

      storedTranslations[key] = { translation: translationJson };

      const jsonString = JSON.stringify(storedTranslations);

      return await RNSecureStorage.setItem(
        StorageService.getStorageKey('languageTranslations'),
        jsonString,
        { accessible: ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY },
      );
    } catch (error) {
      console.error('Failed to store translations:', error);
      return null;
    }
  }

  export async function getLanguageTranslations(): Promise<TranslationStorageModel | null> {
    try {
      const jsonString = await RNSecureStorage.getItem(
        StorageService.getStorageKey('languageTranslations'),
      );

      return jsonString ? JSON.parse(jsonString) : null;
    } catch (error) {
      console.error('Failed to retrieve translations:', error);
      return null;
    }
  }

  export async function getLanguageTranslationByKey(
    key: string,
  ): Promise<any | null> {
    try {
      const translations = await getLanguageTranslations();
      if (translations?.[key]?.translation) {
        return translations[key].translation;
      }
      return null;
    } catch (error) {
      console.error(`Failed to retrieve translation for key "${key}":`, error);
      return null;
    }
  }

  export async function clearLanguageTranslations(): Promise<boolean> {
    try {
      const jsonString = await RNSecureStorage.removeItem(
        StorageService.getStorageKey('languageTranslations'),
      );

      return jsonString ? true : false;
    } catch (error) {
      console.error('Failed to remove translations:', error);
      return false;
    }
  }
}
