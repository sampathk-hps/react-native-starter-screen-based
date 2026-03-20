/* eslint-disable no-var */

declare global {
  var userPermissions: string[] | undefined;
  var currentOrderId: number | undefined;
  var currentLanguageCode: string;
  var errorScreenDisplayFlag: boolean | undefined;
  var idOfLoggedInUser: string | undefined;
  var storeContactNumberCustomer: string | undefined;
  var storeSupportEmailCustomer: string | undefined;
}

export namespace GlobalUtils {
  export function setUserPermissions(value: string[]): void {
    globalThis.userPermissions = value;
  }
  export function getUserPermissions(): string[] | undefined {
    return globalThis.userPermissions;
  }

  export function setIdOfLoggedInUser(value: string): void {
    globalThis.idOfLoggedInUser = value;
  }
  export function getIdOfLoggedInUser(): string | undefined {
    return globalThis.idOfLoggedInUser;
  }

  export function setCurrentOrderId(value: number): void {
    globalThis.currentOrderId = value;
  }

  export function getCurrentOrderId(): number | undefined {
    return globalThis.currentOrderId;
  }

  export function setCurrentLanguageCode(value: string): void {
    globalThis.currentLanguageCode = value;
  }

  export function getCurrentLanguageCode(): string {
    return globalThis.currentLanguageCode;
  }

  export function setErrorScreenDisplayFlag(value: boolean): void {
    globalThis.errorScreenDisplayFlag = value;
  }

  export function getErrorScreenDisplayFlag(): boolean {
    return globalThis.errorScreenDisplayFlag === true;
  }
  export function setStoreContactInfo(
    contactNumber: string,
    supportEmail: string,
  ): void {
    globalThis.storeContactNumberCustomer = contactNumber;
    globalThis.storeSupportEmailCustomer = supportEmail;
  }

  export function getStoreContactNumberCustomer(): string | undefined {
    return globalThis.storeContactNumberCustomer;
  }

  export function getStoreSupportEmailCustomer(): string | undefined {
    return globalThis.storeSupportEmailCustomer;
  }
}
