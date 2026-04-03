import React, {useEffect, useRef} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Platform,
  Animated,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Fonts, Colors} from '../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import {COMMON_APP_ROUTE_NAME} from '../../routes/CommonAppRoutes';
import {useHeaderEntranceAnimations} from '../../hooks/useHeaderEntranceAnimations';
import {CustomWaveBackground} from '../CustomWaveBackground';
import {SafeAreaView} from 'react-native-safe-area-context';
import Feather from 'react-native-vector-icons/Feather';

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

function CustomInnerPageHeader({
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
            minHeight: height
              ? Platform.OS === 'android'
                ? height
                : 0
              : Platform.OS === 'ios'
              ? 0
              : 100,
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
          <SafeAreaView edges={['top']}>
            <View style={styles.stickyHeader}>
              <View style={styles.dbHeadFung}>
                <View style={styles.titleNav}>
                  <TouchableOpacity
                    style={styles.menuButton}
                    onPress={redirect}>
                    <Ionicons
                      name="arrow-undo-outline"
                      size={20}
                      color={Colors.full_white}
                    />
                  </TouchableOpacity>
                  <View style={styles.titleView}>
                    <Text style={styles.title}>{headerTitle}</Text>
                  </View>

                  {showCartIcon && (
                    <Animated.View
                      style={{
                        opacity: cartOpacity,
                        transform: [
                          {
                            translateX: cartSlideX,
                          },
                        ],
                      }}>
                      <TouchableOpacity
                        style={styles.cartButton}
                        onPress={onCartPress}>
                        <Feather
                          name="shopping-cart"
                          size={20}
                          color={Colors.full_white}
                        />
                        {cartCount > 0 && (
                          <View style={styles.cartBadge}>
                            <Text style={styles.cartBadgeText}>
                              {cartCount > 99 ? '99+' : cartCount}
                            </Text>
                          </View>
                        )}
                      </TouchableOpacity>
                    </Animated.View>
                  )}

                  {onlyCashWs && (
                    <Animated.View
                      style={{
                        opacity: homeOpacity,
                        transform: [
                          {
                            translateX: homeSlideX,
                          },
                        ],
                      }}>
                      <TouchableOpacity
                        style={styles.homeButton}
                        onPress={navigateToDashboard}>
                        <Ionicons
                          name="home-outline"
                          size={20}
                          color={Colors.full_white}
                        />
                      </TouchableOpacity>
                    </Animated.View>
                  )}
                </View>
              </View>
            </View>
            <View>{children}</View>
          </SafeAreaView>
        </View>
        {customComponents && customComponents}
      </LinearGradient>
      {!btmGradientTrue && (
        <View style={styles.bottomGradientContainer}>
          <LinearGradient
            style={styles.bottomGradient}
            locations={[0, 0.5, 1]}
            useAngle={true}
            angle={90}
            colors={[
              Colors.full_white + '00',
              Colors.full_white,
              Colors.full_white + '00',
            ]}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  stickyHeader: {
    paddingHorizontal: 10,
    opacity: 1,
    marginTop: -10,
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
  cartButton: {
    marginHorizontal: 5,
    backgroundColor: '#ffffff20',
    borderRadius: 5,
    padding: 10,
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: Colors.RedColor,
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    color: Colors.full_white,
    fontSize: 9,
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

export default CustomInnerPageHeader;
