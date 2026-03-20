import { Linking, Platform } from 'react-native';
import {
  check,
  Permission,
  PERMISSIONS,
  request,
  RESULTS,
} from 'react-native-permissions';

export namespace PermissionsUtils {
  export async function checkPermission(permission: Permission) {
    try {
      const status = await check(permission);
      console.log('Permission Status: ', status);
      return status === RESULTS.GRANTED;
    } catch (error) {
      console.log('Permission check error: ', error);
      return false;
    }
  }

  export async function requestStoragePermissionAndroid() {
    try {
      if (Platform.OS === 'android' && Platform.Version <= 28) {
        const status = await request(
          PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
        );
        console.log('Storage perm: ', status);

        if (status === RESULTS.BLOCKED) {
          Linking.openSettings();
        }

        return status === RESULTS.GRANTED;
      }
      console.log('Storage perm for higher android versions always true');
      return true;
    } catch (error) {
      console.log('Storage perm error: ', error);
      return false;
    }
  }
}
