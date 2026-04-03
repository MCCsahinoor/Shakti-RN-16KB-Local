import React, {useEffect, useRef} from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {Colors, Fonts} from '../theme/theme';
import LottieView from 'lottie-react-native';

interface CustomSubmitModalProps {
  visible: boolean;
  onRequestClose?: () => void;
  title?: string;
  subtitle?: string;
  footerText?: string;
  autoClose?: boolean;
  autoCloseDelay?: number;
}

const CustomSubmitModal: React.FC<CustomSubmitModalProps> = ({
  visible,
  onRequestClose = () => {},
  title = 'Processing Request',
  subtitle = 'Please wait while we process your request',
  footerText = 'Your request will be completed shortly',
  autoClose = true,
  autoCloseDelay = 2000,
}) => {
  useEffect(() => {
    if (visible && autoClose) {
      const timer = setTimeout(() => {
        onRequestClose();
      }, autoCloseDelay);

      return () => clearTimeout(timer);
    }
  }, [visible, autoClose, autoCloseDelay, onRequestClose]);

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onRequestClose}
      statusBarTranslucent={true}>
      <StatusBar backgroundColor="rgba(0,0,0,0.6)" barStyle="light-content" />
      <View style={styles.modalOverlay}>
        <View style={styles.submittingContainer}>
          <View style={styles.premiumHeader}>
            <View style={styles.premiumIconContainer}>
              <FontAwesome
                name="send-o"
                size={24}
                color={Colors.primary_shades_bg_3}
              />
            </View>
            <Text style={styles.premiumTitle}>{title}</Text>
            <Text style={styles.premiumSubtitle}>{subtitle}</Text>
          </View>

          <View>
            <LottieView
              source={require('../assets/lotty/Loading.json')}
              autoPlay
              loop
              style={styles.lottieAnimation}
            />
          </View>

          <View style={styles.premiumFooter}>
            <MaterialIcons
              name="info-outline"
              size={16}
              color={Colors.textColor + '80'}
            />
            <Text style={styles.footerText}>{footerText}</Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  submittingContainer: {
    backgroundColor: Colors.full_white,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 240,
    maxWidth: 300,
  },
  premiumHeader: {
    alignItems: 'center',
    marginBottom: 10,
  },
  premiumIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primary_shades_bg_3 + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  premiumTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textColor,
    marginBottom: 3,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsBold,
  },
  premiumSubtitle: {
    fontSize: 12,
    color: Colors.textColor + '70',
    textAlign: 'center',
    lineHeight: 16,
    fontFamily: Fonts.PoppinsRegular,
  },
  lottieAnimation: {
    width: 120,
    height: 120,
  },
  premiumFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  footerText: {
    fontSize: 11,
    color: Colors.textColor + '60',
    marginLeft: 5,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsRegular,
    lineHeight: 16,
  },
});

export default CustomSubmitModal;
