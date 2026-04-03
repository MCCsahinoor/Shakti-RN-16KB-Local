import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TouchableOpacity,
  Platform,
  Animated,
} from 'react-native';
import {Colors, Fonts} from '../theme/theme';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {GetUserDetailsUseCase} from '../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../infrastructure/repositories/AuthRepository/AuthRepository';
import {COMMON_APP_ROUTE_NAME} from '../routes/CommonAppRoutes';
import {CustomWaveBackground} from './CustomWaveBackground';
import {SafeAreaView} from 'react-native-safe-area-context';

export const DrawerMenuUserInfo = ({navigation}: any) => {
  const [userDetails, setUserDetails] = useState<any>(null);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  // Wave animation refs (same as CustomInnerPageHeader)
  const wave1Animation = useRef(new Animated.Value(0)).current;
  const wave2Animation = useRef(new Animated.Value(0)).current;
  const wave1Scale = useRef(new Animated.Value(1)).current;
  const wave2Scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const userDetails = getUserDetailsUseCase.execute();
    console.log(userDetails, 'userDetails from DrawerMenuUserInfo');
    setUserDetails(userDetails);
  }, []);

  useEffect(() => {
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
    start();
  }, [wave1Animation, wave1Scale, wave2Animation, wave2Scale]);

  const navigateToDashboard = async (): Promise<void> => {
    const currentRoute = navigation
      .getState()
      .routes.find((route: any) => route.name === 'DrawerStack');

    if (
      currentRoute?.state?.routes[0]?.name === COMMON_APP_ROUTE_NAME.HomeScreen
    ) {
      navigation.closeDrawer();
    } else {
      navigation.navigate('DrawerStack', {
        screen: COMMON_APP_ROUTE_NAME.HomeScreen,
      });
      setTimeout(() => {
        navigation.closeDrawer();
      }, 100);
    }
  };

  const navigateToProfileDtls = async (): Promise<void> => {
    navigation.closeDrawer();
    navigation.navigate('DrawerStack', {
      screen: COMMON_APP_ROUTE_NAME.MyProfile,
    });
  };

  const getUserInitials = () => {
    if (!userDetails?.userFullName) return '';
    return userDetails.userFullName
      .split(' ')
      .map((name: string) => {
        // Filter out special characters and get first letter
        const cleanName = name.replace(/[^a-zA-Z0-9]/g, '');
        return cleanName.charAt(0);
      })
      .filter((initial: string) => initial) // Remove empty strings
      .join('')
      .toUpperCase()
      .slice(0, 3);
  };

  return (
    <View style={styles.navUserDtlsView}>
      <LinearGradient
        useAngle={true}
        angle={0}
        locations={[0, 1]}
        colors={[Colors.primary_shades_bg_5, Colors.primary_shades_bg_3]}
        style={styles.gradientContainer}>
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
        <SafeAreaView edges={['top']}>
          <View style={styles.contentContainer}>
            <Pressable style={styles.userArea} onPress={navigateToProfileDtls}>
              <LinearGradient
                style={styles.profileGradient}
                locations={[0, 0.5, 1]}
                useAngle={true}
                angle={90}
                colors={['#ffffff00', '#ffffff', '#ffffff00']}>
                <View
                  style={[
                    styles.userPicView,
                    {backgroundColor: Colors.full_white},
                  ]}>
                  <View style={styles.initialsContainer}>
                    <Text style={styles.initialsText}>{getUserInitials()}</Text>
                  </View>
                </View>
              </LinearGradient>
              <View style={styles.userNameMob}>
                <Text
                  style={styles.userName}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {userDetails?.userFullName || ''}
                </Text>
                <View style={styles.userMob}>
                  <FontAwesome
                    name="user"
                    size={14}
                    color={Colors.full_white}
                  />
                  <Text style={styles.userMobTx}>
                    {userDetails && userDetails.userGroupCode} (
                    {userDetails && userDetails.userId})
                  </Text>
                </View>
              </View>
            </Pressable>
            <View style={styles.navHome}>
              <TouchableOpacity
                onPress={navigateToDashboard}
                style={styles.homeButton}>
                <Ionicons
                  name="home-outline"
                  size={20}
                  color={Colors.full_white}
                />
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
      <LinearGradient
        style={styles.bottomGradient}
        locations={[0, 0.5, 1]}
        useAngle={true}
        angle={90}
        colors={['#ffffff00', '#ffffff', '#ffffff00']}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  navUserDtlsView: {
    backgroundColor: Colors.full_white,
    overflow: 'hidden',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  gradientContainer: {
    width: '100%',
  },
  contentContainer: {
    paddingTop: Platform.OS === 'android' ? 10 : 0,
    paddingBottom: 16,
    paddingHorizontal: 12,
    width: '100%',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  navHome: {
    position: 'absolute',
    right: 12,
    bottom: 16,
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    zIndex: 9,
  },
  homeButton: {
    backgroundColor: '#ffffff20',
    padding: 10,
    borderRadius: 10,
    marginLeft: 6,
  },
  userArea: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    textAlign: 'left',
  },
  userPicView: {
    width: 50,
    height: 48,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
    overflow: 'hidden',
  },
  userNameMob: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    flexDirection: 'column',
    marginLeft: 10,
    marginRight: 90,
  },
  userName: {
    fontSize: 16,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    textAlign: 'left',
  },
  userMob: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4,
    marginTop: 0,
    backgroundColor: '#ffffff20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignContent: 'center',
  },
  userMobTx: {
    fontSize: 12,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsRegular,
    lineHeight: 18,
  },
  initialsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    width: 50,
    height: 50,
    backgroundColor: Colors.full_white,
  },
  initialsText: {
    fontSize: 16,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_5,
    lineHeight: 20,
  },
  bottomGradient: {
    width: '100%',
    height: 3,
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  profileGradient: {
    borderRadius: 20,
    padding: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  profileBottomGradient: {
    width: '100%',
    height: 8,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
});

export default DrawerMenuUserInfo;
