import { StyleProp, StyleSheet, Text, TextStyle, View } from 'react-native';
import { useAppTheme } from '../../app/theme/ThemeContext';
import useGlobalStyles from '../../app/theme/useGlobalStyles';

interface RequiredTextProps {
  text: string;
  textStyle?: StyleProp<TextStyle>;
  starStyle?: StyleProp<TextStyle>;
}

const RequiredText = ({ text, textStyle, starStyle }: RequiredTextProps) => {
  const globalStyles = useGlobalStyles();
  const { colors } = useAppTheme();
  return (
    <View style={styles.container}>
      <Text style={[globalStyles.globalText14, textStyle]}>
        {text}{' '}
        <Text
          style={[
            globalStyles.globalText14,
            styles.star,
            { color: colors.alert },
            starStyle,
          ]}>
          *
        </Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    marginLeft: 2,
    fontSize: 14,
  },
});

export default RequiredText;
