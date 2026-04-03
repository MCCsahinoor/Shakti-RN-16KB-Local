import React, {useEffect, useRef} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  Animated,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import {Fonts, Colors} from '../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import {COMMON_APP_ROUTE_NAME} from '../../routes/CommonAppRoutes';
import {useHeaderEntranceAnimations} from '../../hooks/useHeaderEntranceAnimations';
import {CustomWaveBackground} from '../CustomWaveBackground';
// import AutocompleteSearch from '../../screen/TMS/TMSTripBooking/Components/autocompliteSearch';

interface CustomInnerPageHeaderProps {
  height?: number;
  headerTitle: string;
  children?: React.ReactNode;
  borderRadius?: number;
  btmGradientTrue?: boolean;
  navigation?: any;
  showCartIcon?: boolean;
  cartCount?: number;
  onCartPress?: () => void;
  customComponents?: React.ReactNode;
  onlyCashWs?: boolean;
}

function CustomMMIInnerPageHeader({
  navigation,
  height,
  headerTitle,
  children,
  borderRadius = 10,
  btmGradientTrue,
  showCartIcon = false,
  cartCount = 0,
  onCartPress,
  customComponents,
  onlyCashWs = true,
}: CustomInnerPageHeaderProps) {
  const {
    menuSlideX,
    menuOpacity,
    homeSlideX,
    homeOpacity,
    cartSlideX,
    cartOpacity,
  } = useHeaderEntranceAnimations({
    showCartIcon,
    showVideoIcon: false,
  });
  const wave1Animation = useRef(new Animated.Value(0)).current;
  const wave2Animation = useRef(new Animated.Value(0)).current;
  const wave1Scale = useRef(new Animated.Value(1)).current;
  const wave2Scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    createWaveAnimation();
  }, [wave1Animation, wave1Scale, wave2Animation, wave2Scale]);

  const createWaveAnimation = (): void => {
    // First wave animation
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
    // Second wave animation (delayed)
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

  const redirect = () => {
    if (onlyCashWs) {
      if (navigation.canGoBack()) {
        navigation.goBack();
      } else {
        navigateToDashboard();
      }
    } else {
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.CashWSDashboard,
      });
    }
  };

  const navigateToDashboard = async (): Promise<void> => {
    navigation.navigate('DrawerStack', {
      screen: COMMON_APP_ROUTE_NAME.HomeScreen,
    });
  };

  return (
    <View>
      <LinearGradient
        useAngle={true}
        angle={0}
        locations={[0, 1]}
        colors={[Colors.primary_shades_bg_5, Colors.primary_shades_bg_3]}
        style={{
          shadowColor: '#00000090',
          shadowOffset: {
            width: 0,
            height: 5,
          },
          shadowOpacity: 0.34,
          shadowRadius: 6.27,
          elevation: 10,
          borderBottomLeftRadius: borderRadius,
          borderBottomRightRadius: borderRadius,
        }}>
        <View
          style={{
            borderBottomLeftRadius: borderRadius,
            borderBottomRightRadius: borderRadius,
          }}>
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
          <SafeAreaView>
            <View
              style={{
                ...styles.stickyHeader,
                marginTop: Platform.OS === 'android' ? 25 : 0,
              }}>
              <View style={styles.dbHeadFung}>
                <View style={styles.titleNav}>
                  <TouchableOpacity
                    style={styles.menuButton}
                    onPress={redirect}>
                    <FontAwesome
                      name="reply"
                      size={20}
                      color={Colors.full_white}
                    />
                  </TouchableOpacity>
                  <View style={styles.titleView}>
                    <Text style={styles.title}>{headerTitle}</Text>
                  </View>
                </View>
              </View>
            </View>
            <View>{children}</View>
          </SafeAreaView>
        </View>
        {/* <View style={styles.searchContainer}>
            <AutocompleteSearch placeholder="Search for an origin" type="origin" searchLocationResponse={handleSearchLocationResponse} />
            <AutocompleteSearch placeholder="Add Waypoints." type="waypoints" searchLocationResponse={handleSearchLocationResponse} />
            <AutocompleteSearch placeholder="Search for a destination." type="destination" searchLocationResponse={handleSearchLocationResponse} />
          </View> */}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  stickyHeader: {
    paddingHorizontal: 10,
    opacity: 1,
  },
  dbHeadFung: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  titleNav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    paddingVertical: 20,
  },
  titleView: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'center',
    flexDirection: 'column',
    marginLeft: 10,
    flex: 1,
  },
  title: {
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.full_white,
    fontSize: 14,
    lineHeight: 20,
  },
  menuButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: Colors.full_white + '20',
  },
  rightButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartButton: {
    marginHorizontal: 5,
    backgroundColor: Colors.full_white + '20',
    borderRadius: 5,
    padding: 10,
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: Colors.RedColor,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    color: Colors.full_white,
    fontSize: 10,
    fontWeight: 'bold',
    fontFamily: Fonts.RobotoBold,
  },
  homeButton: {
    marginHorizontal: 5,
    backgroundColor: Colors.full_white + '20',
    borderRadius: 5,
    padding: 10,
  },
  bottomGradientContainer: {
    marginHorizontal: 20,
  },
  bottomGradient: {
    width: '100%',
    height: 2,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});

export default CustomMMIInnerPageHeader;
