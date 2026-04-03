import React from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {Colors, ShimmerColors} from '../../../../theme/theme';
import {
  Canvas,
  Fill,
  Image,
  BackdropBlur,
  useImage,
} from '@shopify/react-native-skia';
const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const AccountIndicatorLoader: React.FC = () => {
  const image = useImage(require('../../../../assets/images/blueImg.png'));
  const screenWidth = Dimensions.get('window').width;
  const boxWidth = (screenWidth - 30 - 20) / 3;

  return (
    <>
      <View style={{...styles.boxContainer, width: boxWidth, height: boxWidth}}>
        <Canvas
          style={{
            ...styles.canvas,
            width: boxWidth,
            height: boxWidth,
          }}>
          <Image
            image={image}
            x={0}
            y={0}
            width={boxWidth}
            height={boxWidth}
            fit="cover"
          />
          <BackdropBlur
            blur={10}
            clip={{x: 0, y: 0, width: boxWidth, height: boxWidth}}>
            <Fill color="rgba(255, 255, 255, 0.3)" />
          </BackdropBlur>
        </Canvas>
        {/* Content overlay */}
        <View style={styles.contentContainer}>
          {/* Icon shimmer */}
          <ShimmerPlaceholder
            style={styles.iconShimmer}
            shimmerColors={ShimmerColors}
          />
          {/* Label shimmer */}
          <ShimmerPlaceholder
            style={styles.labelShimmer}
            shimmerColors={ShimmerColors}
          />
          {/* Value shimmer */}
          <ShimmerPlaceholder
            style={styles.valueShimmer}
            shimmerColors={ShimmerColors}
          />
        </View>
      </View>
      <View style={{...styles.boxContainer, width: boxWidth, height: boxWidth}}>
        <Canvas
          style={{
            ...styles.canvas,
            width: boxWidth,
            height: boxWidth,
          }}>
          <Image
            image={image}
            x={0}
            y={0}
            width={boxWidth}
            height={boxWidth}
            fit="cover"
          />
          <BackdropBlur
            blur={10}
            clip={{x: 0, y: 0, width: boxWidth, height: boxWidth}}>
            <Fill color="rgba(255, 255, 255, 0.3)" />
          </BackdropBlur>
        </Canvas>
        {/* Content overlay */}
        <View style={styles.contentContainer}>
          {/* Icon shimmer */}
          <ShimmerPlaceholder
            style={styles.iconShimmer}
            shimmerColors={ShimmerColors}
          />
          {/* Label shimmer */}
          <ShimmerPlaceholder
            style={styles.labelShimmer}
            shimmerColors={ShimmerColors}
          />
          {/* Value shimmer */}
          <ShimmerPlaceholder
            style={styles.valueShimmer}
            shimmerColors={ShimmerColors}
          />
        </View>
      </View>
      <View style={{...styles.boxContainer, width: boxWidth, height: boxWidth}}>
        <Canvas
          style={{
            ...styles.canvas,
            width: boxWidth,
            height: boxWidth,
          }}>
          <Image
            image={image}
            x={0}
            y={0}
            width={boxWidth}
            height={boxWidth}
            fit="cover"
          />
          <BackdropBlur
            blur={10}
            clip={{x: 0, y: 0, width: boxWidth, height: boxWidth}}>
            <Fill color="rgba(255, 255, 255, 0.3)" />
          </BackdropBlur>
        </Canvas>
        {/* Content overlay */}
        <View style={styles.contentContainer}>
          {/* Icon shimmer */}
          <ShimmerPlaceholder
            style={styles.iconShimmer}
            shimmerColors={ShimmerColors}
          />
          {/* Label shimmer */}
          <ShimmerPlaceholder
            style={styles.labelShimmer}
            shimmerColors={ShimmerColors}
          />
          {/* Value shimmer */}
          <ShimmerPlaceholder
            style={styles.valueShimmer}
            shimmerColors={ShimmerColors}
          />
        </View>
      </View>
    </>
  );
};

export const AccountTwoIndicatorLoader = () => {
  return (
    <>
      <View style={styles.cardContainer}>
        {/* Icon shimmer */}
        <ShimmerPlaceholder
          style={styles.cardIconShimmer}
          shimmerColors={ShimmerColors}
        />
        <View style={styles.cardTextContainer}>
          {/* Header shimmer */}
          <ShimmerPlaceholder
            style={styles.cardHeaderShimmer}
            shimmerColors={ShimmerColors}
          />
          {/* Amount shimmer */}
          <ShimmerPlaceholder
            style={styles.cardAmountShimmer}
            shimmerColors={ShimmerColors}
          />
        </View>
      </View>
      <View style={styles.cardContainer}>
        {/* Icon shimmer */}
        <ShimmerPlaceholder
          style={styles.cardIconShimmer}
          shimmerColors={ShimmerColors}
        />
        <View style={styles.cardTextContainer}>
          {/* Header shimmer */}
          <ShimmerPlaceholder
            style={styles.cardHeaderShimmer}
            shimmerColors={ShimmerColors}
          />
          {/* Amount shimmer */}
          <ShimmerPlaceholder
            style={styles.cardAmountShimmer}
            shimmerColors={ShimmerColors}
          />
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  // AccountIndicator loader styles
  boxContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.55)',
  },
  canvas: {
    borderRadius: 8,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  contentContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconShimmer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E1E9EE',
    marginBottom: 8,
  },
  labelShimmer: {
    width: 60,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E1E9EE',
    marginBottom: 4,
  },
  valueShimmer: {
    width: 45,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#E1E9EE',
  },

  // AccountTwoIndicator loader styles
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    width: Dimensions.get('window').width / 2 - 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  cardIconShimmer: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#E1E9EE',
    marginRight: 7,
  },
  cardTextContainer: {
    flex: 1,
  },
  cardHeaderShimmer: {
    width: '80%',
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E1E9EE',
    marginBottom: 4,
  },
  cardAmountShimmer: {
    width: '50%',
    height: 16,
    borderRadius: 8,
    backgroundColor: '#E1E9EE',
  },
});

export default AccountIndicatorLoader;
