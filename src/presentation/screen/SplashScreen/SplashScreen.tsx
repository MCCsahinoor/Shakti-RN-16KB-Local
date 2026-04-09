import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Image, BackHandler, Text } from 'react-native';
import { COMMON_APP_ROUTE_NAME } from '../../routes/CommonAppRoutes';
import { Fonts } from '../../theme/theme';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { StoreDeviceInfoUseCase } from '../../../domain/useCases/DeviceInfo/StoreDeviceInfo.useCase';
import { DeviceInformation } from '../../../infrastructure/repositories/deviceInfo/DeviceInfo';
import { GetStoredDeviceInfoUseCase } from '../../../domain/useCases/DeviceInfo/GetStoredDeviceInfoUseCase';
import { DeviceInfo } from '../../../domain/repositories/IdeviceInfoRepository';
import Video, { VideoRef } from 'react-native-video';
import CustomBlurView from '../../components/CustomBlur';
import { AuthRepository } from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { DeviceInfoUseCase } from '../../../domain/useCases/auth/DeviceInfoUseCase';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import { GetUserDetailsUseCase } from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { GetUserTokenUseCase } from '../../../domain/useCases/auth/userTokenStore/GetUserToken.useCase';
import { CheckSessionUseCase } from '../../../domain/useCases/auth/CheckSession.UseCase';
import { UserApplicableMenu } from '../../../infrastructure/repositories/UserApplicableMenu/UserApplicableMenu';
import { UserApplicableMenuUseCase } from '../../../domain/useCases/UserApplicableMenu/UserApplicableMenuUseCase';
import { MenuStoreDataUseCase } from '../../../domain/useCases/UserApplicableMenu/menuStoreData.useCase';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../store';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../store/reducers/alertSlice';
import InAppUpdate from '../../components/InappUpdate';
import { VersionCheckUseCase } from '../../../domain/useCases/auth/VersionCheck.useCase';
import { I_AppVersionUpdateResponse } from '../../../domain/repositories/IAuthRepository';
import { useUserDetails } from '../../hooks/userDetailsHooks';
import { Platform } from 'react-native';
import { IosVersionCheckUseCase } from '../../../domain/useCases/auth/IosVersionCheckUseCase';
import { clearReactQueryCache } from '../../TanstackQueryPersist';
import { useQueryClient } from '@tanstack/react-query'; 
import { SetUserDetailsUseCase } from '../../../domain/useCases/auth/userDetailsStore/SetUserDetails.UseCase';


