/**
 * @format
 */

import './gesture-handler';
import './src/app/configuration/LoggerConfiguration';
import { AppRegistry } from 'react-native';
import 'intl-pluralrules';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
