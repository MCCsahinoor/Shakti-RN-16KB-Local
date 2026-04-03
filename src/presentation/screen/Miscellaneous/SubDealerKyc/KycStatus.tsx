import LottieView from 'lottie-react-native';
import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Image} from 'react-native';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';

const KycStatus = ({navigation}: any) => {
  const goToHomePage = () => {
    navigation.navigate('DrawerStack', {
      screen: COMMON_APP_ROUTE_NAME.HomeScreen,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.checkmarkContainer}>
        <LottieView
          source={require('../../../assets/lotty/greenTick.json')}
          autoPlay
          loop={false}
          style={{width: 100, height: 100}}
        />
      </View>

      <Text style={styles.message}>Customer KYC has been</Text>
      <Text style={styles.completed}>COMPLETED</Text>

      <TouchableOpacity style={styles.button} onPress={goToHomePage}>
        <Text style={styles.buttonText}>BACK TO HOME PAGE</Text>
      </TouchableOpacity>
    </View>
  );
};

export default KycStatus;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  checkmarkContainer: {
    marginBottom: 20,
  },
  checkmark: {
    width: 100,
    height: 100,
  },
  message: {
    fontSize: 16,
    color: '#444',
  },
  completed: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'green',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#ff6600', // Orange
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 30,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
