import { Configuration } from '../app/configuration/Configuration';
import { RegExUtils } from './RegExUtils';

export namespace ValidationUtils {
  //percentage
  export const validatePercentageInput = (
    input: string,
    roundOff: number,
  ): string => {
    const sanitized = input.replace(/[^0-9.]/g, '');

    const parts = sanitized.split('.');
    const integerPart = parts[0].slice(0, 3);
    const decimalPart = parts[1]?.slice(0, roundOff) ?? '';

    let reconstructed = integerPart;
    if (parts.length > 1) {
      reconstructed += `.${decimalPart}`;
    }

    const floatValue = parseFloat(reconstructed);

    // Prevent value over 100
    if (!isNaN(floatValue) && floatValue > 100) {
      return '100';
    }

    // If user types only "." or ".5", prefix with "0"
    if (reconstructed.startsWith('.')) {
      reconstructed = '0' + reconstructed;
    }

    return reconstructed;
  };

  //floatNumbers
  export const validateFloatNumber = ({
    value,
    min,
    max,
    roundOff,
  }: {
    value: string | number;
    min?: number;
    max?: number;
    roundOff?: number;
  }): string => {
    // Remove invalid characters and ensure a valid float input
    const sanitizedText = value.toString().replace(/[^0-9.]/g, '');

    // Ensure there's only one decimal point
    const parts = sanitizedText.split('.');
    const validNumber =
      parts.length > 2
        ? `${parts[0]}.${parts.slice(1).join('')}`
        : sanitizedText;

    // Parse the sanitized text as a float number
    const floatValue = parseFloat(validNumber);

    // If the float value is invalid, return an empty string
    if (isNaN(floatValue)) {
      return '';
    }

    // Clamp the float number within the range if min/max are provided
    const clampedValue =
      min !== undefined && max !== undefined
        ? Math.min(Math.max(floatValue, min), max)
        : floatValue;

    // Round off to the specified decimal places if provided
    return roundOff !== undefined
      ? clampedValue.toFixed(roundOff) // Round to the desired decimal places
      : `${clampedValue}`; // Return the clamped value as is
  };

  // Common Validations
  export const validateNumberInRange = (
    value: string | number,
    min: number,
    max: number,
  ): string => {
    // Allow only numbers in the input
    const sanitizedText = allowOnlyNumbers(`${value}`);

    // Parse the sanitized text as a number
    const numberValue = parseInt(sanitizedText, 10);

    // If the number is not a valid number, return an empty string
    if (isNaN(numberValue)) {
      return '';
    }

    // Clamp the number to the range [min, max]
    const clampedValue = Math.min(Math.max(numberValue, min), max);

    return clampedValue.toString();
  };

  // RegEx validations
  export const validateEmail = (email: string): boolean => {
    return RegExUtils.emailRegex.test(email);
  };

  export const validateEmailWithMessage = (
    email: string,
  ): string | undefined => {
    if (!email) {
      return 'please_enter_valid_email_address';
    }
    if (email.length < 6) {
      return 'minimum_length_mail_msg';
    }
    if (email.length > 254) {
      return 'maximum_length_mail_msg';
    }
    if (!ValidationUtils.validateEmail(email)) {
      return 'email_regex_validation_msg';
    }
    return undefined;
  };

  export const validateUrl = (url: string): boolean => {
    return RegExUtils.urlRegEx.test(url);
  };
  export const validateHttpOrHttpsUrl = (url: string): boolean => {
    return RegExUtils.urlHttpOrHttpsRegEx.test(url);
  };
  export const validatePhoneNumber = (phoneNumber: string): boolean => {
    return RegExUtils.phoneNumberRegEx.test(phoneNumber);
  };

  // Replacement Validations
  export const allowOnlyNumbers = (text: string): string => {
    return text.replace(/[^0-9]/g, '');
  };

  export const allowOnlyFloatNumbers = (text: string): string => {
    return text.replace(/[^0-9.]/g, '');
  };

  export const allowOnlyNumbersAndAlphabets = (text: string): string => {
    return text.replace(/[^a-zA-Z0-9]/g, '');
  };

  export const allowOnlyStandardCharacters = (text: string): string => {
    return text.replace(/[^a-zA-Z0-9 _-]/g, '');
  };

  export const validateOtpEntry = (text: string): string => {
    const sanitizedText = text.replace(/[^0-9]/g, '').slice(0, 4);
    return sanitizedText;
  };

  export const validateNumberEntry = (
    text: string,
    digitCount: number,
  ): string => {
    const sanitizedText = text.replace(/[^0-9]/g, '').slice(0, digitCount);
    return sanitizedText;
  };
}
