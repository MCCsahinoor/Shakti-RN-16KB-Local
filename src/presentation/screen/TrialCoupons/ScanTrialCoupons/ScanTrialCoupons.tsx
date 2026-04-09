import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  PermissionsAndroid,
  Alert,
  Image,
} from 'react-native';
import LottieView from 'lottie-react-native';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {AppImages, Colors, Fonts} from '../../../theme/theme';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {
  I_Trial_Token_Update_Painter_Request,
  I_Validate_Trial_Token_Request,
} from '../../../../domain/repositories/ITrialCoupons';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {TrialCouponsRepository} from '../../../../infrastructure/repositories/TrialCoupons/TrialCouponsRepository';
import {ValidateTrialTokenUseCase} from '../../../../domain/useCases/TrialCoupons/ValidateTrialToken.UseCase';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {useTokenScanContext} from '../../../context/TokenScanContext';
import PainterDetailsCard from '../Components/ProfileDetailsCard';
import {styles} from './style';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../store';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import {TrialTokenUpdatePainterUseCase} from '../../../../domain/useCases/TrialCoupons/TrialTokenUpdatePainter.UseCase';

const ScanTrialCoupons = ({navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [token, setToken] = useState('');
  const [tokenError, setTokenError] = useState('');
  const [isTokenLoading, setIsTokenLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [painterInfo, setPainterInfo] = useState<{
    painterName: string;
    painterMobile: string;
    amount: number;
  } | null>(null);

  const {tokenData, setTokenData} = useTokenScanContext();

  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const ValidateTrialTokenRes = new ValidateTrialTokenUseCase(
    new TrialCouponsRepository(),
  );
  const TrialTokenUpdatePainterRes = new TrialTokenUpdatePainterUseCase(
    new TrialCouponsRepository(),
  );

  useEffect(() => {
    if (tokenData) {
      setToken(tokenData);
      setIsTokenLoading(true);
      handleValidate(tokenData);
    }
  }, [tokenData]);

  const onChange = (text: string) => {
    setToken(text);
    console.log('token.......', token);
    setTokenError('');
  };
  const confirmAction = () => {
    if (token == undefined || token == null || token == '') {
      setTokenError('Token key is Mandatory');
      return false;
    }
    const alphanumericRegex = /^[a-zA-Z0-9]*$/;
    if (alphanumericRegex.test(token) == false) {
      setTokenError('Invalid token key');
      return false;
    }
    setIsTokenLoading(true);
    handleValidate(token);
  };

  const resetAction = () => {
    setToken('');
    setTokenError('');
  };
  const scanClick = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Shakti App Camera Permission',
            message: 'Shakti App needs access to your camera to scan QR codes.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          navigation.push('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.QRScanner,
          });
        } else {
          Alert.alert('Permission Denied', 'Camera permission denied.');
        }
      } catch (err) {
        console.warn(err);
      }
    } else {
      navigation.push('MainStack', {screen: COMMON_APP_ROUTE_NAME.QRScanner});
    }
  };

  const handleValidate = async (token: string) => {
    try {
      const user = await getUserDetailsUseCase.execute();
      if (!user?.default_dlr_code) throw new Error('Invalid user');
      const reqData: I_Validate_Trial_Token_Request = {
        Dlr_Code: user.default_dlr_code,
        TrialTokenKey: token,
      };
      const res = await ValidateTrialTokenRes.execute(reqData);
      if (res.ValidUserYN === 'Y') {
        if (
          res.SfTokenType != null &&
          res.SfTokenType != '' &&
          res.SfTokenType != undefined
        ) {
          // CommonToastModel('success', res.Msg, 5000);
          dispatch(
            showAlertWithCallbacks({
              isVisible: true,
              headerText: 'SCAN SUCCESS',
              subHeaderText: res.Msg,
              confirmActionButtonText: 'OK',
              skipButtonText: 'No',
              allowSkip: false,
              iconName: 'success',
              onSkip: () => {
                dispatch(hideAlert());
              },
            }) as any,
          );
        }
        const painterData = res.data?.[0];
        if (painterData) {
          setPainterInfo({
            painterName: painterData.painter_name || '',
            painterMobile: painterData.painter_mobile || '',
            amount: painterData.amt || 0,
          });
        }
        if (res.NoOfRecord && res.NoOfRecord !== 0) {
          CommonToastModel('success', res.Msg, 5000);
        } else {
          CommonToastModel('error', res.Msg, 5000);
        }
      } else {
        setPainterInfo(null);
        CommonToastModel('error', res.Msg, 3000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.Msg || 'Something went wrong', 5000);
      setPainterInfo(null);
    } finally {
      setIsTokenLoading(false);
      setToken('');
      setTokenData('');
      setTokenError('');
    }
  };

  const fnSubmitValueTokenScan = () => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Trial Token Encashment!',
        subHeaderText: 'Are you sure to Submit?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: async () => {
          dispatch(hideAlert());
          setIsLoading(true);
          setIsApiCall(true);
          try {
            const user = await getUserDetailsUseCase.execute();
            if (!user?.default_dlr_code) {
              throw new Error('Invalid user');
            }
            const req: I_Trial_Token_Update_Painter_Request = {
              TrialTokenKey: token,
              Dlr_Code: user.default_dlr_code,
            };
            const response = await TrialTokenUpdatePainterRes.execute(req);
            if (typeof response === 'object' && response !== null) {
              if (response.UserValid?.ValidUserYN === 'Y') {
                if (response.NoOfRecord && response.NoOfRecord !== 0) {
                  CommonToastModel('success', response.Msg, 5000);
                  setToken('');
                  setTokenData('');
                } else {
                  CommonToastModel('error', response.Msg, 5000);
                }
              } else {
                CommonToastModel('error', response.Msg, 5000);
              }
            } else {
              CommonToastModel(
                'error',
                response === null
                  ? 'Problem to transfer data from server'
                  : `${response}`,
                5000,
              );
            }
          } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
          } finally {
            setIsLoading(false);
            setIsApiCall(false);
          }
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const reset = () => {
    setToken('');
    setTokenError('');
    setPainterInfo(null);
    setTokenData('');
  };

  return (
    <>
      <View>
        <CustomPageHeader
          navigation={navigation}
          borderRadius={10}
          headerTitle="Scan Trial Coupons"
        />
        <View
          style={{marginHorizontal: 0, marginTop: 20, paddingHorizontal: 20}}>
          <CustomInputField
            label="Enter Token"
            requiredStar={true}
            defaultValue={token}
            onChangeText={onChange}
            multiline={false}
            error={tokenError}
            isFloatingLabel={false}
            keyboardType={'default'}
          />
          <View style={{flexDirection: 'row', gap: 10, marginTop: 10}}>
            <View style={{flex: 1}}>
              <CustomButton
                title={'Validate Value Token'}
                onPress={() => confirmAction()}
                isAPICall={isTokenLoading}
                type={'Flat'}
                key={'validate'}
                paddingVertical={10}
                paddingHorizontal={5}
                fontSize={13}
                disabled={false}
                bgColor={Colors.primary_shades_bg_5}
                radius={8}
                useGradient={true}
                gradientColors={[
                  Colors.primary_shades_bg_2,
                  Colors.primary_shades_bg_5,
                ]}
              />
            </View>
            <View style={{flex: 0.3}}>
              <CustomButton
                title={'Reset'}
                onPress={() => resetAction()}
                type={'Flat'}
                key={'reset'}
                paddingVertical={10}
                paddingHorizontal={5}
                fontSize={13}
                disabled={false}
                bgColor={Colors.color_gray}
                isAPICall={false}
                radius={8}
              />
            </View>
          </View>
        </View>
        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <View style={styles.circle}>
            <Text style={styles.orText}>OR</Text>
          </View>
          <View style={styles.line} />
        </View>
        <Pressable onPress={() => scanClick()} style={styles.scanContainer}>
          <LottieView
            source={{uri: AppImages.LottyScanToken}}
            autoPlay
            loop
            style={styles.lottie}
          />
          <Text style={styles.scanText}>Click to Scan Value Token</Text>
        </Pressable>
      </View>
      {painterInfo && (
        <PainterDetailsCard
          resetAction={reset}
          fnSubmitValueTokenScan={fnSubmitValueTokenScan}
          painterName={painterInfo.painterName}
          painterMobile={painterInfo.painterMobile}
          amount={painterInfo.amount}
        />
      )}
    </>
  );
};

export default ScanTrialCoupons;
