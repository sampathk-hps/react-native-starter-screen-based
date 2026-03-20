import { Modal, StyleSheet, Text, View } from 'react-native';
import LoaderKit from 'react-native-loader-kit';
import { useAppTheme } from '../../app/theme/ThemeContext';
import Spacer from '../common/Spacer';
import useGlobalStyles from '../../app/theme/useGlobalStyles';
import { AppThemeStorageService } from '../../app/storage/AppThemeStorageService';
import { useEffect, useState } from 'react';

interface LoadingOverlayProps {
  isVisible: boolean;
  message?: string;
}

const LoadingOverlay = ({ isVisible, message }: LoadingOverlayProps) => {
  const globalStyles = useGlobalStyles();

  const { colors, isInitialized } = useAppTheme();

  const [loaderColor, setLoaderColor] = useState<string>(colors.primaryColor);

  useEffect(() => {
    const fetchSavedColor = async () => {
      const savedeTheme = await AppThemeStorageService.getSelectedThemeColors();
      if (savedeTheme) {
        setLoaderColor(savedeTheme.primaryColor);
      }
    };
    if (!isInitialized) {
      fetchSavedColor();
    }
  }, [isInitialized]);

  return (
    <View>
      <Modal animationType="fade" transparent={true} visible={isVisible}>
        <View
          style={[
            styles.container,
            { backgroundColor: colors.backgroundOpeque },
          ]}>
          <LoaderKit
            style={styles.loaderIcon}
            name={'LineScalePulseOutRapid'}
            color={loaderColor}
          />
          <Spacer height={5} />
          <Text
            style={[
              globalStyles.globalText12Heavy,
              {
                color: colors.white,
              },
            ]}>
            {message ?? ''}
          </Text>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderIcon: {
    width: '8%',
    height: '8%',
  },
});

export default LoadingOverlay;
