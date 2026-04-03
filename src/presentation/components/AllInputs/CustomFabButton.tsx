import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import {useEffect, useRef} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import React from 'react';
import {Colors} from '../../theme/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

type FabOption = {
  label?: string;
  icon: string;
  onPress: () => void;
};

type CustomFabButtonProps = {
  onPress: () => void;
  name: string;
  disabled?: boolean;
  showOptions?: boolean;
  setShowOptions?: React.Dispatch<React.SetStateAction<boolean>>;
  options?: FabOption[];
};

const CustomFabButton = ({
  onPress,
  name,
  disabled = false,
  showOptions,
  options = [],
  setShowOptions,
}: CustomFabButtonProps) => {
  const animation = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(animation, {
        toValue: showOptions ? 1 : 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: showOptions ? 1.1 : 1,
        friction: 5,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, [showOptions]);

  const toggleMenu = () => {
    if (setShowOptions) {
      setShowOptions(prev => !prev);
    } else {
      onPress();
    }
  };

  const getFabColor = () =>
    showOptions ? Colors.RedColor : Colors.primary_shades_bg_5;

  return ( 
      <View style={styles.container}>
        {showOptions && options.length > 0 && (
          <Animated.View
            style={[
              styles.optionsWrapper,
              {
                opacity: animation,
                transform: [
                  {
                    translateY: animation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [20, 0],
                    }),
                  },
                ],
              },
            ]}>
            {options.map((option, index) => (
              <Animated.View
                key={option.label || option.icon}
                style={[
                  styles.optionContainer,
                  {
                    marginBottom: index !== options.length - 1 ? 12 : 0,
                    opacity: animation,
                    transform: [
                      {
                        translateX: animation.interpolate({
                          inputRange: [0, 1],
                          outputRange: [50, 0],
                        }),
                      },
                    ],
                  },
                ]}>
                <Pressable
                  onPress={() => {
                    option.onPress();
                    toggleMenu();
                  }}
                  disabled={disabled}
                  style={({pressed}) => [
                    styles.optionPressable,
                    pressed && styles.optionPressed,
                  ]}>
                  <View style={styles.optionRow}>
                    {option.label && (
                      <LinearGradient
                        useAngle={true}
                        angle={90}
                        locations={[0, 0.8]}
                        colors={['transparent', Colors.primary_shades_bg_5]}
                        style={styles.optionGradient}>
                        <Text style={styles.label}>{option.label}</Text>
                      </LinearGradient>
                    )}
                    <View style={styles.optionButton}>
                      <FontAwesome
                        name={option.icon}
                        size={18}
                        color={Colors.full_white}
                      />
                    </View>
                  </View>
                </Pressable>
              </Animated.View>
            ))}
          </Animated.View>
        )}

        <Animated.View
          style={[
            styles.fabWrapper,
            {
              transform: [{scale: scaleAnim}],
            },
          ]}>
          <TouchableOpacity
            onPress={toggleMenu}
            disabled={disabled}
            style={[
              styles.fabIcon,
              {backgroundColor: getFabColor()},
              disabled && styles.disabled,
            ]}>
            <FontAwesome
              name={showOptions ? 'times' : name}
              size={18}
              color={Colors.full_white}
            />
          </TouchableOpacity>
        </Animated.View>
    </View> 
  );
};

export default CustomFabButton;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 15,
    right: 15,
    alignItems: 'flex-end',
    paddingBottom: 20,
  },
  optionsWrapper: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    marginBottom: 10,
    marginRight: 3,
  },
  fabWrapper: {
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  fabIcon: {
    borderRadius: 50,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary_shades_bg_5,
    marginBottom: 25
  },
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    right: 0,
    width: '100%',
  },
  optionPressable: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionPressed: {
    opacity: 0.8,
    transform: [{scale: 0.95}],
  },
  optionGradient: {
    gap: 10,
    paddingVertical: 5,
    paddingLeft: 20,
    paddingRight: 5,
    marginRight: -6,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  label: {
    color: Colors.full_white,
    fontSize: 13,
    paddingRight: 10,
    fontWeight: '500',
  },
  optionButton: {
    backgroundColor: Colors.primary_shades_bg_5,
    width: 45,
    height: 45,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  disabled: {
    opacity: 0.5,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
