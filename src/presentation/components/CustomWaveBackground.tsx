import React from 'react';
import { Animated, Platform, View } from 'react-native';
import { Colors } from '../theme/theme';

export interface WaveBackgroundProps {
  wave1Opacity: Animated.AnimatedInterpolation<string | number> | number;
  wave1Scale: Animated.Value | number;
  wave2Opacity: Animated.AnimatedInterpolation<string | number> | number;
  wave2Scale: Animated.Value | number;
}

export const CustomWaveBackground: React.FC<WaveBackgroundProps> = ({
  wave1Opacity,
  wave1Scale,
  wave2Opacity,
  wave2Scale,
}) => {
  return (
    <>
      <Animated.View
        style={{
          position: 'absolute',
          alignSelf: 'center',
          opacity: wave1Opacity as any,
          transform: [
            {
              scale: wave1Scale as any,
            },
          ],
        }}>
        <View
          style={{
            width: 200,
            borderRadius: 50,
            height: Platform.OS === 'ios' ? 40 : 30,
            margin: 'auto',
            marginTop: Platform.OS === 'ios' ? 10 : 5,
            backgroundColor: Colors.full_white + '20',
          }}
        />
      </Animated.View>

      <Animated.View
        style={{
          position: 'absolute',
          alignSelf: 'center',
          opacity: wave2Opacity as any,
          transform: [
            {
              scale: wave2Scale as any,
            },
          ],
        }}>
        <View
          style={{
            width: 250,
            borderRadius: 50,
            height: Platform.OS === 'ios' ? 55 : 45,
            margin: 'auto',
            backgroundColor: Colors.full_white + '20',
            marginTop: Platform.OS === 'ios' ? 5 : 0,
          }}
        />
      </Animated.View>
    </>
  );
};
