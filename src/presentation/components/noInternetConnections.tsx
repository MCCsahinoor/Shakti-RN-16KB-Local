import LottieView from 'lottie-react-native';
import React, {useEffect, useState} from 'react';
import {Text, StyleSheet, View, Dimensions} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors, Fonts} from '../theme/theme';
import NetInfo, {useNetInfo} from '@react-native-community/netinfo';

const NoInternetConnection: React.FC<any> = () => {
  const [isConnected, setIsConnected] = useState<any>(true);
  // const netInfo = useNetInfo();

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  if (!isConnected) {
    return (
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          justifyContent: 'flex-end',
          alignItems: 'center',
        }}>
        <LinearGradient
          style={styles.container}
          colors={[Colors.primary_shades_bg_5 + 50, Colors.primary_shades_bg_5]}
          locations={[0, 1]}>
          <View style={styles.contentContainer}>
            <LottieView
              source={require('../assets/lotty/NoNet.json')}
              style={{width: 200, height: 200, transform: 'scale(1.5)'}}
              autoPlay
              loop
            />
            <Text style={styles.textHeader}>No Internet Connection</Text>
            <Text style={styles.text}>
              We can't connect to the internet. Please check your connection and
              try again.
            </Text>
          </View>
        </LinearGradient>
      </View>
    );
  }

  return null; // Return null when connected
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 20,
  },
  text: {
    color: Colors.full_white,
    fontSize: 16,
    textAlign: 'center',
    fontFamily: Fonts.RobotoRegular,
    marginTop: 8,
  },
  textHeader: {
    color: Colors.full_white,
    fontSize: 20,
    textAlign: 'center',
    fontFamily: Fonts.RobotoMedium,
  },
});

export default NoInternetConnection;
