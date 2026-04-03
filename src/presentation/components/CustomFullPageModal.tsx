import React, { useEffect, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomToastUI from './CustomToastUI';
import { CustomWaveBackground } from './CustomWaveBackground';

interface CustomFullPageModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children?: React.ReactNode;
  borderRadius?: number;
  headerIconFamily?: string;
  headerIconName?: string;
  themeOne?: string;
  themeTwo?: string;
  textTheme?: string;
}

const CustomFullPageModal: React.FC<CustomFullPageModalProps> = ({
  visible,
  onClose,
  title,
  children,
  borderRadius = 10,
  headerIconFamily,
  headerIconName,
  themeOne = Colors.primary_shades_bg_5,
  themeTwo = Colors.primary_shades_bg_3,
  textTheme = Colors.full_white,
}) => {
  // Wave animation refs (same as CustomInnerPageHeader)
  const wave1Animation = useRef(new Animated.Value(0)).current;
  const wave2Animation = useRef(new Animated.Value(0)).current;
  const wave1Scale = useRef(new Animated.Value(1)).current;
  const wave2Scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    start();
  }, [wave1Animation, wave1Scale, wave2Animation, wave2Scale]);
  const start = (): void => {
    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(wave1Animation, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(wave1Scale, {
            toValue: 1.2,
            duration: 2000,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(wave1Animation, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(wave1Scale, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
        ]),
      ]),
    ).start();

    setTimeout(() => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(wave2Animation, {
              toValue: 1,
              duration: 2500,
              useNativeDriver: true,
            }),
            Animated.timing(wave2Scale, {
              toValue: 1.3,
              duration: 2500,
              useNativeDriver: true,
            }),
          ]),
          Animated.parallel([
            Animated.timing(wave2Animation, {
              toValue: 0,
              duration: 2500,
              useNativeDriver: true,
            }),
            Animated.timing(wave2Scale, {
              toValue: 1,
              duration: 2500,
              useNativeDriver: true,
            }),
          ]),
        ]),
      ).start();
    }, 800);
  };
  let dynamicIcon: React.ReactNode = null;
  if (headerIconFamily && headerIconName) {
    const iconProps = {
      name: headerIconName,
      size: 20,
      color: Colors.full_white,
    };
    switch (headerIconFamily) {
      case 'MaterialCommunityIcons':
        dynamicIcon = <MaterialCommunityIcons {...iconProps} />;
        break;
      case 'Ionicons':
        dynamicIcon = <Ionicons {...iconProps} />;
        break;
      case 'FontAwesome':
        dynamicIcon = <FontAwesome {...iconProps} />;
        break;
      case 'FontAwesome5':
        dynamicIcon = <FontAwesome5 {...iconProps} />;
        break;
      case 'AntDesign':
        dynamicIcon = <AntDesign {...iconProps} />;
        break;
      case 'Entypo':
        dynamicIcon = <Entypo {...iconProps} />;
        break;
      case 'Feather':
        dynamicIcon = <Feather {...iconProps} />;
        break;
      case 'MaterialIcons':
        dynamicIcon = <MaterialIcons {...iconProps} />;
        break;
      case 'SimpleLineIcons':
        dynamicIcon = <SimpleLineIcons {...iconProps} />;
        break;
      default:
        dynamicIcon = null;
    }
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent>
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right',]}>
        <View style={[styles.overlay, styles.fullScreenOverlay]}>
          <View style={[styles.modalContainer, styles.fullScreenModal]}>
            <LinearGradient
              useAngle={true}
              colors={[themeOne, themeTwo]}
              style={[
                styles.headerGradient,
                {
                  borderRadius: borderRadius,
                },
              ]}>
              <View style={styles.headerGradientContent}>
                <CustomWaveBackground
                  wave1Opacity={wave1Animation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.3, 0.7],
                  })}
                  wave1Scale={wave1Scale}
                  wave2Opacity={wave2Animation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.2, 0.5],
                  })}
                  wave2Scale={wave2Scale}
                />
                <View style={styles.headerRow}>
                  <View style={styles.titleContainer}>
                    <View style={styles.titleRow}>
                      {dynamicIcon && (
                        <View style={styles.headerIconBg}>
                          <View style={styles.headerIcon}>{dynamicIcon}</View>
                        </View>
                      )}
                      <Text style={styles.title}>{title}</Text>
                    </View>
                  </View>

                  <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                    <Ionicons name="close" size={22} color={Colors.full_white} />
                  </TouchableOpacity>
                </View>
              </View>
            </LinearGradient>

            <View style={[styles.content, styles.fullScreenContent]}>
              {children}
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
    backgroundColor: Colors.pageBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenOverlay: {
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    backgroundColor: Colors.pageBackground,
  },
  modalContainer: {
    width: '90%',
    backgroundColor: Colors.pageBackground,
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
  headerGradient: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  headerGradientContent: {
    paddingTop: Platform.OS === 'android' ? 40 : 60,
    paddingBottom: 5,
    paddingHorizontal: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 60,
    paddingHorizontal: 0,
  },
  closeButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: Colors.full_white + '20',
    marginLeft: 8,
  },
  titleContainer: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 40,
  },
  headerIconBg: {
    backgroundColor: Colors.full_white + '20',
    borderRadius: 8,
    padding: 8,
    marginRight: 4,
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    width: 40,
  },
  headerIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 24,
    width: 24,
  },
  title: {
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.full_white,
    fontSize: 16,
    textAlign: 'left',
    lineHeight: 24,
    paddingTop: 2,
    width: '85%',
  },
  rightButton: {
    minWidth: 40,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  rightButtonPlaceholder: {
    minWidth: 40,
  },
  content: {
    padding: 16,
    flexGrow: 1,
    overflow: 'hidden',
  },
  fullScreenContent: {
    padding: 0,
  },
  bottomGradientHeader: {
    width: '100%',
    height: 3,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});

export default CustomFullPageModal;
