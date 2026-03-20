import { JSXElementConstructor, PropsWithChildren, ReactElement } from 'react';
import {
  RefreshControlProps,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface CustomKeyboardAwareScrollViewProps extends PropsWithChildren {
  refreshControl?: ReactElement<
    RefreshControlProps,
    string | JSXElementConstructor<any>
  >;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  ref?: React.Ref<KeyboardAwareScrollView>;
  showsVerticalScrollIndicator?: boolean;
}

const CustomKeyboardAwareScrollView = ({
  children,
  refreshControl,
  style,
  contentContainerStyle,
  ref,
  showsVerticalScrollIndicator,
}: CustomKeyboardAwareScrollViewProps) => {
  return (
    <KeyboardAwareScrollView
      ref={ref}
      style={style}
      contentContainerStyle={contentContainerStyle}
      enableOnAndroid={true}
      enableAutomaticScroll={true}
      extraHeight={150}
      extraScrollHeight={50}
      keyboardShouldPersistTaps="handled"
      keyboardOpeningTime={0}
      refreshControl={refreshControl}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}>
      {children}
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({});

export default CustomKeyboardAwareScrollView;
