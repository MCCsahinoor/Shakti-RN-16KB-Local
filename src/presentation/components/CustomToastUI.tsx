import React from 'react';
import Toast, {
  BaseToast,
  ErrorToast,
  ToastConfig,
} from 'react-native-toast-message';
import {StyleSheet, View, ViewStyle} from 'react-native';
import {Colors, Fonts} from '../theme/theme';
import {SafeAreaView} from 'react-native-safe-area-context';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

interface ToastProps {
  text1?: string;
  text2?: string;
  onPress?: () => void;
}

const CustomToastUI: React.FC = () => {
  // Reusable toast styles for consistency
  const getBaseToastStyles = (color: string): ViewStyle => ({
    borderLeftColor: color,
    borderLeftWidth: 1.5,
    borderRightColor: color,
    borderRightWidth: 1.5,
    borderTopColor: color,
    borderTopWidth: 1.5,
    borderBottomColor: color,
    borderBottomWidth: 1.5,
    backgroundColor: Colors.full_white,
    marginBottom: 4,
    width: '94%' as any,
    borderRadius: 8,
    shadowColor: color,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 12,
  });

  const commonTextStyle = {
    fontSize: 13,
    fontWeight: '500' as const,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 16,
  };

  const commonContentStyle = {
    paddingHorizontal: 12,
    paddingVertical: 8,
  };

  const toastConfig: ToastConfig = {
    success: (props: ToastProps) => (
      <BaseToast
        {...props}
        style={getBaseToastStyles(Colors.GreenColor)}
        contentContainerStyle={commonContentStyle}
        text1NumberOfLines={2}
        text2NumberOfLines={1}
        text1Style={commonTextStyle}
        text2Style={{
          ...commonTextStyle,
          fontSize: 11,
          color: Colors.color_dark_gray,
          opacity: 0.7,
        }}
        renderLeadingIcon={() => (
          <View style={styles.iconContainer}>
            <View
              style={[
                styles.iconBackground,
                {backgroundColor: Colors.GreenColor},
              ]}>
              <AntDesign name="check" size={14} color={Colors.full_white} />
            </View>
          </View>
        )}
      />
    ),
    error: (props: ToastProps) => (
      <ErrorToast
        {...props}
        style={getBaseToastStyles(Colors.RedColor)}
        contentContainerStyle={commonContentStyle}
        text1NumberOfLines={2}
        text2NumberOfLines={1}
        text1Style={commonTextStyle}
        text2Style={{
          ...commonTextStyle,
          fontSize: 11,
          color: Colors.color_dark_gray,
          opacity: 0.7,
        }}
        renderLeadingIcon={() => (
          <View style={styles.iconContainer}>
            <View
              style={[
                styles.iconBackground,
                {backgroundColor: Colors.RedColor},
              ]}>
              <MaterialIcons
                name="error-outline"
                size={14}
                color={Colors.full_white}
              />
            </View>
          </View>
        )}
      />
    ),
    info: (props: ToastProps) => (
      <BaseToast
        {...props}
        style={getBaseToastStyles(Colors.color_light_blue)}
        contentContainerStyle={commonContentStyle}
        text1NumberOfLines={2}
        text2NumberOfLines={1}
        text1Style={commonTextStyle}
        text2Style={{
          ...commonTextStyle,
          fontSize: 11,
          color: Colors.color_dark_gray,
          opacity: 0.7,
        }}
        renderLeadingIcon={() => (
          <View style={styles.iconContainer}>
            <View
              style={[
                styles.iconBackground,
                {backgroundColor: Colors.color_light_blue},
              ]}>
              <MaterialIcons
                name="info-outline"
                size={14}
                color={Colors.full_white}
              />
            </View>
          </View>
        )}
      />
    ),
    warning: (props: ToastProps) => (
      <BaseToast
        {...props}
        style={getBaseToastStyles(Colors.color_yellow)}
        contentContainerStyle={commonContentStyle}
        text1NumberOfLines={2}
        text2NumberOfLines={1}
        text1Style={commonTextStyle}
        text2Style={{
          ...commonTextStyle,
          fontSize: 11,
          color: Colors.color_dark_gray,
          opacity: 0.7,
        }}
        renderLeadingIcon={() => (
          <View style={styles.iconContainer}>
            <View
              style={[
                styles.iconBackground,
                {backgroundColor: Colors.color_yellow},
              ]}>
              <MaterialIcons
                name="warning-amber"
                size={14}
                color={Colors.full_white}
              />
            </View>
          </View>
        )}
      />
    ),
  };

  return (
    // <SafeAreaView edges={['bottom']} style={styles.toastContainer}>
      <Toast config={toastConfig} />
    // </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  toastContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    elevation: 9999,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 8,
    paddingRight: 2,
  },
  iconBackground: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
});

export default CustomToastUI;
