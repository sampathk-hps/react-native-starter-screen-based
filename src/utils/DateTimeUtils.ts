import {
  isBefore,
  parseISO,
  format,
  differenceInSeconds,
  formatDistanceToNowStrict,
  fromUnixTime,
  parse,
  isValid,
} from 'date-fns';
import { GlobalUtils } from './GlobalUtils';

export namespace DateTimeUtils {
  export const readDateFormat = 'd MMMM, yyyy';
  export const fullDateTimeReadFormat = 'dd/MM/yyyy, HH:mm:ss';
  export const shortNumberDateFormat = 'yyyy-MM-dd';
  export const fullReadDateFormat = 'd MMMM yyyy hh:mm:ss a';
  export const fullDateTimeFormat = "yyyy-MM-dd'T'HH:mm:ss";
  export const fullDateTimeSimpleFormat = 'yyyy-MM-dd HH:mm:ss';
  export const dailyGraphDateFormat = 'yyyy-MM-dd HH';
  export const weeklyGraphDateFormat = shortNumberDateFormat;
  export const monthlyGraphDateFormat = 'yyyy-MM-dd&yyyy-MM-dd';
  export const yearlyGraphDateFormat = 'MMM yyyy';
  export const basicDateFormat = 'MMM dd, yyyy';
  export const full24HourFormat = 'HH:mm:ss';
  export const short24HourFormat = 'HH:mm';
  export const full12HourFormat = 'hh:mm:ss a';

