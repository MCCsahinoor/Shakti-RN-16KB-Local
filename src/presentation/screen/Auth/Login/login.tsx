import React, {useEffect, useState, useCallback, useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
  Animated,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import {Colors, Fonts} from '../../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {authStyles} from '../auth.css';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {ValidateUserLoginUseCase} from '../../../../domain/useCases/auth/ValidateUserLoginUseCase';
import {DeviceInformation} from '../../../../infrastructure/repositories/deviceInfo/DeviceInfo';
import { GetStoredDeviceInfoUseCase } from '../../../../domain/useCases/DeviceInfo/GetStoredDeviceInfoUseCase';
import {StoreUserTokenUseCase} from '../../../../domain/useCases/auth/userTokenStore/StoreUserToken.useCase';
import {SetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/SetUserDetails.UseCase';
import {I_User_Details_Store} from '../../../../domain/repositories/IAuthRepository';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../store';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import {UserApplicableMenu} from '../../../../infrastructure/repositories/UserApplicableMenu/UserApplicableMenu';
import {UserApplicableMenuUseCase} from '../../../../domain/useCases/UserApplicableMenu/UserApplicableMenuUseCase';
import {MenuStoreDataUseCase} from '../../../../domain/useCases/UserApplicableMenu/menuStoreData.useCase';
import {DeleteDeviceRegistrationUseCase} from '../../../../domain/useCases/auth/DeleteDeviceRegistration.useCase';
import {ResetPasswordUseCase} from '../../../../domain/useCases/auth/ResetPassword.useCase';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import {SafeAreaView} from 'react-native-safe-area-context';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import LinearGradient from 'react-native-linear-gradient';
import ShapedParticleSystem from '../../../components/ParticleAnimation/ShapedParticleSystem';
import { DeviceInfo } from '../../../../domain/repositories/IdeviceInfoRepository';

const {width, height} = Dimensions.get('window');

const userApplicableMenu = new UserApplicableMenu();
const userApplicableMenuUseCase = new UserApplicableMenuUseCase(
  userApplicableMenu,
);
const menuStoreDataUseCase = new MenuStoreDataUseCase(userApplicableMenu);

interface LoginProps {
  route?: {
    params: {
      userData: {
        userId: string;
        dealerCode: string;
        dealerName: string;
      };
    };
  };
  navigation: any;
}

const UserLogin: React.FC<LoginProps> = ({route, navigation}) => {
  const dispatch = useDispatch<AppDispatch>();
  const userData = route?.params?.userData || {
    userId: '',
    dealerCode: '',
    dealerName: '',
  };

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
  const [isDeleteDeviceRegistrationLoading, setIsDeleteDeviceRegistrationLoading] = useState(false);

  const [formData, setFormData] = useState({
    dealerCode: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo | null>(null);
  const [focusedInput, setFocusedInput] = useState<string>('');

  const authRepository = new AuthRepository();
  const validateUserLoginUseCase = new ValidateUserLoginUseCase(authRepository);
  const deviceInfoRepository = new DeviceInformation();
  const getStoredDeviceInfoUseCase = new GetStoredDeviceInfoUseCase(
    deviceInfoRepository,
  );
  const storeUserTokenUseCase = new StoreUserTokenUseCase(authRepository);
  const setUserDetailsUseCase = new SetUserDetailsUseCase(authRepository);
  const deleteRegistration = new DeleteDeviceRegistrationUseCase(
    authRepository,
  );
  const {userDetails, fetchUserDetails} = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const resetPassword = new ResetPasswordUseCase(authRepository);

  // Initialize animations
  useEffect(() => {
    animateEntrance();
  }, []);

  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails]);

  // Get device info
  useEffect(() => {
    const initializeDeviceInfo = async () => {
      const updatedInfo = await getStoredDeviceInfoUseCase.execute();
      setDeviceInfo(updatedInfo);
    };
    initializeDeviceInfo();
  }, []);

  // useEffect(() => {
  //   const userToken = getUserTokenUseCase.execute();
  //   if (userToken) {
  //   };
  // }, []);

  // Set initial form data
  useEffect(() => {
    if (userData.userId) {
      setFormData(prev => ({
        ...prev,
        dealerCode: userData.dealerCode || userData.userId,
        UserId: userData.userId.toString(),
      }));
    }
  }, [userData]);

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
      // Login card slides up with perfect timing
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

  const handleForgotPassword = useCallback(() => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Reset Password',
        subHeaderText: 'Do you want to reset your password?',
        confirmActionButtonText: 'Yes, Reset!',
        skipButtonText: 'Cancel',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          dispatch(hideAlert());
          resetUserPassword();
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  }, [dispatch]);

  const handleDeleteDeviceRegistration = useCallback(() => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Device Registration',
        subHeaderText: 'Do you want to delete device registration?',
        confirmActionButtonText: 'Yes, Delete!',
        skipButtonText: 'Cancel',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          dispatch(hideAlert());
          deleteDeviceRegistration();
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  }, [dispatch]);

  const validateUserLogin = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = {
        // UserId: userData.dealerCode || formData.dealerCode,
        UserId: formData.dealerCode,
        Password: formData.password,
        VersionCode: deviceInfo?.buildNumber || '',
      };
      const userOTPValidate = await validateUserLoginUseCase.execute(data);
      console.log(userOTPValidate);
      if (userOTPValidate.ValidUserYN === 'Y' && userOTPValidate.authToken) {
        // CommonToastModel('success', userOTPValidate.msg, 5000);
        const userDetails: I_User_Details_Store = {
          default_dlr_code: userOTPValidate.default_dlr_code || '',
          default_dlr_group: userOTPValidate.default_dlr_group || '',
          default_dlr_name: userOTPValidate.default_dlr_name || '',
          userGroupCode: userOTPValidate.userGroupCode || '',
          userFullName: userOTPValidate.fullName || '',
          userDesignation: userOTPValidate.userDesignation || '',
          userMobileNo: userOTPValidate.userMobileNo || '',
          userId: userOTPValidate.usp_user_id || '',
          cust_sub_type: userOTPValidate.cust_sub_type || '',
          userDepot: userOTPValidate.userDepot || '',
          userMailId: userOTPValidate.userMailId || '',
          eSambandhApplicable: userOTPValidate.esam2VisibleYN || '',
          dealerCode: formData.dealerCode || '',
          distributorYN: userOTPValidate.distributorYN || '',
          gift_address_updated_yn:
            userOTPValidate.gift_address_updated_yn || 'Y',
        };
        const storeUserToken = storeUserTokenUseCase.execute(
          userOTPValidate.authToken,
        );
        const setUserDetails = setUserDetailsUseCase.execute(userDetails);
        if (storeUserToken && setUserDetails) {
          if (userOTPValidate.msgCountPromo > 0) {
            navigation.replace('AuthStack', {
              screen: COMMON_APP_ROUTE_NAME.Advertisement,
            });
          } else {
            if (userOTPValidate.gift_address_updated_yn === 'Y') {
              setIsLoading(true);
              getUserApplicableMenu(userDetails);
            } else {
              navigation.replace('MainStack', {
                screen: COMMON_APP_ROUTE_NAME.GiftDeliveryAddress,
              });
            }
          }
        } else {
          CommonToastModel(
            'error',
            'Something went wrong.. Failed to store user details',
            5000,
          );
        }
      } else {
        CommonToastModel('error', userOTPValidate.msg, 5000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  }, [formData, deviceInfo, userData, navigation]);

  const handleSubmit = useCallback(() => {
    if (!formData.dealerCode) {
      CommonToastModel('error', 'Dealer Code is mandatory!', 5000);
      return;
    }
    if (!formData.password) {
      CommonToastModel('error', 'Password is mandatory!', 5000);
      return;
    }
    animateButtonPress();
    validateUserLogin();
  }, [formData, validateUserLogin]);

  // Get User Applicable Menu
  const getUserApplicableMenu = async (userDetails: any) => {
    if (!userDetails) {
      return;
    }
    setIsLoading(true);
    try {
      const userApplicableMenu = await userApplicableMenuUseCase.execute({
        UserId: userDetails.userId,
      });
      console.log(userDetails);
      if (
        userApplicableMenu &&
        userApplicableMenu.userMenu &&
        userApplicableMenu.userMenu.length > 0
      ) {
        const userMenu = menuStoreDataUseCase.execute(userApplicableMenu);
        if (userMenu) {
          navigation.replace('DrawerStack', {
            screen: COMMON_APP_ROUTE_NAME.HomeScreen,
          });
        }
      } else if (userDetails && userDetails.userGroupCode === 'SUB_DLR') {
        navigation.replace('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.CashWSDashboard,
        });
      } else {
        CommonToastModel('error', 'Something went wrong !!', 5000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  // Delete Device Registration
  const deleteDeviceRegistration = async () => {
    try {
      setIsDeleteDeviceRegistrationLoading(true);
      const res = await deleteRegistration.execute();
      console.log(res);
      if (res.ValidUserYN === 'Y' && res.NoOfRecord > 0) {
        CommonToastModel('success', res.Msg, 5000);
        navigation.replace('AuthStack', {
          screen: COMMON_APP_ROUTE_NAME.SplashScreen,
        });
      } else {
        CommonToastModel('error', res.Msg, 5000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsDeleteDeviceRegistrationLoading(false);
    }
  };

  // Reset User Password
  const resetUserPassword = async () => {
    try {
      console.log(formData.dealerCode);
      console.log(userDetailsData?.userId);
      const res = await resetPassword.execute({
        UserId: formData.dealerCode,
      });
      console.log(res);
      if (res.ValidUserYN === 'Y' && res.NoOfRecord > 0) {
        CommonToastModel('success', res.Msg, 5000);
        navigation.replace('AuthStack', {
          screen: COMMON_APP_ROUTE_NAME.SplashScreen,
        });
      } else {
        CommonToastModel('error', res.Msg, 5000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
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

          {/* Login Card */}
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
                  <Text style={authStyles.cardTitle}>
                    {userData.dealerName ? 'Welcome Back' : 'LOGIN'}
                  </Text>
                  {userData.dealerName && (
                    <Text style={authStyles.cardSubTitle}>
                      {userData.dealerName}
                    </Text>
                  )}
                  <Text style={authStyles.cardDescription}>
                    Enter your Dealer code and password to login.
                  </Text>
                </View>

                <View style={authStyles.formContainer}>
                  {/* Dealer Code Input */}
                  <View style={authStyles.inputContainer}>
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
                        style={[
                          authStyles.textInput,
                          {opacity: formData.dealerCode ? 0.7 : 1},
                        ]}
                        placeholder="Enter Dealer Code"
                        value={formData.dealerCode}
                        placeholderTextColor={Colors.color_gray}
                        onChangeText={text =>
                          setFormData(prev => ({...prev, dealerCode: text}))
                        }
                        onFocus={() => {
                          setFocusedInput('dealerCode');
                          animateInputFocus(true);
                        }}
                        onBlur={() => {
                          setFocusedInput('');
                          animateInputFocus(false);
                        }}
                        // editable={!formData.dealerCode}
                        editable={true}
                      />
                    </Animated.View>
                  </View>

                  {/* Password Input */}
                  <View style={authStyles.inputContainer}>
                    <Text style={authStyles.inputLabel}>Password</Text>
                    <Animated.View
                      style={[
                        authStyles.inputWrapper,
                        focusedInput === 'password' &&
                          authStyles.inputWrapperFocused,
                        {
                          shadowOpacity: inputFocusAnim,
                        },
                      ]}>
                      <Ionicons
                        style={[
                          authStyles.inputIcon,
                          focusedInput === 'password' && {opacity: 1},
                        ]}
                        name="lock-closed-outline"
                        size={22}
                        color={
                          focusedInput === 'password'
                            ? Colors.primary_shades_bg_3
                            : Colors.color_gray
                        }
                      />
                      <TextInput
                        style={authStyles.textInput}
                        secureTextEntry={!showPassword}
                        placeholder="Enter Password"
                        value={formData.password}
                        placeholderTextColor={Colors.color_gray}
                        onChangeText={text =>
                          setFormData(prev => ({...prev, password: text}))
                        }
                        onFocus={() => {
                          setFocusedInput('password');
                          animateInputFocus(true);
                        }}
                        onBlur={() => {
                          setFocusedInput('');
                          animateInputFocus(false);
                        }}
                      />
                      <TouchableOpacity
                        style={authStyles.passwordToggle}
                        onPress={() => setShowPassword(prev => !prev)}>
                        <Ionicons
                          name={showPassword ? 'eye-off' : 'eye'}
                          size={20}
                          color={Colors.color_gray}
                        />
                      </TouchableOpacity>
                    </Animated.View>
                  </View>

                  {/* Forgot Password */}
                  <View style={authStyles.forgotPasswordContainer}>
                    <TouchableOpacity onPress={handleForgotPassword}>
                      <Text style={authStyles.forgotPasswordText}>
                        Forgot Password ?
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {/* Login Button */}
                  <Animated.View
                    style={[
                      authStyles.buttonContainer,
                      {
                        transform: [{scale: buttonScaleAnim}],
                      },
                    ]}>
                    <CustomButton
                      title={'LOG IN'}
                      onPress={handleSubmit}
                      type={'Flat'}
                      paddingVertical={10}
                      paddingHorizontal={8}
                      fontSize={13}
                      isAPICall={isLoading}
                      disabled={isLoading}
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
                  </Animated.View>

                  {/* Device Registration */}
                  <View style={authStyles.deviceRegistrationContainer}>
                    <TouchableOpacity onPress={handleDeleteDeviceRegistration}>
                      {isDeleteDeviceRegistrationLoading && (
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                          <ActivityIndicator size="small" color={Colors.primary_shades_bg_5} />
                          <Text style={{ ...authStyles.deviceRegistrationText, fontFamily: Fonts.RobotoMedium }}>Deleting device registration. Please wait...</Text>
                        </View>
                      )}
                      {!isDeleteDeviceRegistrationLoading && (
                        <>
                          <Text style={authStyles.deviceRegistrationText}>
                            It's not you?{' '}
                            <Text style={authStyles.deviceRegistrationLink}>
                              Change device registration
                            </Text>
                          </Text>
                        </>
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </LinearGradient>
          </Animated.View>
          <Text style={{ fontSize: 12, color: Colors.full_white + '70', textAlign: 'center', marginTop: 10 }}>Version: {deviceInfo?.version}</Text> 
        </Animated.View>
      </KeyboardAwareScrollView>
    </LinearGradient>
  );
};

export default UserLogin;
