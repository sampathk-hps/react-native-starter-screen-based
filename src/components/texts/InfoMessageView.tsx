import { StyleSheet, Text, View } from 'react-native';
import InfoIcon from '../../../assets/icons/Info.svg';
import { PropsWithChildren } from 'react';
import { useAppTheme } from '../../app/theme/ThemeContext';
import Spacer from '../common/Spacer';
import useGlobalStyles from '../../app/theme/useGlobalStyles';

interface InfoMessageViewProps extends PropsWithChildren {
  message?: string;
  isError?: boolean;
  icon?: React.ComponentType<any>;
  iconColor?: string;
  backgroundColor?: string;
  backgroundBorderColor?: string;
}

const InfoMessageView = ({
  message,
  isError = false,
  children,
  icon: Icon = InfoIcon,
  iconColor,
  backgroundColor,
  backgroundBorderColor,
}: InfoMessageViewProps) => {
  const globalStyles = useGlobalStyles();
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        globalStyles.midPaddingH,
        globalStyles.midPaddingV,
        styles.infoContainer,
        {
          backgroundColor: isError ? colors.alertBg : colors.infoBg,
          borderColor: isError ? colors.alertLight : colors.info,
        },
        {
          backgroundColor: backgroundColor || colors.infoBg,
          borderColor: backgroundBorderColor || colors.info,
        },
      ]}>
      <Icon
        height={15}
        width={15}
        color={iconColor ?? (isError ? colors.alert : colors.infoDark)}
        style={styles.infoIcon}
      />
      <Spacer width={10} />

      <View style={[styles.infoText]}>
        {message && (
          <Text
            style={[
              globalStyles.globalText14,
              styles.infoText,
              {
                color: colors.primaryText,
              },
            ]}>
            {message}
          </Text>
        )}

        {children && <>{children}</>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  infoContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 5,
  },
  infoText: {
    textAlign: 'left',
    alignSelf: 'center',
    width: '95%',
  },
  infoIcon: {
    marginTop: 2,
  },
});

export default InfoMessageView;
