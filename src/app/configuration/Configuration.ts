import { getLocales } from 'react-native-localize';

export namespace Configuration {
  export const numberFormat = getLocales()[0].languageTag;
  export const defaultDecimalPlaces = 2;

  export const defaultAppLanguageCode: string = 'en';
}
