import React, { useEffect } from 'react';
import AppNavigationRoutes from './src/app/navigation/AppNavigationRoutes';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { store } from './src/app/redux/store';
import { AuthProvider } from './src/app/auth/AuthContext';
import { I18nextProvider } from 'react-i18next';
import { i18n, initI18n } from './src/app/localization/i18n';
import LoadingOverlay from './src/components/loader/LoadingOverlay';
import { FileManageUtils } from './src/utils/FilesManageUtils';
import { RootSiblingParent } from 'react-native-root-siblings';
import NetworkErrorScreen from './src/screens/error/NetworkErrorScreen';
import {
  configureReanimatedLogger,
  ReanimatedLogLevel,
} from 'react-native-reanimated';
import { AppThemeProvider } from './src/app/theme/ThemeContext';
import { Platform } from 'react-native';
import JailMonkey from 'jail-monkey';
import { StorageService } from './src/app/storage/StorageService';
import JailbrokenWarningScreen from './src/screens/error/JailbrokenWarningScreen';
import AlertDialogManager from './src/components/dialogs/AlertDialog';

const App: React.FC = () => {
  const [isJailBroken, setIsJailBroken] = React.useState<boolean | null>(null);
  const [showErrorScreen, _] = React.useState(false); // Update based on network status
  const [isI18nInitialized, setIsI18nInitialized] = React.useState(false);

  useEffect(() => {
    const jailbroken = JailMonkey.isJailBroken();
    console.log('Is Jailbroken::: ', jailbroken);

    setIsJailBroken(jailbroken);

    if (!jailbroken) {
      FileManageUtils.setupBase64Methods();
      configureReanimatedLogger({
        level: ReanimatedLogLevel.warn,
        strict: true,
      });
      init();
    }
  }, []);

  const init = async () => {
    await initI18n();
    setIsI18nInitialized(true);
  };

  if (isJailBroken) {
    StorageService.clearStorage();
    return <JailbrokenWarningScreen />;
  }

  if (showErrorScreen) {
    return (
      <AppThemeProvider>
        <NetworkErrorScreen />
      </AppThemeProvider>
    );
  }

  if (isJailBroken === null || !isI18nInitialized) {
    return <>{Platform.OS === 'ios' ? <></> : <LoadingOverlay isVisible />}</>;
  }

  return (
    // eslint-disable-next-line react-native/no-inline-styles
    <GestureHandlerRootView style={{ flex: 1 }}>
      <I18nextProvider i18n={i18n}>
        <AppThemeProvider>
          <RootSiblingParent>
            <AuthProvider>
              <Provider store={store}>
                <AppNavigationRoutes />
                <AlertDialogManager />
              </Provider>
            </AuthProvider>
          </RootSiblingParent>
        </AppThemeProvider>
      </I18nextProvider>
    </GestureHandlerRootView>
  );
};

export default App;
