import {Platform, StatusBar, StyleSheet} from 'react-native';

function getStatusBarHeight():
  | import('react-native').DimensionValue
  | undefined {
  throw new Error('Function not implemented.');
}

export const CommonStyle = () => {
  return Platform.OS === 'android' ? StatusBar.currentHeight : StatusBar.currentHeight;
};

export default CommonStyle;
