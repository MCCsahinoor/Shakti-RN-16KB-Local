import React, {useEffect, useState, useCallback, useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  Dimensions,
  Platform,
  Keyboard,
  Animated,
  ScrollView,
} from 'react-native';
import {Colors, Fonts} from '../../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {authStyles} from '../auth.css';
import {RegisterUseCase} from '../../../../domain/useCases/auth/RegisterUseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CustomBottomSheet from '../../../components/CustomBottomSheet';
import {maskMobileNumber} from '../../../utils/maskedMobile';
import {RegisterOTPUseCase} from '../../../../domain/useCases/auth/RegisterOTPUseCase';
import {DeviceInformation} from '../../../../infrastructure/repositories/deviceInfo/DeviceInfo';
import {GetStoredDeviceInfoUseCase} from '../../../../domain/useCases/DeviceInfo/GetStoredDeviceInfoUseCase';
import {DeviceInfo} from '../../../../domain/repositories/IDeviceInfoRepository';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomOtpInput from '../../../components/AllInputs/CustomOtpInput';
import CustomSwitchBox from '../../../components/AllInputs/CustomSwitchBox';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import LinearGradient from 'react-native-linear-gradient';
import ShapedParticleSystem from '../../../components/ParticleAnimation/ShapedParticleSystem';
import { SetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/SetUserDetails.UseCase';

const {width, height} = Dimensions.get('window');

interface RegistrationProps {
  navigation: any;
}

const UserRegistration: React.FC<RegistrationProps> = ({navigation}) => {
  // Animation values
  const slideAnim = useRef(new Animated.Value(50)).current;
  const logoSlideDownAnim = useRef(new Animated.Value(-300)).current;
  const logoOpacityAnim = useRef(new Animated.Value(0)).current;
  const logoScaleAnim = useRef(new Animated.Value(0.8)).current;
  const logoGlowAnim = useRef(new Animated.Value(0)).current;
  const titleSlideDownAnim = useRef(new Animated.Value(-100)).current;
  const titleOpacityAnim = useRef(new Animated.Value(0)).current;
  const subtitleSlideDownAnim = useRef(new Animated.Value(-80)).current;
  const subtitleOpacityAnim = useRef(new Animated.Value(0)).current;
  const cardSlideAnim = useRef(new Animated.Value(100)).current;
  const inputFocusAnim = useRef(new Animated.Value(0)).current;
  const buttonScaleAnim = useRef(new Animated.Value(1)).current;

  const authRepository = new AuthRepository();
  const registerUseCase = new RegisterUseCase(authRepository);
  const registerOTPUseCase = new RegisterOTPUseCase(authRepository);
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [dealerName, setDealerName] = useState('');
  const [otp, setOtp] = useState('');
  const deviceInfoRepository = new DeviceInformation();
  const getStoredDeviceInfoUseCase = new GetStoredDeviceInfoUseCase(
    deviceInfoRepository,
  );
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo | null>(null);
  const [dealerDetails, setDealerDetails] = useState<any>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [focusedInput, setFocusedInput] = useState<string>('');
  const setUserDetailsUseCase = new SetUserDetailsUseCase(authRepository);

  // Initialize animations
  useEffect(() => {
    animateEntrance();
  }, []);

  // Entrance animation
  const animateEntrance = () => {
    Animated.parallel([
      // Main container slides up smoothly
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      // Logo animation sequence - starts immediately for better impact
      Animated.parallel([
        Animated.timing(logoSlideDownAnim, {
          toValue: 0,
          duration: 900,
          delay: 200,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacityAnim, {
          toValue: 1,
          duration: 700,
          delay: 250,
          useNativeDriver: true,
        }),
        Animated.spring(logoScaleAnim, {
          toValue: 1,
          tension: 80,
          friction: 6,
          delay: 400,
          useNativeDriver: true,
        }),
        Animated.timing(logoGlowAnim, {
          toValue: 1,
          duration: 800,
          delay: 600,
          useNativeDriver: false,
        }),
      ]),
      // Title appears shortly after logo starts moving
      Animated.parallel([
        Animated.timing(titleSlideDownAnim, {
          toValue: 0,
          duration: 650,
          delay: 700,
          useNativeDriver: true,
        }),
        Animated.timing(titleOpacityAnim, {
          toValue: 1,
          duration: 500,
          delay: 750,
          useNativeDriver: true,
        }),
      ]),
      // Subtitle follows title smoothly
      Animated.parallel([
        Animated.timing(subtitleSlideDownAnim, {
          toValue: 0,
          duration: 500,
          delay: 950,
          useNativeDriver: true,
        }),
        Animated.timing(subtitleOpacityAnim, {
          toValue: 1,
          duration: 400,
          delay: 1000,
          useNativeDriver: true,
        }),
      ]),
      // Registration card slides up with perfect timing
      Animated.timing(cardSlideAnim, {
        toValue: 0,
        duration: 800,
        delay: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Input focus animation
  const animateInputFocus = (focused: boolean) => {
    Animated.spring(inputFocusAnim, {
      toValue: focused ? 1 : 0,
      tension: 100,
      friction: 8,
      useNativeDriver: false,
    }).start();
  };

  // Button press animation
  const animateButtonPress = () => {
    Animated.sequence([
      Animated.timing(buttonScaleAnim, {
        toValue: 0.96,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.spring(buttonScaleAnim, {
        toValue: 1,
        tension: 150,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  };

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      e => {
        setKeyboardHeight(e.endCoordinates.height);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardHeight(0);
      },
    );

    return () => {
      keyboardDidShowListener?.remove();
      keyboardDidHideListener?.remove();
    };
  }, []);

  useEffect(() => {
    const initializeDeviceInfo = async () => {
      try {
        const updatedInfo = await getStoredDeviceInfoUseCase.execute();
        setDeviceInfo(updatedInfo);
      } catch (error) {
        console.log('Device info operation failed:', error);
      }
    };

    initializeDeviceInfo();
  }, []);

  // State management for form
  const [isDealer, setIsDealer] = useState('dealer');
  const [formData, setFormData] = useState({
    dealerCode: '',
    mobileNumber: '',
  });

  // Handle form submission
  const handleSubmit = async () => {
    const phoneNo = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;

    if (
      isDealer === 'dealer' &&
      (!formData.dealerCode || formData.dealerCode.trim() === '')
    ) {
      CommonToastModel('error', 'Dealer Code is mandatory!', 5000);
      return;
    }

    const mobileNo = formData.mobileNumber;
    if (!mobileNo || mobileNo.length !== 10) {
      CommonToastModel('error', 'Mobile No. should be 10 digits!', 5000);
      return;
    }

    if (!mobileNo.match(phoneNo)) {
      CommonToastModel('error', 'Mobile No. should be numeric only!', 5000);
      return;
    }

    animateButtonPress();
    Keyboard.dismiss();

    try {
      setIsLoading(true);
      const userDetails = await registerUseCase.execute({
        DealerCode: (isDealer === "dealer" ? formData.dealerCode : formData.mobileNumber),
        MobileNo: formData.mobileNumber,
      });
      if (userDetails && userDetails.validYN === 'Y') {
        CommonToastModel('success', userDetails.msg, 5000);
        setDealerName(userDetails.DealerName);
        setIsVisible(true);
        setDealerDetails(userDetails);
      } else {
        CommonToastModel('error', userDetails.msg, 5000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwitchPress = (value: string) => {
    setIsDealer(value);
    if (value) {
      setFormData(prev => ({...prev, dealerCode: '', mobileNumber: ''}));
    }
  };

  const handleOtpSubmit = async () => {
    if (otp === '' || otp.length !== 6) {
      CommonToastModel('error', 'Please enter a valid OTP', 5000);
      return;
    }

    try {
      setIsLoading(true);
      const regData = {
        UserId: dealerDetails.DealerMobileNo || '',
        DealerCode: (isDealer === "dealer" ? formData.dealerCode : formData.mobileNumber) || '',
        DealerName: dealerDetails.DealerName || '',
        DealerMobileNo: dealerDetails.DealerMobileNo || '',
        Model: deviceInfo?.model || '',
        Cordova: '',
        Platform: Platform.OS,
        Version: deviceInfo?.androidVersion || '',
        Name: deviceInfo?.model || '',
        OTP: otp,
        DealerType: dealerDetails.DealerType || '',
        UUID: deviceInfo?.uuid || '',
      };
      const userOTPValidate = await registerOTPUseCase.execute(regData);
      if (userOTPValidate.ValidUserYN === 'Y') {
        CommonToastModel('success', userOTPValidate.msg, 5000);
        setOtp('');
        setIsVisible(false);
        const data: any = {
          userId: isDealer === "dealer" ? formData.dealerCode : dealerDetails.DealerMobileNo,
          dealerCode: formData.dealerCode,
          dealerName: dealerDetails.DealerName,
        };
        const setUserDetails = setUserDetailsUseCase.execute(data);
        if (setUserDetails) {
          navigation.replace(COMMON_APP_ROUTE_NAME.UserLogin, { userData: data });
        }
      } else {
        CommonToastModel('error', userOTPValidate.msg, 5000);
        setOtp('');
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
      setOtp('');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={[
        Colors.primary_tints_bg_3,
        Colors.primary_shades_bg_3,
        Colors.primary_shades_bg_5,
      ]}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 1}}
      style={authStyles.gradientBackground}>
      {/* <ShapedParticleSystem
        particleCount={18}
        colors={[
          Colors.full_white + '70',
          Colors.full_white + '60',
          Colors.full_white + '50',
          Colors.full_white + '40',
          Colors.full_white + '30',
        ]}
        speed={0.4}
      /> */}
      <KeyboardAwareScrollView
        enableOnAndroid
        extraScrollHeight={0}
        resetScrollToCoords={{x: 0, y: 0}}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{flexGrow: 1}}
        showsVerticalScrollIndicator={false}>
        <Animated.View
          style={[
            authStyles.container,
            {
              transform: [{translateY: slideAnim}],
            },
          ]}>
          {/* Background Bubbles */}
          <View style={authStyles.backgroundShapes}>
            <View style={authStyles.shape1} />
            <View style={authStyles.shape4} />
          </View>

          {/* Header Section */}
          <Animated.View style={authStyles.headerSection}>
            <View style={authStyles.logoContainer}>
              <Animated.View
                style={[
                  authStyles.logoWrapper,
                  {
                    transform: [
                      {translateY: logoSlideDownAnim},
                      {scale: logoScaleAnim},
                    ],
                    opacity: logoOpacityAnim,
                    shadowOpacity: logoGlowAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.25, 0.8],
                    }),
                    shadowRadius: logoGlowAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [20, 40],
                    }),
                    elevation: logoGlowAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [12, 25],
                    }),
                  },
                ]}>
                <Image
                  source={require('../../../assets/images/logo.png')}
                  style={authStyles.logo}
                />
                {/* Attractive glow ring */}
                <Animated.View
                  style={[
                    authStyles.glowRing,
                    {
                      opacity: logoGlowAnim.interpolate({
                        inputRange: [0, 0.5, 1],
                        outputRange: [0, 0.6, 0.3],
                      }),
                      transform: [
                        {
                          scale: logoGlowAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0.8, 1.2],
                          }),
                        },
                      ],
                    },
                  ]}
                />
              </Animated.View>
              <Animated.Text
                style={[
                  authStyles.appTitle,
                  {
                    transform: [{translateY: titleSlideDownAnim}],
                    opacity: titleOpacityAnim,
                  },
                ]}>
                Berger Shakti
              </Animated.Text>
              <Animated.Text
                style={[
                  authStyles.appSubtitle,
                  {
                    transform: [{translateY: subtitleSlideDownAnim}],
                    opacity: subtitleOpacityAnim,
                  },
                ]}>
                Paint Your Imagination
              </Animated.Text>
            </View>
          </Animated.View>

          {/* Registration Card */}
          <Animated.View
            style={[
              authStyles.loginCard,
              {
                transform: [{translateY: cardSlideAnim}],
              },
            ]}>
            <LinearGradient
              colors={[
                Colors.full_white,
                Colors.buttonGradientBTMClr,
                Colors.full_white,
              ]}
              locations={[0, 0.5, 1]}
              style={{borderRadius: 18}}>
              <View style={authStyles.cardGradient}>
                <View style={authStyles.cardHeader}>
                  <Text style={authStyles.cardTitle}>Registration</Text>
                  <Text style={authStyles.cardDescription}>
                    Register yourself with your dealer code and registered
                    mobile number
                  </Text>
                </View>

                <View style={{marginTop: 20, marginBottom: 8}}>
                  <CustomSwitchBox
                    defaultTrue={false}
                    onPress={handleSwitchPress}
                    boxheight={44}
                    fontSize={14}
                    disabled={false}
                    options={[
                      {title: 'Dealer', value: 'dealer'},
                      {title: 'Alternate User', value: 'alternate_user'},
                    ]}
                    selectedValue={isDealer}
                  />
                </View>

                <View style={authStyles.formContainer}>
                  {isDealer === 'dealer' && (
                    <React.Fragment>
                      {/* Dealer Code Input */}
                      <View style={[authStyles.inputContainer, {marginTop: 8}]}>
                        <Text style={authStyles.inputLabel}>Dealer Code</Text>
                        <Animated.View
                          style={[
                            authStyles.inputWrapper,
                            focusedInput === 'dealerCode' &&
                              authStyles.inputWrapperFocused,
                            {
                              shadowOpacity: inputFocusAnim,
                            },
                          ]}>
                          <Ionicons
                            style={[
                              authStyles.inputIcon,
                              focusedInput === 'dealerCode' && {opacity: 1},
                            ]}
                            name="person-outline"
                            size={22}
                            color={
                              focusedInput === 'dealerCode'
                                ? Colors.primary_shades_bg_3
                                : Colors.color_gray
                            }
                          />
                          <TextInput
                            style={authStyles.textInput}
                            placeholder="Enter Dealer Code"
                            value={formData.dealerCode}
                            placeholderTextColor={Colors.color_gray}
                            onChangeText={text =>
                              setFormData({...formData, dealerCode: text})
                            }
                            onFocus={() => {
                              setFocusedInput('dealerCode');
                              animateInputFocus(true);
                            }}
                            onBlur={() => {
                              setFocusedInput('');
                              animateInputFocus(false);
                            }}
                          />
                        </Animated.View>
                      </View>

                      {/* Mobile Number Input */}
                      <View style={authStyles.inputContainer}>
                        <Text style={authStyles.inputLabel}>Mobile Number</Text>
                        <Animated.View
                          style={[
                            authStyles.inputWrapper,
                            focusedInput === 'mobileNumber' &&
                              authStyles.inputWrapperFocused,
                            {
                              shadowOpacity: inputFocusAnim,
                            },
                          ]}>
                          <Ionicons
                            style={[
                              authStyles.inputIcon,
                              focusedInput === 'mobileNumber' && {opacity: 1},
                            ]}
                            name="call-outline"
                            size={22}
                            color={
                              focusedInput === 'mobileNumber'
                                ? Colors.primary_shades_bg_3
                                : Colors.color_gray
                            }
                          />
                          <TextInput
                            style={authStyles.textInput}
                            placeholder="Enter Mobile Number"
                            keyboardType="numeric"
                            maxLength={10}
                            placeholderTextColor={Colors.color_gray}
                            value={formData.mobileNumber}
                            onChangeText={text =>
                              setFormData({...formData, mobileNumber: text})
                            }
                            onFocus={() => {
                              setFocusedInput('mobileNumber');
                              animateInputFocus(true);
                            }}
                            onBlur={() => {
                              setFocusedInput('');
                              animateInputFocus(false);
                            }}
                          />
                        </Animated.View>
                      </View>
                    </React.Fragment>
                  )}

                  {isDealer === 'alternate_user' && (
                    <View style={[authStyles.inputContainer, {marginTop: 8}]}>
                      <Text style={authStyles.inputLabel}>Mobile Number</Text>
                      <Animated.View
                        style={[
                          authStyles.inputWrapper,
                          focusedInput === 'mobileNumber' &&
                            authStyles.inputWrapperFocused,
                          {
                            shadowOpacity: inputFocusAnim,
                          },
                        ]}>
                        <Ionicons
                          style={[
                            authStyles.inputIcon,
                            focusedInput === 'mobileNumber' && {opacity: 1},
                          ]}
                          name="call-outline"
                          size={22}
                          color={
                            focusedInput === 'mobileNumber'
                              ? Colors.primary_shades_bg_3
                              : Colors.color_gray
                          }
                        />
                        <TextInput
                          style={authStyles.textInput}
                          placeholder="Enter Mobile Number"
                          keyboardType="numeric"
                          maxLength={10}
                          placeholderTextColor={Colors.color_gray}
                          value={formData.mobileNumber}
                          onChangeText={text =>
                            setFormData({...formData, mobileNumber: text})
                          }
                          onFocus={() => {
                            setFocusedInput('mobileNumber');
                            animateInputFocus(true);
                          }}
                          onBlur={() => {
                            setFocusedInput('');
                            animateInputFocus(false);
                          }}
                        />
                      </Animated.View>
                    </View>
                  )}

                  {/* Register Button */}
                  <Animated.View
                    style={[
                      authStyles.buttonContainer,
                      {
                        transform: [{scale: buttonScaleAnim}],
                      },
                    ]}>
                    <CustomButton
                      title={'Register'}
                      onPress={handleSubmit}
                      type={'Flat'}
                      paddingVertical={12}
                      paddingHorizontal={16}
                      fontSize={16}
                      isAPICall={isLoading}
                      disabled={isLoading}
                      bgColor={Colors.primary_shades_bg_5}
                      fontFamily={Fonts.RobotoBold}
                      radius={12}
                      useGradient={true}
                      gradientColors={[
                        Colors.primary_shades_bg_2,
                        Colors.primary_shades_bg_5,
                      ]}
                      iconName="send-o"
                      iconFamily="FontAwesome"
                      iconPosition="left"
                    />
                  </Animated.View>
                </View>
              </View>
            </LinearGradient>
            <Text style={{ fontSize: 12, color: Colors.full_white + '70', textAlign: 'center', marginTop: 10 }}>Version: {deviceInfo?.version}</Text> 
          </Animated.View>
        </Animated.View>
      </KeyboardAwareScrollView>

      {/* OTP Bottom Sheet */}
      {isVisible && (
        <CustomBottomSheet
          isVisible={isVisible}
          onClose={() => setIsVisible(false)}
          sheetTitle={''}
          hideCloseButton={true}>
          <ScrollView
            keyboardShouldPersistTaps="never"
            contentContainerStyle={{flexGrow: 1}}
            showsVerticalScrollIndicator={false}
            style={{flex: 1}}>
            <View
              style={{
                flex: 1,
                paddingHorizontal: 10,
                paddingVertical: 10,
                justifyContent: 'space-between',
              }}>
              <View>
                <Text style={authStyles.otpHeader}>Validate Your OTP</Text>
                <Text style={authStyles.otpSubMainHeader}>{dealerName}</Text>
                <Text style={authStyles.otpSubHeader}>
                  OTP has been sent to your mobile number{' '}
                  {maskMobileNumber(formData.mobileNumber)}
                </Text>
                <View style={{marginVertical: 20}}>
                  <CustomOtpInput
                    length={6}
                    onComplete={otp => setOtp(otp)}
                    disabled={false}
                  />
                </View>
                <Text style={authStyles.otpResendText}>
                  I didn't receive any code.{' '}
                  <Text
                    style={{color: Colors.primary_shades_bg_5}}
                    onPress={handleSubmit}>
                    Resend
                  </Text>
                </Text>
              </View>

              <View>
                <CustomButton
                  title={'Verify OTP'}
                  onPress={handleOtpSubmit}
                  type={'Flat'}
                  paddingVertical={10}
                  paddingHorizontal={8}
                  fontSize={13}
                  isAPICall={isLoading}
                  disabled={false}
                  bgColor={Colors.primary_shades_bg_5}
                  fontFamily={Fonts.RobotoBold}
                  radius={8}
                  useGradient={true}
                  gradientColors={[
                    Colors.primary_shades_bg_2,
                    Colors.primary_shades_bg_5,
                  ]}
                  iconName="send-o"
                  iconFamily="FontAwesome"
                  iconPosition="left"
                />
              </View>
            </View>
          </ScrollView>
        </CustomBottomSheet>
      )}
    </LinearGradient>
  );
};

export default UserRegistration;
