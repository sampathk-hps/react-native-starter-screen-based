import { Dimensions, StyleSheet, Text, View } from 'react-native';
import Spacer from '../../components/common/Spacer';
import CustomButton from '../../components/buttons/CustomButton';
import { useAppTheme } from '../../app/theme/ThemeContext';
import RNRestart from 'react-native-restart';
import useGlobalStyles from '../../app/theme/useGlobalStyles';
import { SafeAreaView } from 'react-native-safe-area-context';

const NetworkErrorScreen = () => {
  const globalStyles = useGlobalStyles();
  const { colors } = useAppTheme();
  const { height, width } = Dimensions.get('screen');

  return (
    <SafeAreaView style={[globalStyles.anyContainer, globalStyles.fullFlex]}>
      <View
        style={[
          globalStyles.anyContainer,
          globalStyles.mainPaddingH,
          globalStyles.fullFlex,
          styles.outerContainer,
        ]}>
        <View style={[styles.mainContainer]}>
          <View style={[]}>
            <Text style={[globalStyles.globalText16Medium, styles.message]}>
              No response received from the server. Please check your internet
              connection and try again.
            </Text>
          </View>
          <Spacer height={20} />

          <CustomButton
            title="Refresh"
            type="outline"
            onPress={() => {
              RNRestart.restart();
            }}
            buttonStyle={[{ width: width * 0.85 }, styles.button]}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    justifyContent: 'center',
  },
  mainContainer: {
    alignItems: 'center',
  },
  message: { textAlign: 'center' },
  button: {
    height: 42,
    paddingVertical: 0,
    borderRadius: 10,
  },
});

export default NetworkErrorScreen;
