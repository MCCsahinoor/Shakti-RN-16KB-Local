import React from 'react';
import {
  Modal,
  View,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  Text,
  Platform,
  StatusBar,
} from 'react-native';
import Pdf from 'react-native-pdf';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../theme/theme';
import Share from 'react-native-share';
import RNFS from 'react-native-fs';
import {SafeAreaView} from 'react-native-safe-area-context';

interface CustomPdfViewerProps {
  visible: boolean;
  filePath: string | null;
  onClose: () => void;
  showShare?: boolean;
}

const CustomPdfViewer: React.FC<CustomPdfViewerProps> = ({
  visible,
  filePath,
  onClose,
  showShare = true,
}) => {
  const handleSharePdf = async () => {
    if (!filePath) return;
    try {
      const exists = await RNFS.exists(filePath);
      if (!exists) {
        console.log('File does not exist:', filePath);
        return;
      }
      const shareOptions = {
        title: 'Share PDF',
        url: Platform.OS === 'android' ? `file://${filePath}` : filePath,
        type: 'application/pdf',
        message: 'Please find the attached PDF.',
      };
      await Share.open(shareOptions);
    } catch (error) {
      console.log('Error sharing PDF:', error);
    }
  };

  if (!filePath) return null;
  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
      transparent={true}
      statusBarTranslucent={true}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView
        style={styles.gradientContainer}
        edges={['bottom', 'left', 'right', 'top']}>
        <View style={styles.container}>
          {/* Share and Close Buttons */}
          {showShare && (
            <TouchableOpacity
              style={styles.premiumShareButton}
              onPress={handleSharePdf}
              activeOpacity={0.85}>
              <LinearGradient
                colors={[
                  Colors.primary_shades_bg_3,
                  Colors.primary_shades_bg_5,
                ]}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}
                style={styles.premiumShareGradient}>
                <Icon
                  name="share"
                  size={28}
                  color={Colors.full_white}
                  style={{
                    shadowColor: Colors.primary_shades_bg_4,
                    shadowOffset: {width: 0, height: 2},
                    shadowOpacity: 0.3,
                    shadowRadius: 4,
                    elevation: 4,
                  }}
                />
              </LinearGradient>
            </TouchableOpacity>
          )}
          <Pdf
            source={{uri: `file://${filePath}`}}
            style={styles.pdf}
            onError={error => {
              console.log('PDF load error:', error);
            }}
          />
          <View style={styles.modalGroupBtn}>
            <Pressable
              style={({pressed}) => [
                styles.modalCloseBtn,
                pressed && styles.modalCloseBtnPressed,
              ]}
              onPress={onClose}>
              <View style={{width: 8}} />
              <Text style={styles.modalCloseTx}>Close</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  closeButton: {
    position: 'absolute',
    top: 30,
    right: 20,
    zIndex: 10,
    backgroundColor: Colors.pageBackground,
    borderRadius: 20,
    padding: 4,
  },
  pdf: {
    flex: 1,
  },
  modalGroupBtn: {
    backgroundColor: Colors.pageBackground,
    borderTopWidth: 1,
    borderStyle: 'solid',
    borderColor: Colors.RedColor + '80',
    paddingVertical: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexDirection: 'row',
    width: '100%',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -1,
    },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 2,
  },
  modalCloseBtn: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: 6,
  },
  modalCloseBtnPressed: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  modalCloseTx: {
    color: Colors.RedColor,
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
    marginBottom: 0,
    letterSpacing: 0.2,
  },
  premiumShareButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 10,
    borderRadius: 24,
    width: 48,
    height: 48,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 6,
    borderWidth: 1.5,
    borderColor: Colors.primary_tints_bg_8,
    overflow: 'hidden',
  },
  premiumShareGradient: {
    flex: 1,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CustomPdfViewer;
