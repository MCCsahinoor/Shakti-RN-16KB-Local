import React, {FC, memo, ReactNode} from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../theme/theme';
const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export interface I_Shimmer {
  count: number;
  renderItem?: (index: number) => ReactNode;
  customComponent?: ReactNode;
  style?: ViewStyle;
  borderRadius?: number;
  height?: number;
  width?: any;
  marginBottom?: number;
  shimmerColors?: string[];
}

const CustomShimmerEffect: FC<I_Shimmer> = ({
  count,
  renderItem,
  customComponent,
  style,
  borderRadius = 10,
  height = 20,
  width = '100%',
  marginBottom = 18,
  shimmerColors = ShimmerColors,
}) => {
  if (customComponent) {
    return (
      <>
        {Array.from({length: count}).map((_, i) => (
          <View key={i} style={{width: '100%'}}>
            {customComponent}
          </View>
        ))}
      </>
    );
  }

  if (renderItem) {
    return (
      <>
        {Array.from({length: count}).map((_, i) => (
          <View key={i} style={{width: '100%'}}>
            {renderItem(i)}
          </View>
        ))}
      </>
    );
  }

  return (
    <View style={[styles.fullScreenContainer, style]}>
      {Array.from({length: count}).map((_, i) => (
        <View key={i} style={{ marginBottom: marginBottom, width: '100%' }}>
          <ShimmerPlaceholder
            style={{
              height,
              borderRadius: borderRadius,
              width: '100%',
              marginBottom: 0,
            }}
            shimmerColors={shimmerColors || ShimmerColors}
          />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreenContainer: {
    width: '100%',
    padding: 0,
    backgroundColor: 'transparent',
    borderRadius: 0,
    marginTop: 0,
  },
});

export default memo(CustomShimmerEffect);

{
  /* <CustomShimmerEffect
borderRadius={5}
height={150}
width="100%"
count={5}
/> */
}