  export function formatSlotTime(timeString: string): string {
    const [hour, minute, _] = timeString.split(':').map(Number);
    const locale = GlobalUtils.getCurrentLanguageCode();
    const localeConfig =
      locale === 'ar'
        ? { calendar: 'islamic', numberingSystem: 'arab' }
        : { calendar: 'gregory', numberingSystem: 'latn' };
    const localeString = `${locale}-u-ca-${localeConfig.calendar}-nu-${localeConfig.numberingSystem}`;

    const date = new Date();
    date.setHours(hour, minute, 0, 0);

    return new Intl.DateTimeFormat(localeString, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  }
  
  export const isPastDateTime = (
    dateString: string,
    timeString: string,
  ): boolean => {
    const dateTimeString = `${dateString}T${timeString}`;
    const dateTime = parseISO(dateTimeString);
    const now = new Date();
    return isBefore(dateTime, now);
  };

  export function isDate1GreaterThanDate2(
    date1: Date | string,
    date2: Date | string,
  ): boolean {
    const d1 = date1 instanceof Date ? date1 : new Date(date1);
    const d2 = date2 instanceof Date ? date2 : new Date(date2);
    return d1.getTime() > d2.getTime();
  }

  export function formatToReadableDate(
    dateString: string,
    monthLength?:
      | 'numeric'
      | '2-digit'
      | 'long'
      | 'short'
      | 'narrow'
      | undefined,
  ): string {
    if (dateString === null || dateString === undefined) {
      return '';
    }
    let parsedDate: Date | null = parseISO(dateString);

    // If parseISO fails, try parsing with other formats
    if (!isValid(parsedDate)) {
      parsedDate = parseDateStringForAnyFormat(dateString);
    }

    if (!parsedDate || !isValid(parsedDate)) {
      return dateString;
    }

    const locale: string = GlobalUtils.getCurrentLanguageCode();

    const localeConfig =
      locale === 'ar'
        ? { calendar: 'islamic', numberingSystem: 'arab' }
        : { calendar: 'gregory', numberingSystem: 'latn' };

    return new Intl.DateTimeFormat(
      `${locale}-u-ca-${localeConfig.calendar}-nu-${localeConfig.numberingSystem}`,
      {
        day: 'numeric',
        month: monthLength || 'long',
        year: 'numeric',
      },
    ).format(parsedDate);
  }

  export function formatToReadableDateTime({
    dateString,
    seconds,
    hour12 = false,
    weekday = undefined,
    month = 'long',
  }: {
    dateString: string;
    seconds?: Intl.DateTimeFormatOptions['second'];
    hour12?: boolean;
    weekday?: Intl.DateTimeFormatOptions['weekday'];
    month?: Intl.DateTimeFormatOptions['month'];
  }): string {
    let parsedDate: Date | null = parseISO(dateString);

    // If parseISO fails, try parsing with other formats
    if (!isValid(parsedDate)) {
      parsedDate = parseDateStringForAnyFormat(dateString);
    }

    if (!parsedDate || !isValid(parsedDate)) {
      return dateString;
    }

    // const locale: string = GlobalUtils.getCurrentLanguageCode();
    const locale: string = 'en';

    const localeConfig =
      locale === 'ar'
        ? { calendar: 'islamic', numberingSystem: 'arab' }
        : { calendar: 'gregory', numberingSystem: 'latn' };

    return new Intl.DateTimeFormat(
      `${locale}-u-ca-${localeConfig.calendar}-nu-${localeConfig.numberingSystem}`,
      {
        weekday: weekday,
        day: 'numeric',
        month: month,
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: seconds,
        hour12: hour12,
      },
    ).format(parsedDate);
  }

  export function isFutureDateByAddingDays(
    dateString: string,
    daysToAdd: number,
  ): boolean {
    const currentDate = new Date();
    const expectedDate = new Date(dateString);
    const calculatedDate = new Date(
      expectedDate.getTime() + daysToAdd * 24 * 60 * 60 * 1000,
    );
    return calculatedDate.getTime() >= currentDate.getTime();
  }

  export function convertToTimesAgo(timestamp: string): string {
    const date = new Date(timestamp);
    const now = new Date();

    const secondsDifference = differenceInSeconds(now, date);

    if (secondsDifference < 60) {
      return 'Just now';
    }

    return formatDistanceToNowStrict(date, { addSuffix: true });
  }

  /**
   * Formats a given UNIX timestamp into a time string based on the provided format string.
   *
   * @param {number} timestamp - The UNIX timestamp in milliseconds to be formatted.
   * @param {string} formatString - The format string to define the output time format.
   *    Common format examples include:
   *    - 'HH:mm:ss' for 24-hour time (e.g., '14:30:15')
   *    - 'hh:mm:ss a' for 12-hour time with AM/PM (e.g., '02:30:15 PM')
   *    You can refer to the date-fns documentation for more format options.
   * @returns {string} - The formatted time string. Returns an empty string if an error occurs during formatting.
   *
   * @example
   * // Example usage:
   * const timestamp = Date.now(); // Current timestamp in milliseconds
   * const formattedTime = getTimeStringFromTimestamp(timestamp, 'hh:mm:ss a'); // '02:30:15 PM'
   * console.log(formattedTime); // Output: '02:30:15 PM'
   */
  export const getTimeStringFromTimestamp = (
    timestamp: number,
    formatString: string,
  ): string => {
    try {
      const date = fromUnixTime(timestamp);
      return format(date, formatString);
    } catch (error) {
      console.error('Error formatting timestamp:', error);
      return '';
    }
  };

  export const parseDateStringWithFormat = (
    dateString: string,
    formatString: string,
  ): Date | null => {
    const parsedDate = parse(dateString.trim(), formatString, new Date());
    if (isValid(parsedDate)) {
      return parsedDate;
    }
    return null;
  };

  export function formatDate(
    date: Date,
    toFormat: string = fullReadDateFormat,
  ): string {
    return format(date, toFormat);
  }

  export const parseDateStringForAnyFormat = (
    dateString: string,
  ): Date | null => {
    // Try native Date constructor first (handles most common formats)
    const nativeDate = new Date(dateString.trim());
    if (isValid(nativeDate)) {
      return nativeDate;
    }

    // Fallback to specific formats
    const formats = [
      'dd/MM/yyyy',
      shortNumberDateFormat,
      'MM-dd-yyyy',
      'yyyy/MM/dd',
      fullReadDateFormat,
      'd MMMM yyyy',
      'MMMM dd, yyyy',
      fullDateTimeFormat,
      fullDateTimeSimpleFormat,
      full12HourFormat,
      full24HourFormat,
      short24HourFormat,
      'yyyy-MM-dd, HH:mm:ss',
    ];

    for (const str of formats) {
      const parsedDate = parse(dateString.trim(), str, new Date());
      if (isValid(parsedDate)) {
        return parsedDate;
      }
    }

    return null;
  };

  export function replaceFormatPlaceholders(formatStr: string): string {
    // Replace 'YYYY' with 'yyyy' and 'DD' with 'dd'
    return formatStr.replace(/\bYYYY\b/, 'yyyy').replace(/\bDD\b/, 'dd');
  }

  export const formatToUTCDate = (date: Date | string): string => {
    return new Date(date).toISOString();
  };

  export const formatDateString = (
    dateString: string,
    outputFormat: string = fullReadDateFormat,
  ) => {
    if (!dateString) {
      return '';
    }
    try {
      const parsedDate = parse(dateString, 'dd-MM-yyyy', new Date());
      return format(parsedDate, outputFormat);
    } catch (error) {
      console.warn('Invalid date:', dateString);
      return dateString;
    }
  };
}
