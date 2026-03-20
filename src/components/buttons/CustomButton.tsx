import {
  Text,
  TouchableOpacity,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useAppTheme } from '../../app/theme/ThemeContext';
import Spacer from '../common/Spacer';
import useGlobalStyles from '../../app/theme/useGlobalStyles';

interface CustomButtonProps {
  title: string;
  onPress?: () => void;
  buttonStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  type?: 'solid' | 'outline' | 'clear';
  size?: 'small' | 'medium' | 'large';
  disable?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/**
 * React component to get the primary theme button
 * @param CustomButtonProps title, onPress, buttonStyle, labelStyle, type
 * @returns Customised Button Element
 */
const CustomButton = ({
  title,
  onPress,
  buttonStyle,
  labelStyle,
  type = 'solid',
  size = 'medium',
  disable = false,
  leftIcon,
  rightIcon,
}: CustomButtonProps) => {
  const globalStyles = useGlobalStyles();
  const { colors } = useAppTheme();
  const styles = StyleSheet.create({
    buttonSolid: {
      backgroundColor: colors.primaryColor,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      height: size === 'medium' ? 40 : size === 'large' ? 50 : 30,
    },
    buttonOutline: {
      borderColor: colors.primaryText,
      borderWidth: 1,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      height: size === 'medium' ? 40 : size === 'large' ? 50 : 30,
    },
    buttonClear: {
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    buttonSolidText: {
      color: colors.primaryAccentColor,
    },
    buttonOutlineText: {
      color: colors.primaryText,
    },
    buttonClearText: {
      color: colors.primaryColor,
    },
  });

  const combinedButtonStyles = [
    type === 'solid'
      ? styles.buttonSolid
      : type === 'outline'
      ? styles.buttonOutline
      : styles.buttonClear,
    buttonStyle,
    { paddingHorizontal: 10 },
    disable ? globalStyles.disabledStyle : {},
  ];
  const combinedLabelStyles = [
    globalStyles.globalText16,
    type === 'solid'
      ? styles.buttonSolidText
      : type === 'outline'
      ? styles.buttonOutlineText
      : styles.buttonClearText,
    labelStyle,
  ];

  return (
    <TouchableOpacity
      style={[combinedButtonStyles]}
      onPress={onPress}
      disabled={disable}>
      {leftIcon && (
        <>
          {leftIcon}
          <Spacer width={8} />
        </>
      )}
      <Text style={combinedLabelStyles}>{title}</Text>
      {rightIcon && (
        <>
          <Spacer width={5} />
          {rightIcon}
        </>
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;
