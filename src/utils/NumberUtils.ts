import { Configuration } from '../app/configuration/Configuration';

export namespace NumberUtils {
  export function formatNumberWithCommas(
    num: number,
    decimalPlaces: number = Configuration.defaultDecimalPlaces,
  ): string {
    if (decimalPlaces !== undefined) {
      return Number(num).toLocaleString(Configuration.numberFormat, {
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces,
      });
    }

    const hasDecimals = num % 1 !== 0;
    return num.toLocaleString(Configuration.numberFormat, {
      minimumFractionDigits: hasDecimals ? 1 : 0,
      maximumFractionDigits: 20,
    });
  }

  export const roundUp = (num: number): number => Math.ceil(num);
}
