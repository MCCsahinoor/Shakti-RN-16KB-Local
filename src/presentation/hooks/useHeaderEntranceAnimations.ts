import React from 'react';
import {Animated} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';

export interface HeaderEntranceAnimations {
  menuSlideX: Animated.Value;
  menuOpacity: Animated.Value;
  homeSlideX: Animated.Value;
  homeOpacity: Animated.Value;
  cartSlideX: Animated.Value;
  cartOpacity: Animated.Value;
  videoSlideX: Animated.Value;
  videoOpacity: Animated.Value;
}

export function useHeaderEntranceAnimations(
  options: {showCartIcon: boolean; showVideoIcon: boolean} = {
    showCartIcon: false,
    showVideoIcon: false,
  },
): HeaderEntranceAnimations {
  const {showCartIcon, showVideoIcon} = options;

  const menuSlideX = React.useRef(new Animated.Value(-60)).current;
  const menuOpacity = React.useRef(new Animated.Value(0)).current;

  const homeSlideX = React.useRef(new Animated.Value(120)).current;
  const homeOpacity = React.useRef(new Animated.Value(0)).current;

  const cartSlideX = React.useRef(new Animated.Value(120)).current;
  const cartOpacity = React.useRef(new Animated.Value(0)).current;

  const videoSlideX = React.useRef(new Animated.Value(120)).current;
  const videoOpacity = React.useRef(new Animated.Value(0)).current;

  useFocusEffect(
    React.useCallback(() => {
      // Reset starting values on focus
      menuSlideX.setValue(-60);
      menuOpacity.setValue(0);
      homeSlideX.setValue(120);
      homeOpacity.setValue(0);
      cartSlideX.setValue(120);
      cartOpacity.setValue(0);
      videoSlideX.setValue(120);
      videoOpacity.setValue(0);

      // Run animations
      Animated.parallel([
        Animated.timing(menuSlideX, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(menuOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();

      const homeTimeout = setTimeout(() => {
        Animated.parallel([
          Animated.timing(homeSlideX, {
            toValue: 0,
            duration: 700,
            useNativeDriver: true,
          }),
          Animated.timing(homeOpacity, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
        ]).start();
      }, 200);

      const cartTimeout = setTimeout(() => {
        if (showCartIcon) {
          Animated.parallel([
            Animated.timing(cartSlideX, {
              toValue: 0,
              duration: 600,
              useNativeDriver: true,
            }),
            Animated.timing(cartOpacity, {
              toValue: 1,
              duration: 500,
              useNativeDriver: true,
            }),
          ]).start();
        }
      }, 400);

      const videoTimeout = setTimeout(
        () => {
          if (showVideoIcon) {
            Animated.parallel([
              Animated.timing(videoSlideX, {
                toValue: 0,
                duration: 600,
                useNativeDriver: true,
              }),
              Animated.timing(videoOpacity, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
              }),
            ]).start();
          }
        },
        showCartIcon ? 600 : 400,
      );

      return () => {
        clearTimeout(homeTimeout);
        clearTimeout(cartTimeout);
        clearTimeout(videoTimeout);
      };
    }, [showCartIcon, showVideoIcon]),
  );

  return {
    menuSlideX,
    menuOpacity,
    homeSlideX,
    homeOpacity,
    cartSlideX,
    cartOpacity,
    videoSlideX,
    videoOpacity,
  };
}
