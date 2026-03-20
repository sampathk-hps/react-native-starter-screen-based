// TODO: Replace with your feature implementation
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useGlobalStyles from '../../app/theme/useGlobalStyles';
import { useTypedTranslation } from '../../app/localization/useTypedTranslation';
import { HomeScreenProps } from '../../app/navigation/NavigationPropTypes';

const HomeScreen = (_props: HomeScreenProps) => {
  const globalStyles = useGlobalStyles();
  const { t } = useTypedTranslation();

  return (
    <SafeAreaView style={[globalStyles.anyContainer, globalStyles.fullFlex]}>
      <View style={[globalStyles.fullFlex, styles.container]}>
        <Text style={globalStyles.globalText16Medium}>{t('common.home')}</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;
