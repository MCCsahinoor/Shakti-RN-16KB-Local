import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

// Header Section Shimmer
const HeaderShimmer = () => (
  <View style={styles.shimmerHeader}>
    <ShimmerPlaceholder
      style={styles.shimmerPeriod}
      shimmerColors={ShimmerHeaderColors}
    />
    <ShimmerPlaceholder
      style={styles.shimmerRefund}
      shimmerColors={ShimmerHeaderColors}
    />
    <ShimmerPlaceholder
      style={styles.shimmerStatus}
      shimmerColors={ShimmerHeaderColors}
    />
  </View>
);

// Details Grid Section Shimmer
const DetailsGridShimmer = () => (
  <View style={styles.shimmerDetailsGrid}>
    {[1, 2, 3, 4].map((_, index) => (
      <View key={index} style={styles.shimmerDetailItem}>
        <ShimmerPlaceholder
          style={styles.shimmerIcon}
          shimmerColors={ShimmerColors}
        />
        <View style={styles.shimmerTextContainer}>
          <ShimmerPlaceholder
            style={styles.shimmerLabel}
            shimmerColors={ShimmerColors}
          />
          <ShimmerPlaceholder
            style={styles.shimmerValue}
            shimmerColors={ShimmerColors}
          />
        </View>
      </View>
    ))}
  </View>
);

// Volume Box Section Shimmer
const VolumeBoxShimmer = () => (
  <View style={styles.shimmerVolumeContainer}>
    {[1, 2, 3].map((_, boxIndex) => (
      <View
        key={boxIndex}
        style={[styles.shimmerVolumeBox, getBoxStyle(boxIndex)]}>
        <ShimmerPlaceholder
          style={styles.shimmerVolumeValue}
          shimmerColors={ShimmerColors}
        />
        <ShimmerPlaceholder
          style={styles.shimmerVolumeLabel}
          shimmerColors={ShimmerColors}
        />
      </View>
    ))}
  </View>
);

// Volume Section Shimmer
const VolumeSectionShimmer = () => (
  <>
    {[1, 2].map((_, index) => (
      <View key={index} style={styles.shimmerVolumeSection}>
        <View style={styles.shimmerTypeContainer}>
          <ShimmerPlaceholder
            style={styles.shimmerIcon}
            shimmerColors={ShimmerColors}
          />
          <ShimmerPlaceholder
            style={styles.shimmerTypeLabel}
            shimmerColors={ShimmerColors}
          />
        </View>
        <VolumeBoxShimmer />
      </View>
    ))}
  </>
);

const getBoxStyle = (index: number) => {
  switch (index) {
    case 0:
      return styles.box1;
    case 1:
      return styles.box2;
    case 2:
      return styles.box3;
    default:
      return styles.box1;
  }
};

// Main Shimmer Component
const BookingWiseCN85Shimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.shimmerContainer}>
        <LinearGradient
          style={{borderRadius: 8}}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <HeaderShimmer />
        </LinearGradient>
        <DetailsGridShimmer />
        <VolumeSectionShimmer />
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  shimmerContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 0,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  shimmerHeader: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    padding: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shimmerPeriod: {
    width: '40%',
    height: 16,
    borderRadius: 4,
  },
  shimmerRefund: {
    width: '30%',
    height: 20,
    borderRadius: 4,
  },
  shimmerStatus: {
    width: '20%',
    height: 16,
    borderRadius: 4,
  },
  shimmerDetailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
  },
  shimmerDetailItem: {
    flexDirection: 'row',
    width: '50%',
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  shimmerIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 6,
    marginTop: 2,
  },
  shimmerTextContainer: {
    flex: 1,
  },
  shimmerLabel: {
    width: '60%',
    height: 14,
    borderRadius: 4,
    marginBottom: 4,
  },
  shimmerValue: {
    width: '80%',
    height: 14,
    borderRadius: 4,
  },
  shimmerVolumeSection: {
    marginTop: 8,
    marginBottom: 4,
  },
  shimmerTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
    marginVertical: 5,
  },
  shimmerTypeLabel: {
    width: 100,
    height: 16,
    borderRadius: 4,
    marginLeft: 4,
  },
  shimmerVolumeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginVertical: 10,
    marginHorizontal: 8,
  },
  shimmerVolumeBox: {
    flex: 1,
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    backgroundColor: Colors.full_white,
    borderWidth: 1,
  },
  box1: {
    borderColor: Colors.textColor + '20',
    backgroundColor: Colors.full_white,
  },
  box2: {
    borderColor: Colors.textColor + '20',
    backgroundColor: Colors.full_white,
  },
  box3: {
    borderColor: Colors.textColor + '20',
    backgroundColor: Colors.full_white,
  },
  shimmerVolumeValue: {
    width: '70%',
    height: 16,
    borderRadius: 4,
  },
  shimmerVolumeLabel: {
    width: '50%',
    height: 12,
    borderRadius: 4,
    marginTop: 8,
  },
});

export default BookingWiseCN85Shimmer;
