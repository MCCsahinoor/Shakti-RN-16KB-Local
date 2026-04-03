import React, {memo, useEffect, useRef, useState} from 'react';
import {Pressable, StyleSheet, Text, View, Animated} from 'react-native';
import LottieView from 'lottie-react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors, Fonts} from '../theme/theme';
import {COMMON_APP_ROUTE_NAME} from '../routes/CommonAppRoutes';
import {SafeAreaView} from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';

const HomeBottomFooter = ({navigation}: any) => {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Continuous pulse animation for the scan button
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ]),
    );
    pulseAnimation.start();

    return () => pulseAnimation.stop();
  }, [pulseAnim]);

  const handlePress = (callback: () => void, tabName: string) => {
    // Scale animation
    setActiveTab(tabName);
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setActiveTab(null);
      callback();
    });
  };

  // go to FAQ page
  const goToFaqPage = () => {
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.FaqPage,
    });
  };

  const goToScanTokenPage = async () => {
    console.log('goToScanTokenPage');
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.ValueTokenEncasement,
    });
  };

  const goToProductsPage = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.Products,
    });
  };

  const goToTmsPage = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.TripDashboard,
    });
  };

  return (
    <SafeAreaView
      edges={['bottom']}
      style={{backgroundColor: Colors.full_white}}>
      <LinearGradient
        colors={[Colors.primary_shades_bg_4, Colors.primary_shades_bg_7]}
        style={{
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          position: 'relative',
        }}>
        <View style={styles.footerMenuContainer}>
          <Pressable style={styles.menuItem} onPress={() => goToProductsPage()}>
            <LinearGradient
              colors={[Colors.full_white + '25', Colors.full_white + '15']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              style={{
                borderRadius: 10,
              }}>
              <View style={styles.iconContainer}>
                <Ionicons
                  name="bag-handle-outline"
                  size={20}
                  color={Colors.full_white}
                />
              </View>
            </LinearGradient>
            <Text style={styles.menuItemLabel}>Products</Text>
          </Pressable>

          <View style={styles.menuItem}>
            <Text style={{...styles.menuItemLabel, opacity: 0}}>.</Text>
          </View>

          <Pressable style={styles.menuItem} onPress={() => goToFaqPage()}>
            <LinearGradient
              colors={[Colors.full_white + '25', Colors.full_white + '15']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                borderRadius: 10,
              }}
            >
              <View style={styles.iconContainer}>
                <Ionicons
                  name="headset-outline"
                  size={20}
                  color={Colors.full_white}
                />
              </View>

            </LinearGradient>
            <Text style={styles.menuItemLabel}>Help</Text>
          </Pressable>

          {/* <Pressable style={styles.menuItem} onPress={() => goToTmsPage()}>
            <LinearGradient
              colors={[Colors.full_white + '25', Colors.full_white + '15']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              style={{
                borderRadius: 10,
              }}>
              <View style={styles.iconContainer}>
                <Ionicons
                  name="car-outline"
                  size={20}
                  color={Colors.full_white}
                />
              </View>
            </LinearGradient>
            <Text style={styles.menuItemLabel}>TMS</Text>
          </Pressable> */}
        </View>
      </LinearGradient>
      <View
        style={{
          position: 'relative',
          top: -70,
          display: 'flex',
          justifyContent: 'center',
          flexDirection: 'row',
          backgroundColor: Colors.full_white,
          zIndex: 10,
        }}>
        <Pressable
          onPress={() => handlePress(goToScanTokenPage, 'scan')}
          style={{
            width: 85,
            height: 85,
            position: 'absolute',
            top: -30,
            borderRadius: 100,
            borderWidth: 4,
            borderColor: Colors.full_white,
            overflow: 'visible',
          }}
          android_ripple={{color: 'rgba(255,255,255,0.2)', borderless: true}}>
          <Animated.View
            style={[
              {
                width: '100%',
                height: '100%',
                borderRadius: 100,
              },
              {
                transform: [{scale: pulseAnim}],
              },
            ]}>
            <LinearGradient
              colors={[Colors.primary_shades_bg_2, Colors.primary_shades_bg_4]}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 100,
              }}>
              <View
                style={{
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  zIndex: 1,
                }}>
                <LottieView
                  source={{
                    uri: 'https://bpilmobile.bergerindia.com/VIRTUAL_DOCS/SUVIDHA_API/Application/Application_Image/lotty/scanToken.json',
                  }}
                  style={{width: '100%', height: '100%'}}
                  autoPlay
                  loop
                />
              </View>
            </LinearGradient>
          </Animated.View>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  footerMenuContainer: {
    paddingVertical: 12,
    paddingTop: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -6,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 16,
    position: 'relative',
  },
  menuItem: {
    alignItems: 'center',
    width: '20%',
    marginTop: 8,
  },
  menuItemPressable: {
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    minHeight: 45,
    justifyContent: 'center',
  },
  menuItemActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  iconContainer: {
    marginBottom: 2,
    padding: 6,
  },
  menuIcon: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
    tintColor: Colors.full_white,
  },
  menuItemLabel: {
    color: Colors.full_white,
    fontSize: 10,
    fontFamily: Fonts.PoppinsRegular,
    textAlign: 'center',
    marginTop: 1,
    fontWeight: '500',
  },
});

export default memo(HomeBottomFooter);
