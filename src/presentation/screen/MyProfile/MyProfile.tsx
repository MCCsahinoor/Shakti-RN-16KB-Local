import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import Svg, {Path, Defs, LinearGradient, Stop, Rect} from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AuthRepository} from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import {Colors, Fonts} from '../../theme/theme';
import CustomCards from '../../components/CustomCards';
import {COMMON_APP_ROUTE_NAME} from '../../routes/CommonAppRoutes';
import CustomPageHeader from '../../components/Header/CustomPageHeader';

const {width, height} = Dimensions.get('window');
const AnimatedPath = Animated.createAnimatedComponent(Path);

const MyProfile = ({navigation}: any) => {
  const [userDetails, setUserDetails] = useState<any>(null);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const wave = useSharedValue(0);
  const wave2 = useSharedValue(0);

  useEffect(() => {
    const userDetails = getUserDetailsUseCase.execute();
    setUserDetails(userDetails);
  }, []);

  useEffect(() => {
    wave.value = withRepeat(
      withTiming(1, {
        duration: 3000,
      }),
      -1,
      true,
    );
    wave2.value = withRepeat(
      withTiming(1, {
        duration: 4000,
      }),
      -1,
      true,
    );
  }, []);

  const animatedProps = useAnimatedProps(() => {
    const control = wave.value * 20 + 140;
    const controlBottom = -wave.value * 20 + 160;

    return {
      d: `M0,0 
            Q${width / 2},${control} ${width},0
            L${width},30
             Q${width / 2},${controlBottom} 0,100
              z`,
    };
  });

  const animatedProps2 = useAnimatedProps(() => {
    const control = wave2.value * 20 + 145;
    const controlBottom = -wave2.value * 20 + 165;

    return {
      d: `M${width},0 
            Q${width / 2},${control} 0,0
            L0,30
             Q${width / 2},${controlBottom} ${width},100
              z`,
    };
  });

  const getUserInitials = () => {
    if (!userDetails?.userFullName) return '';
    return userDetails.userFullName
      .split(' ')
      .map((name: string) => {
        const cleanName = name.replace(/[^a-zA-Z0-9]/g, '');
        return cleanName.charAt(0);
      })
      .filter((initial: string) => initial)
      .join('')
      .toUpperCase()
      .slice(0, 3);
  };

  //  go to change password page

  const goToChangePassword = () => {
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.ChangePassword,
    });
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader navigation={navigation} headerTitle={'Profile'} />
      <ScrollView style={{flex: 1}}>
        <View style={styles.contentContainer}>
          <View style={styles.headerBackground}>
            <Svg height={height * 0.2} width={width}>
              <Defs>
                <LinearGradient id="grad1" x1="0" y1="0" x2="1" y2="1">
                  <Stop
                    offset="0"
                    stopColor={Colors.primary_shades_bg_5}
                    stopOpacity="1"
                  />
                  <Stop
                    offset="1"
                    stopColor={Colors.primary_shades_bg_3}
                    stopOpacity="1"
                  />
                </LinearGradient>
                <LinearGradient id="grad2" x1="0" y1="0" x2="1" y2="1">
                  <Stop
                    offset="0"
                    stopColor={Colors.primary_shades_bg_6}
                    stopOpacity="0.8"
                  />
                  <Stop
                    offset="1"
                    stopColor={Colors.primary_shades_bg_3}
                    stopOpacity="0.6"
                  />
                </LinearGradient>
              </Defs>
              <AnimatedPath animatedProps={animatedProps} fill="url(#grad1)" />
              <AnimatedPath animatedProps={animatedProps2} fill="url(#grad2)" />
            </Svg>
          </View>
          <View style={styles.header}>
            <View style={styles.profileContainer}>
              <View style={styles.animecontainer}>
                <Svg height="100%" width="100%" style={StyleSheet.absoluteFill}>
                  <Defs>
                    <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                      <Stop
                        offset="0"
                        stopColor={Colors.primary_shades_bg_5}
                        stopOpacity="1"
                      />
                      <Stop
                        offset="1"
                        stopColor={Colors.primary_shades_bg_3}
                        stopOpacity="1"
                      />
                    </LinearGradient>
                  </Defs>
                  <Rect
                    x="0"
                    y="0"
                    width="100%"
                    height="100%"
                    fill="url(#grad)"
                  />
                </Svg>
                <View style={{justifyContent: 'center', alignItems: 'center'}}>
                  <View style={styles.initialsContainer}>
                    <Text style={styles.initialsText}>{getUserInitials()}</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.name}>
                {userDetails?.userFullName || ''}{' '}
              </Text>
              <Text style={styles.designation}>
                {userDetails?.userDesignation || ''}
              </Text>
            </View>
          </View>
          <View style={styles.menuContainer}>
            <CustomCards>
              <View style={styles.menuContent}>
                <MenuItem
                  icon="phone-outline"
                  label={
                    <View style={styles.menuItemContent}>
                      <Text style={styles.menuLabel}>Mobile No</Text>
                      <Text style={styles.menuValue}>
                        {userDetails?.userMobileNo || '--'}
                      </Text>
                    </View>
                  }
                />
                <View style={styles.divider} />
                <MenuItem
                  icon="email-outline"
                  label={
                    <View style={styles.menuItemContent}>
                      <Text style={styles.menuLabel}>Email Id</Text>
                      <Text style={styles.menuValue}>
                        {userDetails?.userMailId || '--'}
                      </Text>
                    </View>
                  }
                />
                <View style={styles.divider} />
                <MenuItem
                  icon="account-multiple"
                  label={
                    <View style={styles.menuItemContent}>
                      <Text style={styles.menuLabel}>Group Code</Text>
                      <Text style={styles.menuValue}>
                        {userDetails?.userGroupCode || '--'}
                      </Text>
                    </View>
                  }
                />
                <View style={styles.divider} />
                <MenuItem
                  icon="account-outline"
                  label={
                    <View style={styles.menuItemContent}>
                      <Text style={styles.menuLabel}>Dealer Name</Text>
                      <Text style={[styles.menuValue, styles.dealerNameText]}>
                        {userDetails?.default_dlr_name || '--'}
                      </Text>
                    </View>
                  }
                />
                <View style={styles.divider} />
                <MenuItem
                  icon="key"
                  label={
                    <View style={styles.menuItemContent}>
                      <Text style={styles.menuLabel}>Dealer Code</Text>
                      <Text style={styles.menuValue}>
                        {userDetails?.default_dlr_code || '--'}
                      </Text>
                    </View>
                  }
                />
              </View>
            </CustomCards>
          </View>
          <View style={styles.changePasswordContainer}>
            <TouchableOpacity
              style={styles.changePasswordButton}
              onPress={() => goToChangePassword()}>
              <MaterialCommunityIcons
                name="lock-reset"
                size={20}
                color={Colors.primary_shades_bg_6}
              />
              <Text style={styles.changePasswordText}>Change Password</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const MenuItem = ({icon, label, isSelected, onPress}: any) => {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.iconLabel}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons
            name={icon}
            size={20}
            color={Colors.primary_shades_bg_6}
          />
        </View>
        <View style={styles.menuTextColumn}>{label}</View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    flex: 1,
    paddingBottom: height * 0.02,
  },
  headerBackground: {
    position: 'absolute',
    top: height * 0.12,
    left: 0,
    right: 0,
    width: '100%',
    height: height * 0.18,
    zIndex: 2,
  },
  header: {
    alignItems: 'center',
    marginTop: height * 0.02,
    marginBottom: height * 0.02,
    zIndex: 1,
  },
  animecontainer: {
    width: width * 0.16,
    height: width * 0.16,
    marginTop: -height * 0.005,
    borderRadius: width * 0.08,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  initialsText: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: '#fff',
  },
  initialsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: (width * 0.16) / 2,
    width: width * 0.16,
    height: width * 0.16,
    borderWidth: 2,
    borderColor: '#fff',
  },
  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 3,
    elevation: 4,
  },
  name: {
    fontSize: 13,
    marginTop: 6,
    color: '#333',
    textAlign: 'center',
    fontFamily: Fonts.PoppinsBold,
  },
  designation: {
    fontSize: 11,
    color: '#888',
    textAlign: 'center',
    fontFamily: Fonts.PoppinsRegular,
    marginTop: 1,
  },
  menuContainer: {
    marginHorizontal: 16,
    marginTop: height * 0.16,
    marginBottom: height * 0.02,
    zIndex: 1,
  },
  menuContent: {
    padding: 8,
  },
  menuItem: {
    paddingVertical: 6,
  },
  iconLabel: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  iconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary_shades_bg_6 + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  menuTextColumn: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'stretch',
    justifyContent: 'center',
    minWidth: 0,
  },
  menuItemContent: {
    flexDirection: 'column',
    alignItems: 'stretch',
    justifyContent: 'center',
    flex: 1,
    minWidth: 0,
    padding: 0,
  },
  menuLabel: {
    fontSize: 11,
    color: '#666',
    marginBottom: 2,
    fontFamily: Fonts.PoppinsRegular,
  },
  menuValue: {
    fontSize: 12,
    color: '#333',
    fontFamily: Fonts.PoppinsMedium,
  },
  dealerNameText: {
    flexWrap: 'wrap',
    paddingRight: 6,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
  },
  changePasswordContainer: {
    marginTop: height * 0.005,
    marginBottom: height * 0.005,
    alignItems: 'center',
  },
  changePasswordButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_shades_bg_6 + '15',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,
    gap: 5,
  },
  changePasswordText: {
    fontSize: 12,
    color: Colors.primary_shades_bg_6,
    fontFamily: Fonts.PoppinsMedium,
  },
});

export default MyProfile;
