import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import {
  closingShimmerStyles,
  HeaderShimmer,
} from './ClosingConfirmationShimmer';
import {ApprovalLevelShimmer} from './ClosingConfirmationShimmer';
import {BalanceGridShimmer} from './ClosingConfirmationShimmer';
import {ConfirmationSectionShimmer} from './ClosingConfirmationShimmer';

const ClosingHistoryShimmer = () => {
  return (
    <View style={closingShimmerStyles.wrapper}>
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
      </CustomCards>
    </View>
  );
};

export default ClosingHistoryShimmer;
