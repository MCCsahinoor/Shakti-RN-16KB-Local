import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import Video from 'react-native-video';
import { COMMON_APP_ROUTE_NAME } from '../../routes/CommonAppRoutes';
import { Colors, Fonts } from '../../theme/theme';
import Buttons from 'react-native-cosmos-button';
import CustomCircularProgress from '../../components/CustomCircularProgress';
import WebView from 'react-native-webview';
import CustomVideoPlayer from '../../components/CustomVideoPlayer';
import { PromotionalMessageRepository } from '../../../infrastructure/repositories/PromotionalMessage/PromotionalMessage.repository';
import { PromotionalMessageUseCase } from '../../../domain/useCases/PromotionalMessage/PromotionalMessage.useCase';
import { useUserDetails } from '../../hooks/userDetailsHooks';
import {
  I_reqData,
  I_reqDataVideoViewLog,
} from '../../../domain/repositories/IPromotionalMessage.repository';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import { PromotionalMessageData } from '../../../domain/entities/PromotionalMessage/PromotionalMessage.entities';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { styles } from './advertisement.style';
import { VideoViewLogInsertUseCase } from '../../../domain/useCases/PromotionalMessage/VideoViewLogInsert.useCase';
import LottieView from 'lottie-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MenuStoreDataUseCase } from '../../../domain/useCases/UserApplicableMenu/menuStoreData.useCase';
import { UserApplicableMenu } from '../../../infrastructure/repositories/UserApplicableMenu/UserApplicableMenu';
import { UserApplicableMenuUseCase } from '../../../domain/useCases/UserApplicableMenu/UserApplicableMenuUseCase';
import { useWindowDimensions } from 'react-native';
import CustomImageViewer from '../../components/CustomImageViewer';

const userApplicableMenu = new UserApplicableMenu();
const PromotionalMessageRepo = new PromotionalMessageRepository();
const PromotionalMessage = new PromotionalMessageUseCase(
  PromotionalMessageRepo,
);
const VideoViewLogInsert = new VideoViewLogInsertUseCase(
  PromotionalMessageRepo,
);
const userApplicableMenuUseCase = new UserApplicableMenuUseCase(
  userApplicableMenu,
);
const menuStoreDataUseCase = new MenuStoreDataUseCase(userApplicableMenu);

interface Props {
  navigation: any;
  showSkip: boolean;
}

