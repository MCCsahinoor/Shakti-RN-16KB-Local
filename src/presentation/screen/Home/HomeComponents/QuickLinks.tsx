import LottieView from 'lottie-react-native';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  useWindowDimensions,
  Image,
  Linking,
  PermissionsAndroid,
  Alert,
  Platform,
} from 'react-native';
import { Colors, ShimmerColors } from '../../../theme/theme';
import { homeStyles } from '../HomeStyle/Home.Style';
import LinearGradient from 'react-native-linear-gradient';
import GlowingBorder from '../../../components/GlowingBorder';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { DashboardRepository } from '../../../../infrastructure/repositories/Dashboard/Dashboard.repository';
import { EsambandhUseCase } from '../../../../domain/useCases/Dashboard/Esambandh.useCase';
import { IEsambandhLoginTokenEntry } from '../../../../infrastructure/repositories/Dashboard/Dashboard.interface';
import { RetailerListUseCase } from '../../../../domain/useCases/Dashboard/RetailerList.useCase';
import {
  IBillingSessionCredentials,
  IDealerAcknowledgementDetailsCredentials,
  IRetailerListCredentials,
} from '../../../../domain/repositories/IDashboardRepository';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { BillingSessionUseCase } from '../../../../domain/useCases/Dashboard/BillingSession.useCase';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { useEliteCircle } from '../../../context/EliteCircleContext';
import { DealerAcknowledgementDetailsUseCase } from '../../../../domain/useCases/Dashboard/DealerAcknowledgementDetails.useCase';
import { DealerAcknowledgementDetailsEntities } from '../../../../domain/entities/Dashboard/DealerAcknowledgemen.entities';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import CustomFullPageModal from '../../../components/CustomFullPageModal';
import DealerAcknowledgementModel from './Common/DealerAcknowledgementModel';
import EliteCircleCornerCard from './Common/EliteCircleCornerCard';
import PayUOnboarding from './PayUOnboarding';

const billingSessionUseCase = new BillingSessionUseCase(
  new DashboardRepository(),
);
const dealerAcknowledgementDetailsUseCase =
  new DealerAcknowledgementDetailsUseCase(new DashboardRepository());
