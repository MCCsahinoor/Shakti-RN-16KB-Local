import {
  View,
  Text,
  Pressable,
  Platform,
  PermissionsAndroid,
  Alert,
  Linking,
} from 'react-native';
import {Camera} from 'react-native-vision-camera';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import {PainterDetailsEntity} from '../../../../domain/entities/Painter/PainterDetails.entities';
import CustomCards from '../../../components/CustomCards';
import styles from '../ValueTokenEncashment.style';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import {useEffect, useState} from 'react';
import {AppImages, Colors, Fonts} from '../../../theme/theme';
import LottieView from 'lottie-react-native';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {ValueTokenEncashmentRepository} from '../../../../infrastructure/repositories/ValueToken/ValueTokenEncashmentRepository';
import {ValueTokenEncashmentUseCase} from '../../../../domain/useCases/ValueToken/ValueTokenEncashment.useCase';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import {IValueTokenEncashmentReq} from '../../../../domain/repositories/ValueToken/IValueTokenEncashmentRepository';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {useTokenScanContext} from '../../../context/TokenScanContext';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../store';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
const ValueTokenEncashmentRes = new ValueTokenEncashmentUseCase(
  new ValueTokenEncashmentRepository(),
);

const PainterProfileCard = ({
  painter,
  navigation,
  onClose,
}: {
  painter: PainterDetailsEntity;
  navigation: any;
  onClose?: () => void;
}) => {
  const [token, setToken] = useState('');
  const [tokenError, setTokenError] = useState('');
  const {isLoading, userDetails, fetchUserDetails} = useUserDetails();
  const [isTokenLoading, setIsTokenLoading] = useState(false);
  const {tokenData, setTokenData} = useTokenScanContext();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    fetchUserDetails();
  }, []);

  const scanClick = async () => {
    try {
      if (Platform.OS === 'android') {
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
      } else {
        navigation.push('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.QRScanner,
        });
        // iOS permission handling
        // const cameraPermission = await Camera.getCameraPermissionStatus();
        // console.log('Camera permission status:', cameraPermission);

        // if (cameraPermission === 'granted') {
        //   navigation.push('MainStack', {
        //     screen: COMMON_APP_ROUTE_NAME.QRScanner,
        //   });
        // } else if (cameraPermission === 'not-determined') {
        //   const newCameraPermission = await Camera.requestCameraPermission();
        //   console.log('New camera permission:', newCameraPermission);

        //   if (newCameraPermission === 'granted') {
        //     navigation.push('MainStack', {
        //       screen: COMMON_APP_ROUTE_NAME.QRScanner,
        //     });
        //   } else {
        //     Alert.alert(
        //       'Permission Denied',
        //       'Camera permission is required to scan QR codes. Please enable it in Settings.',
        //       [
        //         {text: 'Cancel', style: 'cancel'},
        //         {text: 'Open Settings', onPress: () => Linking.openSettings()},
        //       ],
        //     );
        //   }
        // } else {
        //   Alert.alert(
        //     'Permission Denied',
        //     'Camera permission is required to scan QR codes. Please enable it in Settings.',
        //     [
        //       {text: 'Cancel', style: 'cancel'},
        //       {text: 'Open Settings', onPress: () => Linking.openSettings()},
        //     ],
        //   );
        // }
      }
    } catch (err) {
      console.error('Error requesting camera permission:', err);
      Alert.alert(
        'Error',
        'Failed to request camera permission. Please try again.',
      );
    }
  };

  const onChange = (text: string) => {
    setToken(text);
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

  const handleClose = () => {
    if (onClose) {
      onClose();
      resetAction();
    }
  };

  useEffect(() => {
    if (tokenData) {
      setToken(tokenData);
      setIsTokenLoading(true);
      handleValidate(tokenData);
    }
  }, [tokenData]);

  const handleValidate = async (token: string) => {
    try {
      const reqData: IValueTokenEncashmentReq = {
        Dlr_Code: userDetails.default_dlr_code,
        ValueTokenKey: token,
        PainterMobile: painter.PainterMobileNo,
        PainterName: painter.PainterName,
      };
      const res = await ValueTokenEncashmentRes.execute(reqData);
      console.log('res', res);
      if (res.ValidUserYN == 'Y') {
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
        } else {
          if (res.UsedToken == 1) {
            CommonToastModel('error', res.Msg, 5000);
          } else {
            CommonToastModel('error', res.Msg, 3000);
          }
        }
      } else {
        CommonToastModel('error', res.Msg, 5000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.Msg, 5000);
    } finally {
      setToken('');
      setTokenData('');
      setTokenError('');
      setIsTokenLoading(false);
    }
  };

  return (
    <CustomCards>
      <View style={styles.profileCard}>
        <View style={styles.profileHeader}>
          <View style={styles.profileAvatar}>
            <FontAwesome name="user" size={20} color={Colors.full_white} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{painter.PainterName}</Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              {/* <Text style={styles.profileCode}>
                <FontAwesome
                  name="mobile-alt"
                  size={16}
                  color={Colors.color_gray}
                  style={{marginRight: 5}}
                />
                <Text> {painter.PainterMobileNo}</Text>
              </Text> */}
              <Text style={styles.profileCode}>
                <FontAwesome
                  name="ticket-alt"
                  size={16}
                  color={Colors.color_gray}
                  style={{marginLeft: 5}}
                />
                <Text> {painter.PainterCode}</Text>
              </Text>
            </View>
          </View>
          <Pressable
            onPress={handleClose}
            style={{
              position: 'absolute',
              top: -18,
              right: -18,
              width: 25,
              height: 25,
              borderRadius: 15,
              backgroundColor: Colors.RedColor + 30,
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 1,
            }}>
            <FontAwesome name="times" size={14} color={Colors.RedColor + 90} />
          </Pressable>
        </View>

        <View style={{marginHorizontal: 0, marginTop: 10}}>
          <CustomInputField
            label="Enter Token"
            requiredStar={true}
            value={token}
            onChangeText={onChange}
            multiline={false}
            error={tokenError}
            isFloatingLabel={false}
            keyboardType={'default'}
          />
          <View
            style={{
              flexDirection: 'row',
              gap: 10,
              marginTop: 10,
              zIndex: 10,
              position: 'relative',
            }}>
            <View style={{flex: 1}}>
              <CustomButton
                title={'Validate Token'}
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
        <View
          style={{
            marginVertical: 20,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            style={{flexDirection: 'row', alignItems: 'center', width: '50%'}}>
            <View
              style={{
                flex: 1,
                height: 2,
                backgroundColor: Colors.color_dark_grayThree + 20,
              }}
            />
            <View
              style={{
                width: 50,
                height: 50,
                backgroundColor: Colors.color_dark_grayThree + 20,
                paddingHorizontal: 10,
                borderRadius: 100,
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                alignContent: 'center',
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  textAlign: 'center',
                  fontSize: 12,
                  textAlignVertical: 'center',
                  color: Colors.primary_shades_bg_6,
                  fontFamily: Fonts.PoppinsMedium,
                }}>
                OR
              </Text>
            </View>
            <View
              style={{
                flex: 1,
                height: 2,
                backgroundColor: Colors.color_dark_grayThree + 20,
              }}
            />
          </View>
        </View>
        <View>
          <Pressable onPress={() => scanClick()}>
            <LottieView
              source={{uri: AppImages.LottyScanToken}}
              style={{
                height: 100,
                width: 160,
                borderRadius: 8,
                alignSelf: 'center',
                transform: 'scale(1.5)',
              }}
              autoPlay
              loop
            />
            <Text
              style={{
                color: Colors.color_gray,
                alignSelf: 'center',
                fontSize: 14,
                fontFamily: Fonts.PoppinsMedium,
              }}>
              Click to Scan Value Token
            </Text>
          </Pressable>
        </View>
      </View>
    </CustomCards>
  );
};

export default PainterProfileCard;