const Advertisement: React.FC<Props> = ({ navigation }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [showSkip, setShowSkip] = useState(false);
  const [timer, setTimer] = useState(5);
  const [progress, setProgress] = useState(0);
  const [countdown, setCountdown] = useState<number>(0);
  const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const [promotionalMessage, setPromotionalMessage] = useState<
    PromotionalMessageData[]
  >([]);
  const [durationSecs, setDurationSecs] = useState<number>(0);
  const [isApiCall, setIsApiCall] = useState(false);
  const [isDefault, setIsDefault] = useState(0);
  const [isMenuLoading, setIsMenuLoading] = useState(false);
  const [showImageViewer, setShowImageViewer] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => {
        const newTimer = prev - 1;
        setProgress(((10 - newTimer) / 10) * 100);
        return newTimer;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (timer === 0) {
      setIsVisible(false);
      setShowSkip(true);
      // navigation.navigate(COMMON_APP_ROUTE_NAME.HomeScreen);
    }
  }, [timer]);

  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  useEffect(() => {
    getMessageData(); // ACCOUNT STATUS API CALL
  }, [userDetailsData]);

  useEffect(() => {
    if (promotionalMessage.length > 0 && durationSecs) {
      setCountdown(durationSecs);
    }
  }, [promotionalMessage, isDefault]);

  useEffect(() => {
    if (countdown > 0) {
      const interval = setInterval(() => {
        setCountdown(prev => {
          const newCountdown = prev - 1;
          if (newCountdown <= 0) {
            setShowSkip(true);
            return 0;
          }
          return newCountdown;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [countdown]);

  const getMessageData = async () => {
    if (userDetailsData) {
      try {
        setIsApiCall(true);
        const reqData: I_reqData = {
          dealer_code: userDetails.default_dlr_code,
          isLogin: 'Y',
        };
        // navigation.replace('DrawerStack', {
        //   screen: COMMON_APP_ROUTE_NAME.HomeScreen,
        // });
        const data = await PromotionalMessage.execute(reqData);
        if (data.isValidUser === 'Y') {
          if (data.NoOfRecord > 0) {
            if (data.data && data.data.length > 0) {
              setPromotionalMessage(data.data);
              setDurationSecs(data.data[0].PmmDurationSecs);
              // setDurationSecs(0);
              setIsDefault(0); // Start with first index
            } else {
              setDurationSecs(0);
              setPromotionalMessage([]);
              getUserApplicableMenu(userDetailsData);
            }
          } else {
            getUserApplicableMenu(userDetailsData);
          }
        } else {
          CommonToastModel('error', data.Msg, 4000);
        }
      } catch (error: any) {
        // CommonToastModel('error', error, 4000);
        getUserApplicableMenu(userDetailsData);
      } finally {
        setIsApiCall(false);
      }
    }
  };

  const handleSkipPress = () => {
    if (countdown <= 0) {
      getUserApplicableMenu(userDetailsData);
    }
  };

  const handleNextPress = async () => {
    if (countdown == 0) {
      try {
        if (isDefault < promotionalMessage.length - 1) {
          const nextIndex = isDefault + 1;
          setIsDefault(nextIndex);
          setDurationSecs(promotionalMessage[nextIndex].PmmDurationSecs);
          setCountdown(promotionalMessage[nextIndex].PmmDurationSecs);
        } else {
          getUserApplicableMenu(userDetailsData);
        }
        handlePreviousPress(promotionalMessage[isDefault].PmmId);
      } catch (error: any) {
        CommonToastModel('error', error, 4000);
      }
    }
  };

  const handlePreviousPress = async (pv_id: number) => {
    try {
      const reqData: I_reqDataVideoViewLog = {
        dlr_code: userDetails.default_dlr_code,
        pv_id: pv_id,
      };
      await VideoViewLogInsert.execute(reqData);
    } catch (error: any) {
      CommonToastModel('error', error, 4000);
    }
  };

  const getUserApplicableMenu = async (userDetails: any) => {
    if (!userDetails) {
      CommonToastModel('error', 'User Details not found', 5000);
      return;
    }
    try {
      setIsMenuLoading(true);
      const userApplicableMenu = await userApplicableMenuUseCase.execute({
        UserId: userDetails.userId,
      });
      const userMenu = menuStoreDataUseCase.execute(userApplicableMenu);
      if (userMenu) {
        navigation.replace('DrawerStack', {
          screen: COMMON_APP_ROUTE_NAME.HomeScreen,
        });
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsMenuLoading(false);
    }
  };

  const handleImageViewer = (url: string) => {
    setPreviewUrl(url);
    setShowImageViewer(true);
  };

  const handleImageViewerClose = () => {
    setShowImageViewer(false);
    setPreviewUrl('');
  };

  return (
    <>
      <LinearGradient
        colors={['#1a237e', '#283593', '#303f9f']}
        style={styles.container}>
        <Image
          source={require('../../assets/images/bg-min.png')}
          style={styles.backgroundImage}
        />
        {isApiCall ? (
          <View style={styles.loadingContainer}>
            <LottieView
              source={require('../../assets/lotty/Loading.json')}
              autoPlay
              loop={true}
              style={{ width: 300, height: 300 }}
            />
            <Text style={{ ...styles.loadingText, marginTop: -50 }}>
              Loading...
            </Text>
          </View>
        ) : (
          <>
            <ScrollView
              style={styles.contentContainer}
              contentContainerStyle={styles.scrollContentContainer}
              showsVerticalScrollIndicator={true}
              indicatorStyle="white">
                <View style={{ ...styles.contentWrapper, flex: 1 }}>
                  {promotionalMessage.length > 0 &&
                    isDefault < promotionalMessage.length && (
                    <View style={{ width: '100%' }}>
                      <View>
                        {promotionalMessage[isDefault].PmmType === 'VIDEO' && (
                          <CustomVideoPlayer
                            source={
                              promotionalMessage[isDefault].PmmContent || ''
                            }
                            autoPlay={true}
                            loop={true}
                            muted={true}
                            controls={true}
                            onError={error => console.log('Video error:', error)}
                          />
                        )}
                        {promotionalMessage[isDefault].PmmType === 'IMAGE' && (
                          <Pressable
                            onPress={() => handleImageViewer(promotionalMessage[isDefault].PmmContent || '')}
                            style={styles.imageContainer}>
                            <Image
                              resizeMode="contain"
                              source={{
                                uri: promotionalMessage[isDefault].PmmContent,
                              }}
                              style={{ ...styles.imageSize, height: Dimensions.get('window').height - 230 }}
                            />
                          </Pressable>
                        )}
                        {promotionalMessage[isDefault].PmmType === 'CONTENT' && (
                          <WebView
                            source={{
                              html:
                                promotionalMessage[isDefault].PmmContent || '',
                            }}
                            style={styles.webview}
                            scrollEnabled={true}
                            showsVerticalScrollIndicator={false}
                            originWhitelist={['*']}
                            javaScriptEnabled={true}
                            domStorageEnabled={true}
                            startInLoadingState={true}
                            scalesPageToFit={true}
                            mixedContentMode="always"
                            allowsFullscreenVideo={true}
                            mediaPlaybackRequiresUserAction={false}
                            onError={syntheticEvent => {
                              const { nativeEvent } = syntheticEvent;
                              console.warn('WebView error: ', nativeEvent);
                            }}
                            onMessage={event => {
                              console.log(
                                'WebView message:',
                                event.nativeEvent.data,
                              );
                            }}
                          />
                        )}
                        <Text style={styles.advertisementText}>
                          {promotionalMessage[isDefault].PmmDesc || ''}
                        </Text>
                      </View>
                    </View>
                  )}
              </View>
            </ScrollView>
            <View style={styles.bottomContainer}>
              {promotionalMessage &&
                promotionalMessage.length > 0 &&
                durationSecs &&
                isDefault < promotionalMessage.length && (
                  <React.Fragment>
                    <Pressable
                      onPress={() => handleNextPress()}
                      style={{
                        ...styles.nextButton,
                        opacity: countdown == 0 ? 1 : 0.3,
                      }}
                      disabled={countdown > 0}>
                      <Text style={styles.nextText}>
                        {isDefault < promotionalMessage.length - 1
                          ? 'Next'
                          : 'Finish'}
                      </Text>
                      <Ionicons
                        name={'caret-forward'}
                        size={20}
                        color={Colors.full_white}
                        style={styles.nextIcon}
                      />
                    </Pressable>
                    <TouchableOpacity
                      style={styles.progressContainer}
                      onPress={handleSkipPress}
                      disabled={countdown > 0}
                      activeOpacity={countdown <= 0 ? 0.7 : 1}>
                      <CustomCircularProgress
                        percent={
                          ((durationSecs - countdown) / durationSecs) * 100
                        }
                        radius={20}
                        bgRingWidth={3}
                        progressRingWidth={3}
                        ringColor={Colors.full_white}
                        ringBgColor="rgba(255,255,255,0.3)"
                        textFontSize={12}
                        textFontColor={Colors.full_white}
                        textFontWeight="bold"
                        clockwise={true}
                        bgColor="transparent"
                        displayText={
                          countdown > 0 ? (countdown || 0).toString() : 'Skip'
                        }
                      />
                      {countdown > 0 ? (
                        <Text style={styles.skipText}>
                          You Can Skip After {durationSecs || 0} seconds
                        </Text>
                      ) : (
                        <Text style={styles.skipText}> SKIP TO HOME </Text>
                      )}
                    </TouchableOpacity>
                  </React.Fragment>
                )}
            </View>
          </>
        )}
      </LinearGradient>

      {showImageViewer && (
        <CustomImageViewer
          imagesList={[]}
          singleImage={{ url: previewUrl || '', title: '' }}
          sendDataToParent={setShowImageViewer}
        />
      )}
    </>
  );
};

export default Advertisement;
