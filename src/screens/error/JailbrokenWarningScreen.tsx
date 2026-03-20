import {
  BackHandler,
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import useGlobalStyles from '../../app/theme/useGlobalStyles';
import { useAppTheme } from '../../app/theme/ThemeContext';
import CustomButton from '../../components/buttons/CustomButton';
import Spacer from '../../components/common/Spacer';
import { SafeAreaView } from 'react-native-safe-area-context';

const JailbrokenWarningScreen = () => {
  const globalStyles = useGlobalStyles();
  const { colors } = useAppTheme();
  const { height } = Dimensions.get('screen');

  return (
    <SafeAreaView
      style={[
        globalStyles.anyContainer,
        globalStyles.fullFlex,
        globalStyles.midPaddingH,
        styles.outerContainer,
      ]}>
      <View style={styles.contentContainer}>
        <Spacer
          height={Platform.OS === 'android' ? height * 0.1 : height * 0.35}
        />
        <Text style={[globalStyles.globalText28]}>Security Alert</Text>

        <Spacer height={20} />

        <Text style={[globalStyles.globalText16, styles.centerText]}>
          This app cannot run on rooted or jailbroken devices due to security
          concerns.
        </Text>
      </View>

      {Platform.OS === 'android' && (
        <View>
          <CustomButton
            title="Exit Application"
            buttonStyle={[{ backgroundColor: colors.alert }]}
            labelStyle={[{ color: colors.white }]}
            onPress={() => {
              BackHandler.exitApp();
            }}
          />
          <Spacer height={30} />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  outerContainer: { justifyContent: 'space-between' },
  contentContainer: { alignItems: 'center' },
  centerText: { textAlign: 'center' },
});

export default JailbrokenWarningScreen;