const SplashScreen: React.FC = ({ navigation }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const deviceInfoRepository = new DeviceInformation(); // Device info repository
  const storeDeviceInfoUseCase = new StoreDeviceInfoUseCase(deviceInfoRepository); // Store device info
  const getStoredDeviceInfoUseCase = new GetStoredDeviceInfoUseCase(deviceInfoRepository); // Get stored device info
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo | null>(null);
  const videoRef = useRef<VideoRef>(null);
  const background = require('../../assets/video/background.mp4');
  const authRepository = new AuthRepository();
  const deviceInfoUseCase = new DeviceInfoUseCase(authRepository); // Device info use case
  const getUserTokenUseCase = new GetUserTokenUseCase(authRepository); // Get user token
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository); // Get user details
  const [exitAppModal, setExitAppModal] = useState(false);
  const [userToken, setUserToken] = useState<string>('');
  const checkSessionUseCase = new CheckSessionUseCase(authRepository); // Check session
  const userApplicableMenu = new UserApplicableMenu();
  const userApplicableMenuUseCase = new UserApplicableMenuUseCase(userApplicableMenu);
  const menuStoreDataUseCase = new MenuStoreDataUseCase(userApplicableMenu);
  const [statusUpdate, setStatusUpdate] = useState('Please wait...');
  const versionCheckUseCase = new VersionCheckUseCase(authRepository); // Version check
  const iosVersionCheckUseCase = new IosVersionCheckUseCase(authRepository);
  const [isUpdateAvailable, setIsUpdateAvailable] = useState(false);
  const { userDetails, fetchUserDetails } = useUserDetails();
  const queryClient = useQueryClient(); 
  const setUserDetailsUseCase = new SetUserDetailsUseCase(authRepository);

  useEffect(() => {
    fetchUserDetails();  
    initializeDeviceInfo();
  }, []);

  const initializeDeviceInfo = async () => {
    try {
      setStatusUpdate('Checking device info...');
      await storeDeviceInfoUseCase.execute();
      const deviceInfo = await getStoredDeviceInfoUseCase.execute();
      setDeviceInfo(deviceInfo);
    } catch (error) {
      console.log('Device info operation failed:', error);
    }
  };

  useEffect(() => {
    const userToken = getUserTokenUseCase.execute();
    if (userToken) setUserToken(userToken);
  }, []);

  useEffect(() => {
    if (deviceInfo) {
      if (Platform.OS === 'android') {
      AndroidVersionCheck(deviceInfo);
      } else {
        IosVersionCheck(deviceInfo)
      }
    }
  }, [deviceInfo]);

  const IosVersionCheck = async (deviceInfo: any) => {
    try {
      setStatusUpdate('Checking version...');
      const version: any = await iosVersionCheckUseCase.execute({ Version: deviceInfo.buildNumber, Platform: Platform.OS });
      if (version.NoOfRecord > 0) {
        setIsUpdateAvailable(true);
      } else {
        getDeviceInfoCheck();
      }
    } catch (error: any) {
      setStatusUpdate('Failed to check version...');
      CommonToastModel('error', error.message, 5000);
    }
  }


  const AndroidVersionCheck = async (deviceInfo: any) => {
    try {
      setStatusUpdate('Checking version...');
      const version: I_AppVersionUpdateResponse = await versionCheckUseCase.execute({ Version: deviceInfo.buildNumber });
      if (version.NoOfRecord > 0) {
        setIsUpdateAvailable(true);
      } else {
        getDeviceInfoCheck();
      }
    } catch (error: any) {
      setStatusUpdate('Failed to check version...');
      CommonToastModel('error', error.message, 5000);
    }
  }


  const getDeviceInfoCheck = async () => {
    try {
      const deviceDetails = await deviceInfoUseCase.execute();
      const deviceInfo = deviceDetails.deviceInfo[0];
      setStatusUpdate('Validate device info...');
      if (!deviceInfo) {
        navigation.replace(COMMON_APP_ROUTE_NAME.UserRegistration);
      } else {
        switch (deviceInfo.deviceRegistrationStatus) {
          case 'pending':
            dispatch(
              showAlertWithCallbacks({
                isVisible: true,
                headerText: 'SORRY!',
                subHeaderText: 'Your device registration request is pending approval. Please try again later.',
                confirmActionButtonText: 'OK',
                allowSkip: false,
                iconName: 'alert',
                onConfirm: () => {
                  exitApp();
                },
              }) as any,
            );
            break;
          case 'approved':
            setStatusUpdate('Checking session...');
            checkSession(deviceInfo);
            break;
          default:
            navigation.replace(COMMON_APP_ROUTE_NAME.UserRegistration);
            break;
        }
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
    }
  };

  const exitApp = () => {
    dispatch(hideAlert());
    BackHandler.exitApp();
  };

  const checkSession = async (dataInfo: any) => {
    setStatusUpdate('Validate session...');
    // if userDetails is not present then navigate to login screen
    if (!dataInfo) {
      navigation.replace(COMMON_APP_ROUTE_NAME.UserLogin);
      return;
    }
    // if userToken is not present then navigate to login screen
    if (!userToken) {
      const data: any = {
        userId: dataInfo.userId,
        dealerCode: dataInfo.userId,
        dealerName: dataInfo.userName,
      };
      setStatusUpdate('Invalid session..');
      clearReactQueryCache(queryClient);
      const setUserDetails = setUserDetailsUseCase.execute(data);
      if (setUserDetails) {
        navigation.replace(COMMON_APP_ROUTE_NAME.UserLogin, { userData: data });
      }
      return;
    }
    // check user session API call
    try {
      const checkUserSession = await checkSessionUseCase.execute({
        UserId: dataInfo.userId,
      });
      if (!checkUserSession.ValidSession) {
        const data: any = {
          userId: dataInfo.userId,
          dealerCode: dataInfo.userId,
          dealerName: dataInfo.userName,
        };
        setStatusUpdate('Invalid session...');
        clearReactQueryCache(queryClient);
        const setUserDetails = setUserDetailsUseCase.execute(data);
        if (setUserDetails) {
          navigation.replace(COMMON_APP_ROUTE_NAME.UserLogin, { userData: data });
        }
        return;
      }
      if (
        checkUserSession.ValidSession === 'Y' &&
        checkUserSession.MsgCount === '0' &&
        checkUserSession.msgCountPromo === '0'
      ) {
        if (dataInfo.gift_address_updated_yn === 'N') {
          navigation.replace('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.GiftDeliveryAddress,
          });
        } else {
          setStatusUpdate('Getting applicable menu...');
          getUserApplicableMenu(dataInfo, 'Home');
        }
      } else if (
        checkUserSession.ValidSession === 'Y' &&
        checkUserSession.MsgCount != '0'
      ) {
        if (userDetails && !['Y', 'WSSD'].includes(userDetails.distributorYN)) {
          getUserApplicableMenu(dataInfo, 'Message');
        } else {
          getUserApplicableMenu(dataInfo, 'Home');
        }
      } else if (
        checkUserSession.ValidSession === 'Y' &&
        checkUserSession.msgCountPromo != '0'
      ) {
        setStatusUpdate('Getting applicable menu...');
        getUserApplicableMenu(dataInfo, 'Advertisement');
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    }
  };

  const getUserApplicableMenu = async (
    info: any,
    screen: 'Home' | 'Advertisement' | 'Message',
  ) => {
    if (!info) {
      return;
    }
    try {
      const userApplicableMenu = await userApplicableMenuUseCase.execute({
        UserId: info.userId,
      });
      console.log(userDetails);
      setStatusUpdate('Getting menu...');
      if (userApplicableMenu && userApplicableMenu.userMenu && userApplicableMenu.userMenu.length > 0) {
        const userMenu = menuStoreDataUseCase.execute(userApplicableMenu);
        if (userMenu) {
          setStatusUpdate('Success..');
          if (screen === 'Home') {
            navigation.replace('DrawerStack', { screen: COMMON_APP_ROUTE_NAME.HomeScreen });
          } else if (screen === 'Advertisement') {
            navigation.replace('AuthStack', { screen: COMMON_APP_ROUTE_NAME.Advertisement });
          } else if (screen === 'Message') {
            console.log('Message');
            navigation.replace('MainStack', { screen: COMMON_APP_ROUTE_NAME.Message });
          } else {
            navigation.replace('DrawerStack', { screen: COMMON_APP_ROUTE_NAME.HomeScreen });
          }
        }
      } else if (userDetails && ['SUB_DLR'].includes(userDetails.userGroupCode)) {
        navigation.replace('MainStack', { screen: COMMON_APP_ROUTE_NAME.CashWSDashboard });
      } else {
        CommonToastModel('error', 'Something went wrong !!', 5000);
      }

    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    }
  };

  return (
    <>
      <View style={styles.container}>
        <Video
          ref={videoRef}
          source={background}
          style={styles.videoContainer}
          resizeMode="cover"
          repeat={true}
        />
        <CustomBlurView blurRadius={5} backgroundColor="rgba(0,0,0,0.5)" />
        <Image
          source={require('../../assets/images/berger100.png')}
          style={{
            width: 130,
            height: 100,
            objectFit: 'contain',
            marginBottom: 20,
          }}
        />
        <Animated.Text
          entering={FadeInDown.duration(1000).delay(100)}
          style={{
            color: 'white',
            fontFamily: Fonts.PollerOneRegular,
            fontSize: 50,
          }}>
          Shakti
        </Animated.Text>
        <Animated.Text
          entering={FadeInDown.duration(1000).delay(200)}
          style={{ color: 'white', fontFamily: Fonts.RobotoRegular, fontSize: 20 }}>
          Paint Your Imagination
        </Animated.Text>
        <View
          style={{
            position: 'absolute',
            bottom: 20,
            left: 0,
            right: 0,
            padding: 10,
            borderRadius: 10,
          }}>
          <Text
            style={{
              fontFamily: Fonts.RobotoRegular,
              fontSize: 16,
              textAlign: 'center',
              color: 'white',
              textTransform: 'capitalize',
            }}>
            {statusUpdate}
          </Text>
        </View>
      </View>
      <InAppUpdate visible={isUpdateAvailable} onClose={() => setIsUpdateAvailable(false)} />
    </>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0D3D65',
  },
  card: {
    height: '100%',
    width: '100%',
  },
  videoContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#0D3D65',
  },
});

export default SplashScreen;
