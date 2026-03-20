import { useEffect, useState } from 'react';
import {
  KeyboardTypeOptions,
  Platform,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { useAppTheme } from '../../app/theme/ThemeContext';
import EyeVisibleIcon from '../../../assets/icons/EyeVisible.svg';
import EyeInVisibleIcon from '../../../assets/icons/EyeInVisible.svg';
import { i18nUtils } from '../../app/localization/i18nUtils';
import Spacer from '../common/Spacer';
import useGlobalStyles from '../../app/theme/useGlobalStyles';

interface CustomTextFieldProps {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  iconContainerStyle?: StyleProp<ViewStyle>;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onSubmitEditing?: () => void;
  keyboardType?: KeyboardTypeOptions;
  spellCheck?: boolean;
  autoCorrect?: boolean;
  secureTextEntry?: boolean;
  inputStyle?: StyleProp<TextStyle>;
  outerContainerStyle?: StyleProp<ViewStyle>;
  showHideIcon?: boolean;
  editable?: boolean;
  numberOfLines?: number;
  largestAllowedNumber?: number;
  smallestAllowedNumber?: number;
  multiline?: boolean;
  maxLength?: number;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoFocus?: boolean;
  insideBottomSheet?: boolean;
  textAlignVertical?: 'auto' | 'center' | 'top' | 'bottom';
  validationFunctionOnType?: (text: string) => string;
  validationFunctionOnSave?: (text: string) => string;
  showCharacterCount?: boolean;
}

const CustomTextField = ({
  leftIcon,
  rightIcon,
  iconContainerStyle,
  placeholder,
  value,
  onChangeText,
  onSubmitEditing,
  keyboardType = 'default',
  spellCheck = false,
  autoCorrect = false,
  secureTextEntry = false,
  inputStyle,
  outerContainerStyle,
  showHideIcon = false,
  editable = true,
  numberOfLines = 1,
  largestAllowedNumber,
  smallestAllowedNumber,
  multiline = false,
  maxLength,
  autoCapitalize = 'none',
  autoFocus = false,
  insideBottomSheet = false,
  textAlignVertical = 'center',
  validationFunctionOnType,
  validationFunctionOnSave,
  showCharacterCount = false,
}: CustomTextFieldProps) => {
  const globalStyles = useGlobalStyles();
  const { colors } = useAppTheme();
  const [hidePassword, setHidePassword] = useState(secureTextEntry);

  const [fieldValue, setFieldValue] = useState<string>();

  const [renderKey, setRenderKey] = useState(0);
  const handleReRender = () => {
    if (renderKey === 0 && Platform.OS === 'android') {
      setRenderKey(k => k + 1);
    }
  };

  const handleChangeText = (text: string) => {
    let validatedText = validationFunctionOnType
      ? validationFunctionOnType(text)
      : text;
    if (text.length > 0 && largestAllowedNumber) {
      validatedText = `${Math.min(
        Number(validatedText),
        largestAllowedNumber,
      )}`;
    }
    onChangeText?.(validatedText);
    setFieldValue(validatedText);
  };

  const handleFocusOut = () => {
    let validatedText = fieldValue;
    if (validationFunctionOnSave && validatedText !== undefined) {
      validatedText = validationFunctionOnSave(validatedText);
    }

    if (smallestAllowedNumber) {
      validatedText = `${Math.max(
        Number(validatedText === undefined ? '0' : validatedText),
        smallestAllowedNumber,
      )}`;
    }

    setFieldValue(validatedText);
    onChangeText?.(validatedText !== undefined ? validatedText : '');
    onSubmitEditing?.();
  };

  useEffect(() => {
    // if ((!fieldValue || fieldValue.length === 0) && value) {
    if (value !== undefined) {
      setFieldValue(value);
    }
  }, [value]);

  const commonTextInputProps: TextInputProps = {
    style: [
      globalStyles.globalText16,
      styles.input,
      !editable && globalStyles.disabledStyle,
      inputStyle,
    ],
    placeholder,
    value: fieldValue,
    onChangeText: handleChangeText,
    onSubmitEditing: handleFocusOut,
    onBlur: handleFocusOut,
    underlineColorAndroid: 'transparent',
    spellCheck,
    keyboardType,
    autoCorrect,
    secureTextEntry: hidePassword,
    editable,
    placeholderTextColor: colors.gray,
    numberOfLines,
    multiline,
    autoCapitalize,
    maxLength,
    autoFocus,
    verticalAlign: 'top',
    textAlignVertical: textAlignVertical,
    textAlign: i18nUtils.isRTL ? 'right' : 'left',
  };

  return (
    <>
      <View
        style={[
          styles.mainContainer,
          { borderColor: colors.lightGray },
          globalStyles.minPaddingH,
          outerContainerStyle,
          !editable && { borderColor: colors.lightGray },
        ]}>
        {/* left icon */}
        {leftIcon && (
          <View style={[globalStyles.minPaddingR, iconContainerStyle]}>
            {leftIcon}
          </View>
        )}

        {/* input field */}
        <View style={[globalStyles.fullFlex]}>
          <TextInput
            key={renderKey}
            onLayout={handleReRender}
            {...commonTextInputProps}
          />
        </View>

        {/* show / hide icon */}
        {showHideIcon && (
          <TouchableOpacity
            onPress={() => setHidePassword(!hidePassword)}
            style={[globalStyles.minPaddingL]}>
            {hidePassword ? (
              <EyeInVisibleIcon color={colors.darkGray} />
            ) : (
              <EyeVisibleIcon color={colors.darkGray} />
            )}
          </TouchableOpacity>
        )}

        {/* right icon */}
        {rightIcon && (
          <View style={[globalStyles.minPaddingL, iconContainerStyle]}>
            {rightIcon}
          </View>
        )}
      </View>

      {/* character count */}
      {showCharacterCount && (
        <View style={[styles.conterContainer]}>
          <Spacer height={5} />
          <Text style={[globalStyles.globalText12]}>
            {fieldValue?.length ?? '0'}/{maxLength ?? '--'}
          </Text>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: 'row',
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
  },
  input: {
    height: 60,
    textDecorationLine: 'none',
    textAlignVertical: 'center',
  },
  conterContainer: { alignItems: 'flex-end' },
});

export default CustomTextField;
