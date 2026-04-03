// components/CustomToggle.tsx

import React, {useEffect, useRef} from 'react';
import {TouchableOpacity, Animated, StyleSheet, View, Text} from 'react-native';
import {Colors} from '../theme/theme';

interface Props {
  label?: string;
  value: boolean;
  onToggle: (val: boolean) => void;
  disabled?: boolean;
}

const CustomToggle: React.FC<Props> = ({label, value, onToggle, disabled}) => {
  const slideAnim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: value ? 1 : 0,
      useNativeDriver: false,
      tension: 100,
      friction: 8,
    }).start();
  }, [value, slideAnim]);

  const handlePress = () => {
    if (disabled) return;
    onToggle(!value);
  };

  const toggleWidth = 52;
  const toggleHeight = 28;
  const circleSize = 22;
  const circleMargin = 3;

  const circleTranslateX = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [circleMargin, toggleWidth - circleSize - circleMargin],
  });

  const backgroundColor = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.color_dark_gray, Colors.primary_shades_bg_5],
  });

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, disabled && styles.disabledLabel]}>
          {label}
        </Text>
      )}

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handlePress}
        disabled={disabled}
        style={styles.touchableContainer}>
        <Animated.View
          style={[
            styles.toggleContainer,
            {
              width: toggleWidth,
              height: toggleHeight,
              backgroundColor,
              opacity: disabled ? 0.4 : 1,
            },
          ]}>
          <Animated.View
            style={[
              styles.circle,
              {
                width: circleSize,
                height: circleSize,
                transform: [{translateX: circleTranslateX}],
              },
            ]}
          />
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
};

export default CustomToggle;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  label: {
    fontSize: 14,
    color: Colors.primary_shades_bg_5,
    marginRight: 16,
    fontWeight: '600',
    flex: 1,
  },
  disabledLabel: {
    color: Colors.color_gray,
    opacity: 0.6,
  },
  touchableContainer: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  toggleContainer: {
    borderRadius: 16,
    padding: 3,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  circle: {
    backgroundColor: '#fff',
    borderRadius: 11,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
});
