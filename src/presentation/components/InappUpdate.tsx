import React from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  Dimensions,
  Linking,
  Platform,
  StatusBar,
} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import {Colors, Fonts} from '../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import CustomButton from './AllInputs/CustomButtons';
import RNExitApp from 'react-native-exit-app';

interface I_InAppUpdateProps {
  visible: boolean;
  onClose?: () => void;
  title?: string;
  description?: string;
  updateButtonText?: string;
  cancelButtonText?: string;
}

const InAppUpdate: React.FC<I_InAppUpdateProps> = ({
  visible = false,
  onClose,
  title = 'Update your application to the latest version',
  description = 'A brand new version of the SHAKTI app is available in the Store. Please update your app to use all of our amazing features',
  updateButtonText = 'Update Now',
  cancelButtonText = 'Later',
}) => {
  const handleUpdate = () => {
    let updateAndroid = `https://play.google.com/store/apps/details?id=com.berger.app.suvidha.dealer`;
    let updateIOS = `https://apps.apple.com/us/app/berger-shakti/id1140061597`;
    Linking.openURL(Platform.OS === 'android' ? updateAndroid : updateIOS);
    onClose?.();
    if (Platform.OS === 'android') {
      // BackHandler.exitApp();
      RNExitApp.exitApp();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      statusBarTranslucent={true}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaProvider>
        <SafeAreaView style={{flex: 1}} edges={['bottom', 'left', 'right']}>
          <View style={styles.modalOverlay}>
            <LinearGradient
              colors={[Colors.pageBackground + '00', '#ffffff', '#fff']}
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}>
              <View style={styles.modalContainer}>
                <View style={styles.content}>
                  <View style={styles.header}>
                    <LottieView
                      source={require('../assets/lotty/newUpdate.json')}
                      autoPlay
                      loop
                      style={styles.lottieAnimation}
                    />
                    <Text style={styles.title}>NEW UPDATE IS AVAILABLE</Text>
                    <Text style={{...styles.title, fontSize: 17}}>{title}</Text>
                  </View>

                  <View style={styles.body}>
                    <Text style={styles.description}>{description}</Text>
                  </View>

                  <View style={styles.footer}>
                    <View style={{width: '100%'}}>
                      <CustomButton
                        title={updateButtonText}
                        onPress={handleUpdate}
                        type={'Flat'}
                        paddingVertical={10}
                        paddingHorizontal={12}
                        fontSize={16}
                        isAPICall={false}
                        disabled={false}
                        bgColor={Colors.primary_shades_bg_5}
                        fontFamily={Fonts.PoppinsMedium}
                        radius={8}
                        useGradient={true}
                        gradientColors={[
                          Colors.primary_shades_bg_2,
                          Colors.primary_shades_bg_5,
                        ]}
                      />
                    </View>
                  </View>
                </View>
              </View>
            </LinearGradient>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  lottieAnimation: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  modalContainer: {
    width: '100%',
    backgroundColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    height: '100%',
  },
  content: {
    padding: 10,
    flex: 1,
    justifyContent: 'flex-end',
  },
  header: {
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    color: Colors.primary_shades_bg_5,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsBold,
  },
  body: {
    marginBottom: 30,
  },
  description: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    fontFamily: Fonts.PoppinsRegular,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    width: '100%',
  },
});

export default InAppUpdate;
