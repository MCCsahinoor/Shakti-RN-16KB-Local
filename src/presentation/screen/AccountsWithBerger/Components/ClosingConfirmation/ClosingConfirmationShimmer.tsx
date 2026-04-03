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

// As On Section Shimmer
export const AsOnShimmer = () => (
  <View style={closingShimmerStyles.asOnShimmerContainer}>
    <ShimmerPlaceholder
      style={closingShimmerStyles.asOnShimmerText}
      shimmerColors={ShimmerColors}
    />
  </View>
);

// Header Section Shimmer
export const HeaderShimmer = () => (
  <View style={closingShimmerStyles.shimmerHeader}>
    <View style={closingShimmerStyles.shimmerDealerContainer}>
      <ShimmerPlaceholder
        style={closingShimmerStyles.shimmerIcon}
        shimmerColors={ShimmerHeaderColors}
      />
      <ShimmerPlaceholder
        style={closingShimmerStyles.shimmerDealerName}
        shimmerColors={ShimmerHeaderColors}
      />
    </View>
    <ShimmerPlaceholder
      style={closingShimmerStyles.shimmerDownloadButton}
      shimmerColors={ShimmerHeaderColors}
    />
  </View>
);

// Approval Level Section Shimmer
export const ApprovalLevelShimmer = () => (
  <View style={closingShimmerStyles.shimmerApprovalLevel}>
    <ShimmerPlaceholder
      style={closingShimmerStyles.shimmerDropdown}
      shimmerColors={ShimmerColors}
    />
  </View>
);

// Balance Grid Section Shimmer
export const BalanceGridShimmer = () => (
  <View style={closingShimmerStyles.shimmerBalanceGrid}>
    <View style={closingShimmerStyles.shimmerBalanceRow}>
      <View
        style={[
          closingShimmerStyles.shimmerBalanceItem,
          closingShimmerStyles.shimmerOpeningBox,
        ]}>
        <ShimmerPlaceholder
          style={closingShimmerStyles.shimmerBalanceValue}
          shimmerColors={ShimmerColors}
        />
        <ShimmerPlaceholder
          style={closingShimmerStyles.shimmerBalanceLabel}
          shimmerColors={ShimmerColors}
        />
      </View>
      <View
        style={[
          closingShimmerStyles.shimmerBalanceItem,
          closingShimmerStyles.shimmerClosingBox,
        ]}>
        <ShimmerPlaceholder
          style={closingShimmerStyles.shimmerBalanceValue}
          shimmerColors={ShimmerColors}
        />
        <ShimmerPlaceholder
          style={closingShimmerStyles.shimmerBalanceLabel}
          shimmerColors={ShimmerColors}
        />
      </View>
    </View>
    <View style={closingShimmerStyles.shimmerBalanceRow}>
      <View
        style={[
          closingShimmerStyles.shimmerBalanceItem,
          closingShimmerStyles.shimmerCrBox,
        ]}>
        <ShimmerPlaceholder
          style={closingShimmerStyles.shimmerBalanceValue}
          shimmerColors={ShimmerColors}
        />
        <ShimmerPlaceholder
          style={closingShimmerStyles.shimmerBalanceLabel}
          shimmerColors={ShimmerColors}
        />
      </View>
      <View
        style={[
          closingShimmerStyles.shimmerBalanceItem,
          closingShimmerStyles.shimmerDrBox,
        ]}>
        <ShimmerPlaceholder
          style={closingShimmerStyles.shimmerBalanceValue}
          shimmerColors={ShimmerColors}
        />
        <ShimmerPlaceholder
          style={closingShimmerStyles.shimmerBalanceLabel}
          shimmerColors={ShimmerColors}
        />
      </View>
    </View>
  </View>
);

// Confirmation Section Shimmer
export const ConfirmationSectionShimmer = () => (
  <View style={closingShimmerStyles.shimmerConfirmationSection}>
    <View style={closingShimmerStyles.shimmerCheckboxItem}>
      <ShimmerPlaceholder
        style={closingShimmerStyles.shimmerCheckbox}
        shimmerColors={ShimmerColors}
      />
      <ShimmerPlaceholder
        style={closingShimmerStyles.shimmerCheckboxText}
        shimmerColors={ShimmerColors}
      />
    </View>
    <View style={closingShimmerStyles.shimmerCheckboxItem}>
      <ShimmerPlaceholder
        style={closingShimmerStyles.shimmerCheckbox}
        shimmerColors={ShimmerColors}
      />
      <ShimmerPlaceholder
        style={closingShimmerStyles.shimmerCheckboxText}
        shimmerColors={ShimmerColors}
      />
    </View>
  </View>
);

