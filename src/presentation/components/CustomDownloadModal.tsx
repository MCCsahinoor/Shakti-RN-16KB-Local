import React from 'react';
import { View, Text, StyleSheet, Modal } from 'react-native';
import { Colors, Fonts } from '../theme/theme';
import LottieView from 'lottie-react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface CustomDownloadModalProps {
  visible: boolean;
  onRequestClose?: () => void;
  title?: string;
  subtitle?: string;
  progressText?: string;
  footerText?: string;
}

const CustomDownloadModal: React.FC<CustomDownloadModalProps> = ({
  visible,
  onRequestClose = () => { },
  title = 'Downloading Statement',
  subtitle = 'Please wait while we prepare your document',
  progressText = 'Processing...',
  footerText = 'Your PDF will be ready shortly',
}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onRequestClose}
      statusBarTranslucent={true}>
      <View style={styles.modalOverlay}>
        <View style={styles.downloadingContainer}>
          <View style={styles.premiumHeader}>
            <View style={styles.premiumIconContainer}>
              <Icon
                name="cloud-download"
                size={24}
                color={Colors.primary_shades_bg}
              />
            </View>
            <Text style={styles.premiumTitle}>{title}</Text>
            <Text style={styles.premiumSubtitle}>{subtitle}</Text>
          </View>

          <View style={styles.animationContainer}>
            <LottieView
              source={require('../assets/lotty/downloading.json')}
              autoPlay
              loop
              style={styles.lottieAnimation}
            />
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
            <Text style={styles.progressText}>{progressText}</Text>
          </View>

          <View style={styles.premiumFooter}>
            <Icon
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
  downloadingContainer: {
    backgroundColor: Colors.full_white,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
    minWidth: 260,
    maxWidth: 320,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg + '20',
  },
  premiumHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  premiumIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary_shades_bg + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  premiumTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textColor,
    marginBottom: 3,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsMedium
  },
  premiumSubtitle: {
    fontSize: 12,
    color: Colors.textColor + '70',
    textAlign: 'center',
    lineHeight: 16,
    fontFamily: Fonts.PoppinsRegular
  },
  animationContainer: {
    marginBottom: 14,
    padding: 2,
  },
  lottieAnimation: {
    width: 70,
    height: 70,
  },
  progressContainer: {
    width: '100%',
    marginBottom: 14,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.primary_shades_bg + '20',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary_shades_bg,
    borderRadius: 3,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 1,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textColor,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsMedium
  },
  premiumFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  footerText: {
    fontSize: 11,
    color: Colors.textColor + '60',
    marginLeft: 5,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsRegular
  },
});

export default CustomDownloadModal;
