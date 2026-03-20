import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../../../screens/home/HomeScreen';
import ProfileScreen from '../../../screens/profile/ProfileScreen';
import HomeIcon from '../../../../assets/icons/House.svg';
import HomeOutlineIcon from '../../../../assets/icons/HouseOutline.svg';
import UserIcon from '../../../../assets/icons/User.svg';
import UserCircleIcon from '../../../../assets/icons/UserCircle.svg';
import SettingsIcon from '../../../../assets/icons/Settings.svg';
import { StatusBar, Text, View } from 'react-native';
import { RootStackParamList } from '../NavigationPropTypes';
import { useTypedTranslation } from '../../localization/useTypedTranslation';
import { StringUtils } from '../../../utils/StringUtils';
import useGlobalStyles from '../../theme/useGlobalStyles';
import { useAppTheme } from '../../theme/ThemeContext';
import { ThemeConfiguration } from '../../theme/ThemeConfiguration';
import SettingsScreen from '../../../screens/settings/SettingsScreen';

const Tab = createBottomTabNavigator<RootStackParamList>();

const BottomTabs = () => {
  const globalStyles = useGlobalStyles();
  const { colors } = useAppTheme();
  const { t } = useTypedTranslation();

  return (
    <>
      <StatusBar
        barStyle={ThemeConfiguration.decideStatusBarStyle(colors.headerBg)}
        backgroundColor={colors.headerBg}
      />
      <View style={[globalStyles.fullFlex]}>
        <Tab.Navigator
          initialRouteName="HomeScreen"
          screenOptions={() => ({
            tabBarActiveTintColor: colors.primaryColor,
            tabBarLabelStyle: [
              globalStyles.globalText12,
              { fontWeight: '500' },
            ],
            headerTintColor: colors.headerText,
            headerStyle: {
              backgroundColor: colors.headerBg,
            },
            tabBarStyle: globalStyles.anyContainer,
          })}>
          <Tab.Screen
            name="HomeScreen"
            component={HomeScreen}
            options={{
              tabBarLabel: ({ focused }) => {
                return (
                  <Text
                    style={[
                      globalStyles.globalText12,
                      !focused && { color: colors.gray },
                    ]}>
                    {StringUtils.capitalizeFirstLetters(t('common.home'))}
                  </Text>
                );
              },
              tabBarIcon: ({ color, focused }) => {
                if (focused) {
                  return <HomeIcon color={color} />;
                } else {
                  return <HomeOutlineIcon color={color} />;
                }
              },
              headerShadowVisible: false,
              headerShown: false,
              headerStatusBarHeight: 0,
              title: '',
            }}
          />
          <Tab.Screen
            name="ProfileScreen"
            component={ProfileScreen}
            options={{
              tabBarLabel: ({ focused }) => {
                return (
                  <Text
                    style={[
                      globalStyles.globalText12,
                      !focused && { color: colors.gray },
                    ]}>
                    {StringUtils.capitalizeFirstLetters(t('common.profile'))}
                  </Text>
                );
              },
              tabBarIcon: ({ color, focused }) => {
                if (focused) {
                  return <UserCircleIcon color={color} />;
                } else {
                  return <UserIcon color={color} />;
                }
              },
              headerShown: false,
              title: t('common.profile'),
            }}
          />
          <Tab.Screen
            name="SettingsScreen"
            component={SettingsScreen}
            options={{
              tabBarLabel: ({ focused }) => {
                return (
                  <Text
                    style={[
                      globalStyles.globalText12,
                      !focused && { color: colors.gray },
                    ]}>
                    {StringUtils.capitalizeFirstLetters(t('common.settings'))}
                  </Text>
                );
              },
              tabBarIcon: ({ color }) => {
                return <SettingsIcon color={color} />;
              },
              headerShown: false,
              title: t('common.settings'),
            }}
          />
        </Tab.Navigator>
      </View>
    </>
  );
};

export default BottomTabs;
