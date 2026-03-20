import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '../../app/theme/ThemeContext';
import Spacer from '../common/Spacer';
import CloseCircleIcon from '../../../assets/icons/CloseCircle.svg';
import useGlobalStyles from '../../app/theme/useGlobalStyles';

interface ErrorMessageViewProps {
  message: string;
}

const ErrorMessageView = ({ message }: ErrorMessageViewProps) => {
  const globalStyles = useGlobalStyles();
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.errorContainer,
        {
          backgroundColor: colors.alertBg,
        },
      ]}>
      <View>
        <Spacer height={4} />
        <CloseCircleIcon height={14} width={14} color={colors.alert} />
      </View>

      <Spacer width={5} />
      <Text
        style={[
          globalStyles.globalText14,
          globalStyles.errorText,
          globalStyles.fullFlex,
        ]}>
        {message}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  errorContainer: {
    padding: 10,
    borderRadius: 5,
    flexDirection: 'row',
  },
});

export default ErrorMessageView;