// Button Section Shimmer
export const ButtonShimmer = () => (
  <View style={closingShimmerStyles.shimmerButton}>
    <ShimmerPlaceholder
      style={closingShimmerStyles.shimmerButtonText}
      shimmerColors={ShimmerHeaderColors}
    />
  </View>
);

// Main Shimmer Component
const ClosingConfirmationShimmer = ({
  showAsOnShimmer,
}: {
  showAsOnShimmer: boolean;
}) => {
  return (
    <View style={closingShimmerStyles.wrapper}>
      {showAsOnShimmer && <AsOnShimmer />}
      <CustomCards style={closingShimmerStyles.shimmerContainer}>
        <LinearGradient
          style={{borderRadius: 8}}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <HeaderShimmer />
        </LinearGradient>
        <ApprovalLevelShimmer />
        <View style={closingShimmerStyles.divider} />
        <BalanceGridShimmer />
        <ConfirmationSectionShimmer />
        <ButtonShimmer />
      </CustomCards>
    </View>
  );
};

export const closingShimmerStyles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },
  asOnShimmerContainer: {
    backgroundColor: Colors.primary_tints_bg_10,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  asOnShimmerText: {
    height: 16,
    width: '60%',
    borderRadius: 8,
  },
  shimmerContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 10,
    padding: 0,
    elevation: 4,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  shimmerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    padding: 8,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    alignItems: 'center',
  },
  shimmerDealerContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  shimmerIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  shimmerDealerName: {
    width: '60%',
    height: 18,
    borderRadius: 4,
  },
  shimmerDownloadButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  shimmerApprovalLevel: {
    padding: 6,
    backgroundColor: Colors.primary_tints_bg_10 + '20',
  },
  shimmerDropdown: {
    width: '100%',
    height: 40,
    borderRadius: 6,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.textColor + '15',
    marginVertical: 6,
  },
  shimmerBalanceGrid: {
    gap: 6,
    marginVertical: 6,
    marginHorizontal: 8,
  },
  shimmerBalanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  shimmerBalanceItem: {
    flex: 1,
    alignItems: 'center',
    padding: 6,
    borderRadius: 6,
    backgroundColor: Colors.full_white,
    borderWidth: 1.5,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  shimmerOpeningBox: {
    borderColor: Colors.primary_shades_bg_3,
    backgroundColor: Colors.primary_shades_bg_3 + '10',
  },
  shimmerClosingBox: {
    borderColor: Colors.primary_shades_bg_3,
    backgroundColor: Colors.primary_shades_bg_3 + '10',
  },
  shimmerCrBox: {
    borderColor: Colors.color_medium_green,
    backgroundColor: Colors.color_green + '10',
  },
  shimmerDrBox: {
    borderColor: Colors.color_yellow,
    backgroundColor: Colors.color_yellow + '10',
  },
  shimmerBalanceValue: {
    width: '70%',
    height: 16,
    borderRadius: 4,
  },
  shimmerBalanceLabel: {
    width: '50%',
    height: 12,
    borderRadius: 4,
    marginTop: 8,
  },
  shimmerConfirmationSection: {
    padding: 10,
    backgroundColor: Colors.primary_tints_bg_10 + '10',
  },
  shimmerCheckboxItem: {
    marginBottom: 10,
    backgroundColor: Colors.full_white,
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  shimmerCheckbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    marginRight: 8,
    marginTop: 2,
  },
  shimmerCheckboxText: {
    flex: 1,
    height: 36,
    borderRadius: 4,
  },
  shimmerReasonInput: {
    marginTop: 10,
  },
  shimmerInputField: {
    width: '100%',
    height: 60,
    borderRadius: 6,
  },
  shimmerButton: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    backgroundColor: Colors.GreenColor,
  },
  shimmerButtonText: {
    width: 80,
    height: 16,
    borderRadius: 4,
  },
});

export default ClosingConfirmationShimmer;
