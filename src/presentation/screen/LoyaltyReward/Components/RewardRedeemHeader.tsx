import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {Colors, Fonts, FontSize} from '../../../theme/theme';
import RewardRedeemHeaderShimmer from './RewardRedeemHeaderShimmer';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LottieView from 'lottie-react-native';

interface RewardRedeemHeaderProps {
  totalAvailablePoints: number;
  categories: string[];
  selectedCategory: string;
  onPressSelectedCategory: (category: string) => void;
  isLoading?: boolean;
}

const RewardRedeemHeader: React.FC<RewardRedeemHeaderProps> = ({
  totalAvailablePoints,
  categories,
  selectedCategory,
  onPressSelectedCategory,
  isLoading = false,
}) => {
  if (isLoading) {
    return <RewardRedeemHeaderShimmer />;
  }

  return (
    <View style={styles.fixedHeaderSection}>
      <LottieView
        autoPlay
        loop
        style={styles.lottieEffect}
        source={require('../../../assets/lotty/Rewardlighteffect.json')}
      />
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Available Reward Balance</Text>
        <View style={styles.totalPointsBadge}>
          <Ionicons
            name={'wallet-outline'}
            size={20}
            color={Colors.primary_shades_bg_5}
          />
          <Text style={styles.totalPointsBadgeText}>
            {totalAvailablePoints}
          </Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScrollView}
        contentContainerStyle={styles.categoryScrollContent}>
        {categories.map(category => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.categoryChipActive,
            ]}
            onPress={() => onPressSelectedCategory(category)}>
            <Text
              style={[
                styles.categoryChipText,
                selectedCategory === category && styles.categoryChipTextActive,
              ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  fixedHeaderSection: {
    backgroundColor: Colors.full_white,
    paddingHorizontal: 0,
    paddingTop: 12,
    paddingBottom: 0,
    borderBottomWidth: 1,
    borderBottomColor: Colors.color_light_gray + '50',
    overflow: 'hidden',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
  },
  totalPointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 15,
    paddingVertical: 3,
    borderRadius: 100,
    gap: 5,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
  },
  totalPointsBadgeText: {
    fontSize: 15,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.primary_shades_bg_5,
    lineHeight: 18,
  },
  categoryScrollView: {
    // marginBottom: 6,
  },
  categoryScrollContent: {
    paddingRight: 16,
    paddingLeft: 16,
    gap: 4,
    backgroundColor: Colors.primary_shades_bg_2 + '10',
    paddingTop: 8,
    paddingBottom: 8,
    width: '100%',
  },
  categoryChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: Colors.full_white,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '30',
    marginRight: 5,
    shadowColor: Colors.dark_black,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary_shades_bg_5,
    borderColor: Colors.primary_shades_bg_5,
  },
  categoryChipText: {
    fontSize: FontSize.extraSmallFontsSize + 2,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_5,
    lineHeight: 18,
    marginBottom: 0,
  },
  categoryChipTextActive: {
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  lottieEffect: {
    width: 250,
    height: 250,
    position: 'absolute',
    top: -100,
    right: -60,
  },
});

export default RewardRedeemHeader;