const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const QuickLinks: React.FC<any> = ({ navigation, userDetailsData, payUOnboardingData }: any) => {
  const { eCApplicableGoldOrNot } = useEliteCircle();
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const [userDetails, setUserDetails] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isEsambandhApplicable, setIsEsambandhApplicable] =
    useState<boolean>(false);
  const [isOrderApplicable, setIsOrderApplicable] = useState<boolean>(false);
  const dispatch = useDispatch<AppDispatch>();
  const [accessPermissionModalVisible, setAccessPermissionModalVisible] =
    useState<boolean>(false);
  const [acknowledgementMsg, setAcknowledgementMsg] = useState<string>('');
  const [ackId, setAckId] = useState(0);
  const [isEsambandhLoading, setIsEsambandhLoading] = useState<boolean>(true);

  // Detect if device is a tablet
  const isTablet = Math.min(screenWidth, screenHeight) >= 600;
  const isLandscape = screenWidth > screenHeight;
  const isTabletLandscape = isTablet && isLandscape;

  // Calculate responsive widths
  // For GlowingBorder, we need the actual usable width minus container padding
  const containerPadding = 15;
  const glowingBorderWidth = screenWidth - containerPadding * 2;

  // Calculate card width for eSambandh and My Color App cards
  const quickLinksCardWidth = isTabletLandscape
    ? screenWidth / 2 - 25 // Full width with proper spacing in landscape
    : screenWidth / 2 - 20; // Original width for mobile and tablet portrait

  useEffect(() => {
    if (userDetailsData) {
      setUserDetails(userDetailsData);
      getDeviceInfoCheck(userDetailsData);
      getDealerAcknowledgementDetails(userDetailsData);
    }
  }, [userDetailsData]);

  const getDeviceInfoCheck = async (userInfo: any) => {
    try {
      if (
        [
          'RTLR',
          'ALT_F_RTLR',
          'ALT_L_RTLR',
          'RTLR_58',
          'ALT_F_RTLR_58',
          'ALT_L_RTLR_58',
        ].includes(userInfo.userGroupCode)
      ) {
        setIsOrderApplicable(false);
      } else {
        setIsOrderApplicable(true);
      }
    } catch (error: any) {
      CommonToastModel('error', error, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  // Esambandh Dealer Acknowledgement Login
  const getDealerAcknowledgementDetails = async (userInfo: any) => {
    try {
      setIsEsambandhLoading(true);
      const data: IDealerAcknowledgementDetailsCredentials = {
        user_id: userInfo.userId,
        dealer_code: userInfo.default_dlr_code,
      };
      const res: DealerAcknowledgementDetailsEntities =
        await dealerAcknowledgementDetailsUseCase.execute(data);
      if (
        res &&
        res.ShowAckYN == 'Y' &&
        res.CurrentStatus !== 'Y' &&
        res.CurrentStatus !== 'N'
      ) {
        setAckId(res.AckId ?? 0);
        setAcknowledgementMsg(res.AckContent ?? '');
        setAccessPermissionModalVisible(true);
      } else {
        setIsEsambandhApplicable(res.Esam2VisibleYN == 'Y' ? true : false);
        const esambandh_login_enable_date = res.EsambandhLoginEnableDate;
        const currentDate: any = Date.now();
        if (esambandh_login_enable_date >= currentDate) {
          dispatch(
            showAlertWithCallbacks({
              isVisible: true,
              headerText: 'eSambandh',
              subHeaderText: res.AgreementAcceptMsg ?? '',
              confirmActionButtonText: 'Okey',
              skipButtonText: 'No',
              allowSkip: false,
              iconName: 'alert',
              onConfirm: () => {
                dispatch(hideAlert());
              },
              onSkip: () => {
                dispatch(hideAlert());
              },
            }) as any,
          );
        }
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsEsambandhLoading(false);
    }
  };

  const ReloadApi = () => {
    getDealerAcknowledgementDetails(userDetailsData);
    setAccessPermissionModalVisible(false);
  };

  // Esambandh login
  const eSambandhLogin = async () => {
    if (userDetails) {
      if (!isEsambandhApplicable) {
        CommonToastModel('error', 'eSambandh is not applicable for your', 5000);
        return;
      }
      try {
        const data: IEsambandhLoginTokenEntry = {
          user_id: userDetails.userId,
          dealer_code: userDetails.dealerCode,
          depot_code: '',
          brand_ids: '',
        };
        const esambandhLoginTokenEntry = new EsambandhUseCase(
          new DashboardRepository(),
        );
        const res = await esambandhLoginTokenEntry.execute(data);
        if (res && (res.response_code == -9 || res.response_code == -1)) {
          CommonToastModel('error', res.response_message, 5000);
          return;
        }
        if (res && res.response_code == 1) {
          const authUrl =
            res.response_message && res.token
              ? res.response_message +
              '/langing?token=' +
              res.token +
              '&v=' +
              new Date().getTime()
              : '';
          Linking.openURL(authUrl);
        }
      } catch (error: any) {
        CommonToastModel('error', error.message, 5000);
      }
    }
  };

  const openMyColorApp = () => {
    Linking.openURL(
      'https://play.google.com/store/apps/details?id=com.bergervis',
    );
  };

  const placeOrder = async () => {
    if (userDetails) {
      try {
        const data: IRetailerListCredentials = {
          dealerCode: userDetails.default_dlr_code,
        };
        const retailerList = new RetailerListUseCase(new DashboardRepository());
        const res = await retailerList.execute(data);
        if (res && res.ValidUserYN == 'Y') {
          if (res.NoOfRecord > 0) {
            if (res.RetailerListData && res.RetailerListData.length > 1) {
              navigation.navigate('MainStack', {
                screen: COMMON_APP_ROUTE_NAME.RetailerList,
                params: {
                  retailerList: res.RetailerListData,
                },
              });
            } else {
              StartBillingSession();
            }
          } else {
            CommonToastModel('error', res.Msg, 5000);
          }
        } else {
          CommonToastModel('error', res.Msg, 5000);
        }
      } catch (error: any) {
        CommonToastModel('error', error.message, 5000);
      }
    }
  };

  const StartBillingSession = async () => {
    try {
      setIsLoading(true);
      const data: IBillingSessionCredentials = {
        dealerCode: userDetails.default_dlr_code,
        app: 'SHAKTI APP',
      };
      const res = await billingSessionUseCase.execute(data);
      if (res && res.ValidUserYN == 'Y' && res.NoOfRecord > 0) {
        const billingSession = res.url;
        navigation.navigate('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.WebViewScreen,
          params: { url: billingSession.Billing_URL },
        });
      } else {
        CommonToastModel('error', res.Msg, 5000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const requestLocationPermission = async () => {
    if (Platform.OS === 'ios') {
      return true;
    }

    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message:
            'This app needs access to your location to update your current position.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn(err);
      return false;
    }
  };

  // const handleLocationUpdate = async () => {
  //   const hasPermission = await requestLocationPermission();

  //   if (!hasPermission) {
  //     Alert.alert(
  //       'Location Permission Required',
  //       'Please grant location permission to update your location.',
  //       [
  //         {text: 'Cancel', style: 'cancel'},
  //         {text: 'Settings', onPress: () => Linking.openSettings()},
  //       ],
  //     );
  //     return;
  //   }

  //   if (hasPermission) {
  //     navigation.navigate('MainStack', {
  //       screen: COMMON_APP_ROUTE_NAME.PositionRegistrationWithMap,
  //     });
  //   }
  // };

  return (
    <>
      <View>
        {isOrderApplicable && !isLoading && (
          <View style={{ paddingHorizontal: 15 }}>
            <GlowingBorder
              width={glowingBorderWidth}
              height={86}
              glowSize={1}
              blurRadius={2}>
              <Pressable style={{ paddingTop: 15 }} onPress={() => placeOrder()}>
                <View style={homeStyles.quickLinksInnerContainer}>
                  <LinearGradient
                    colors={['#DFF6F999', '#F4D4DC99']}
                    style={homeStyles.quickLinksGradient}
                    useAngle={true}
                    angle={90}>
                    <View style={homeStyles.quickLinksLinkContainer}>
                      <Text style={homeStyles.quickLinksLinkText}>
                        Shop premium quality products. Order now for a smooth,
                        hassle-free shopping experience! 🛍️🎉
                      </Text>
                      <LottieView
                        autoPlay
                        style={homeStyles.quickLinksLottie}
                        source={require('../../../assets/lotty/shop.json')}
                      />
                    </View>
                  </LinearGradient>
                </View>
              </Pressable>
            </GlowingBorder>
          </View>
        )}
        {isLoading && (
          <View style={homeStyles.quickLinksContainer}>
            <View
              style={[
                homeStyles.quickLinksCanvasContainer3,
                homeStyles.quickLinksCanvasContainer,
              ]}>
              <ShimmerPlaceholder
                style={homeStyles.quickLinksShimmerIcon}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>
        )}

        <View style={homeStyles.quickLinksCanvasContainer2}>
          {/* eSambandh Card */}
          <Pressable onPress={() => eSambandhLogin()}>
            {isEsambandhLoading ? (
              <View
                style={[
                  homeStyles.quickLinksCanvasContainer3,
                  homeStyles.quickLinksCanvasContainerAlt,
                  { width: quickLinksCardWidth },
                ]}>
                <ShimmerPlaceholder
                  style={homeStyles.quickLinksShimmerIcon}
                  shimmerColors={ShimmerColors}
                />
              </View>
            ) : (
              <React.Fragment>
                <View
                  style={[
                    homeStyles.quickLinksCanvasContainer3,
                    { width: quickLinksCardWidth },
                  ]}>
                  <View style={[homeStyles.quickLinksIconContainer]}>
                    <Image
                      source={require('../../../assets/images/esambhand.png')}
                      style={homeStyles.quickLinksIconImage}
                    />
                  </View>
                  <View>
                    <Text
                      className="text-large font-medium"
                      style={homeStyles.quickLinksCardHeader}>
                      eSambandh
                    </Text>
                  </View>
                </View>
                {!isEsambandhApplicable && (
                  <View
                    style={[
                      homeStyles.quickLinksOverlay,
                      { backgroundColor: '#00000099' },
                    ]}>
                    <LinearGradient
                      colors={[
                        '#8000D495',
                        '#C00E0050',
                        '#FD480150',
                        '#FDA10050',
                      ]}
                      style={homeStyles.quickLinksOverlayGradient}
                      useAngle={true}
                      angle={90}>
                      <Text
                        style={homeStyles.quickLinksCardHeaderNotApplicable}>
                        eSambandh is not applicable for your account
                      </Text>
                    </LinearGradient>
                  </View>
                )}
              </React.Fragment>
            )}
          </Pressable>

          {/* My Color App Card */}
          <Pressable
            style={[
              homeStyles.quickLinksCanvasContainer3,
              { width: quickLinksCardWidth },
            ]}
            onPress={() => openMyColorApp()}>
            <View style={[homeStyles.quickLinksIconContainer]}>
              <Image
                source={require('../../../assets/images/myColorApp.png')}
                style={homeStyles.quickLinksIconImage}
              />
            </View>
            <View>
              <Text
                className="text-large font-medium"
                style={homeStyles.quickLinksCardHeader}>
                {' '}
                My Color App{' '}
              </Text>
            </View>
          </Pressable>
        </View>

        {payUOnboardingData && (
          <PayUOnboarding data={payUOnboardingData} />
        )}


        {/* Elite Circle Corner Card */}
        {/* {eCApplicableGoldOrNot && ( */}
        <EliteCircleCornerCard navigation={navigation} />
        {/* )} */}

        {/* <Pressable style={{ overflow: 'visible', position: 'relative' }} onPress={() => handleLocationUpdate()} disabled={isLoading}>
          <LinearGradient
            colors={['#FFF5C4', '#FBDF4F']}
            style={{
              // paddingHorizontal: 10,
              marginTop: 20,
              borderRadius: 10,
              marginHorizontal: 15,
            }}
          >
            <View style={homeStyles.locationContainer}>
              <Pressable
                style={homeStyles.locationContainerPressable}>

                <Text style={homeStyles.locationContainerText}>
                  Update Your Location
                </Text>
                <Text style={homeStyles.locationContainerTextSub}>
                  Click Here
                </Text>
              </Pressable>
            </View>
          </LinearGradient>
          <LottieView
            source={require('../../../assets/lotty/Location.json')}
            autoPlay
            style={homeStyles.locationAnimation}
          />
        </Pressable> */}
      </View>

      <CustomFullPageModal
        visible={accessPermissionModalVisible}
        onClose={() => setAccessPermissionModalVisible(false)}
        title={'Important Update'}
        headerIconFamily="MaterialCommunityIcons"
        headerIconName="file-outline">
        <DealerAcknowledgementModel
          data={acknowledgementMsg}
          userDetailsInfo={userDetailsData}
          ackId={ackId}
          reCallApi={() => ReloadApi()}
        />
      </CustomFullPageModal>
    </>
  );
};

export default QuickLinks;
