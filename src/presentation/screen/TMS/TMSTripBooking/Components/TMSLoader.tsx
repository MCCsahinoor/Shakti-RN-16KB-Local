import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomToastUI from '../../../../components/CustomToastUI';
import LottieView from 'lottie-react-native';

interface TMSLoaderProps {
  visible: boolean;
  onClose: () => void;
  title: string;
}

const TMSLoader: React.FC<TMSLoaderProps> = ({
  visible,
  onClose,
  title,
}) => {

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent>
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        <View style={[styles.overlay, styles.fullScreenOverlay]}>
          <View style={[styles.modalContainer, styles.fullScreenModal]}>
            <View style={[styles.content, styles.fullScreenContent]}>
              <LottieView
                source={require('../../../../assets/lotty/Location.json')}
                autoPlay
                loop
                style={styles.lottieAnimation}
              />
              <Text style={styles.loaderText}>Don't be hurry, Please Wait..</Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
      <CustomToastUI />
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenOverlay: {
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    backgroundColor: '#00000099',
  },
  modalContainer: {
    width: '90%',
    borderRadius: 10,
    overflow: 'hidden',
    maxHeight: '90%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  lottieAnimation: {
    width: '100%',
    height: 150,
  },
  loaderText: {
    fontSize: 16, 
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    textShadowColor: Colors.dark_black,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 10,
  },
  fullScreenModal: {
    width: '100%',
    height: '100%',
    maxHeight: '100%',
    borderRadius: 0,
    alignSelf: 'stretch',
    shadowColor: 'transparent',
    elevation: 0,
    padding: 0,
  },
  content: {
    padding: 16,
    flexGrow: 1,
    overflow: 'hidden',
  },
  fullScreenContent: {
    padding: 0,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default TMSLoader;
