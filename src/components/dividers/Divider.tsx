import { DimensionValue, StyleProp, View, ViewStyle } from 'react-native';
import { useAppTheme } from '../../app/theme/ThemeContext';

interface DividerProps {
  height?: DimensionValue;
  width?: DimensionValue;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * React  component that renders a horizontal line to separate content.
 * @param height - **number** - The height of the divider. Default is 0.5.
 * @param color - **string** - The color of the divider. Default is colors.lightGray.
 * @param style - **StyleProp<ViewStyle>** - Custom styles for the divider.
 * @returns React.JSX.Element - A customizable divider component.
 */
const Divider = ({
  height = 1,
  width = '100%',
  color,
  style,
}: DividerProps) => {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        { height, width, backgroundColor: color ?? colors.alternate },
        style,
      ]}
    />
  );
};

export default Divider;
