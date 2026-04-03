import React from 'react';
import {StyleSheet, View} from 'react-native';
import {WebView} from 'react-native-webview';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
interface WebViewScreenProps {
  navigation: NativeStackNavigationProp<any>;
  route: {
    params: {
      url: string;
    };
  };
}

const WebViewScreen: React.FC<WebViewScreenProps> = ({route, navigation}) => {
  const {url} = route.params;

  return (
    <>
      <View style={styles.webview}>
        <CustomInnerPageHeader
          navigation={navigation}
          headerTitle={'Back'}
          height={90}
        />
        <WebView source={{uri: url}} startInLoadingState={true} />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  webview: {
    flex: 1,
  },
});

export default WebViewScreen;
