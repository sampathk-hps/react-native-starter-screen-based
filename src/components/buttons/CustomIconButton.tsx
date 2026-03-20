import {
  TouchableOpacity,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { useAppTheme } from '../../app/theme/ThemeContext';

interface CustomIconButtonProps {
  icon: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  type?: 'solid' | 'outline' | 'clear';
  disable?: boolean;
}

/**
 * React component to render a customizable icon button.
 * @param icon - **React.ReactNode** - The icon to be displayed inside the button.
 * @param onPress - **() => void** - Function to be called when the button is pressed.
 * @param style - **StyleProp<ViewStyle>** - Optional custom styles for the button.
 * @param type - **'solid' | 'outline'** - The type of the button. Default: **'solid'**.
 * @returns React.JSX.Element - A customisable icon button.
 */

const CustomIconButton = ({
  icon,
  onPress,
  style,
  type = 'solid',
  disable,
}: CustomIconButtonProps) => {
  const { colors } = useAppTheme();
  const combinedStyles = [
    type === 'solid'
      ? [styles.buttonSolid, { backgroundColor: colors.primaryColor }]
      : type === 'outline'
        ? [styles.buttonOutline, { borderColor: colors.primaryColor }]
        : styles.buttonClear,
    style,
  ];

  return (
    <TouchableOpacity
      style={combinedStyles}
      onPress={onPress}
      disabled={disable}>
      {icon}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonSolid: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonOutline: {
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonClear: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CustomIconButton;
