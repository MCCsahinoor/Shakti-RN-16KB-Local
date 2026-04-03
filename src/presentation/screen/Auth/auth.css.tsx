import { Dimensions, StyleSheet, StatusBar } from 'react-native';
import { Colors, Fonts } from '../../theme/theme';

const { height } = Dimensions.get('window');

export const authStyles = StyleSheet.create({
  // Background and Container Styles
  gradientBackground: {
    flex: 1,
    position: 'relative',
  },
  container: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 8 : 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundShapes: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  shape1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: Colors.full_white + '20',
    top: -80,
    right: -80,
  },
  shape4: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: Colors.full_white + '20',
    top: height * 0.08,
    left: -50,
  },

  // Header Section Styles
  headerSection: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: -50,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.full_white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: Colors.primary_shades_bg_8 + '40',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 3,
    borderColor: Colors.primary_tints_bg_8 + '40',
    overflow: 'hidden',
  },
  glowRing: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: Colors.primary_tints_bg_8 + '60',
    top: -10,
    left: -10,
  },
  logo: {
    width: 77,
    height: 77,
    resizeMode: 'cover',
    borderRadius: 38.5,
  },
  appTitle: {
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsBold,
    fontSize: 25,
    lineHeight: 40,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  appSubtitle: {
    color: Colors.full_white + 'E6',
    fontFamily: Fonts.RobotoRegular,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 5,
  },

  // Card Styles
  loginCard: {
    width: '100%',
    maxWidth: 400,
  },
  cardGradient: {
    borderRadius: 18,
    padding: 18,
    shadowColor: Colors.primary_shades_bg_8,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    // elevation: 6,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_8 + '30',
  },
  cardHeader: {
    alignItems: 'center',
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.textColor,
    textAlign: 'center',
    marginBottom: 3,
  },
  cardSubTitle: {
    fontSize: 15,
    fontFamily: Fonts.RobotoMedium,
    color: Colors.primary_shades_bg_5,
    textAlign: 'center',
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 12,
    fontFamily: Fonts.RobotoRegular,
    color: Colors.lightGreyText,
    textAlign: 'center',
    lineHeight: 16,
  },

  // Form Styles
  formContainer: {
    gap: 10,
  },
  inputContainer: {
    marginBottom: 3,
  },
  inputLabel: {
    fontSize: 12,
    fontFamily: Fonts.RobotoBold,
    color: Colors.primary_shades_bg_5,
    marginBottom: 6,
    marginLeft: 6,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_5 + '20',
    paddingHorizontal: 8,
    height: 44,
    shadowColor: Colors.primary_shades_bg_5 + '40',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  inputWrapperFocused: {
    borderColor: Colors.primary_shades_bg_3,
    borderWidth: 1.5,
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 3,
    backgroundColor: Colors.full_white,
    transform: [{ scale: 1.01 }],
  },
  inputIcon: {
    marginRight: 10,
    opacity: 0.7,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: Fonts.RobotoMedium,
    color: Colors.textColor,
    letterSpacing: 0.2,
  },
  passwordToggle: {
    padding: 6,
    borderRadius: 6,
    backgroundColor: 'transparent',
  },

  // Button Styles
  buttonContainer: {
    marginTop: 6,
    marginBottom: 10,
  },
  forgotPasswordContainer: {
    alignItems: 'flex-end',
    marginTop: 3,
    marginBottom: 6,
  },
  forgotPasswordText: {
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.RobotoMedium,
    fontSize: 12,
  },
  deviceRegistrationContainer: {
    alignItems: 'center',
  },
  deviceRegistrationText: {
    color: Colors.lightGreyText,
    fontFamily: Fonts.RobotoRegular,
    fontSize: 11,
    textAlign: 'center',
  },
  deviceRegistrationLink: {
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.RobotoMedium,
  },

  // OTP Styles
  otpHeader: {
    fontSize: 16,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.textColor,
    textAlign: 'center',
    marginBottom: 8,
  },
  otpSubMainHeader: {
    fontSize: 14,
    fontFamily: Fonts.RobotoMedium,
    color: Colors.primary_shades_bg_5,
    textAlign: 'center',
    marginBottom: 4,
  },
  otpSubHeader: {
    fontSize: 12,
    fontFamily: Fonts.RobotoRegular,
    color: Colors.lightGreyText,
    textAlign: 'center',
    marginBottom: 15,
  },
  otpResendText: {
    fontSize: 12,
    fontFamily: Fonts.RobotoRegular,
    color: Colors.lightGreyText,
    textAlign: 'center',
    marginVertical: 10,
    marginBottom: 15,
  },

  // Legacy Styles (kept for backward compatibility)
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    padding: 12,
    width: '95%',
    marginTop: 15,
    shadowColor: 'rgba(0,0,0,0.3)',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 1.5,
    elevation: 2,
    borderColor: 'rgba(0,0,0,0.1)',
    borderWidth: 1,
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
    fontFamily: Fonts.RobotoRegular,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingLeft: 35,
    color: Colors.color_black,
  },
});
