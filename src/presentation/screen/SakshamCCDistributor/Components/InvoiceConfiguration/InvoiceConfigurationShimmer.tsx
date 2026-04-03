import React from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const InvoiceConfigurationShimmer = () => {
  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={{ flex: 1, padding: 10 }}
        contentContainerStyle={{ paddingBottom: 30 }}>
        {/* Header Card */}
        <CustomCards>
          <LinearGradient
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            style={styles.headerGradientLinear}>
            <View style={styles.headerGradient}>
              <ShimmerPlaceholder
                style={styles.headerTitle}
                shimmerColors={ShimmerHeaderColors}
              />
            </View>
          </LinearGradient>
          <View style={{ padding: 16 }}>
            {/* Label above dropdown */}
            <ShimmerPlaceholder
              style={styles.dropdownLabel}
              shimmerColors={ShimmerColors}
            />
            {/* Dropdown shimmer */}
            <ShimmerPlaceholder
              style={styles.dropdown}
              shimmerColors={ShimmerColors}
            />
            {/* Series and Start Number inputs (simulate ApplicationInvoiceYN === 'Y') */}
            <ShimmerPlaceholder
              style={styles.input}
              shimmerColors={ShimmerColors}
            />
            <ShimmerPlaceholder
              style={styles.input}
              shimmerColors={ShimmerColors}
            />
          </View>
        </CustomCards>
        <View style={styles.cardGap} />
        {/* Logo Card (simulate ApplicationInvoiceYN === 'Y') */}
        <CustomCards>
          <LinearGradient
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            style={styles.logoHeaderGradientLinear}>
            <View style={styles.logoHeaderGradient}>
              <ShimmerPlaceholder
                style={styles.logoHeaderTitle}
                shimmerColors={ShimmerHeaderColors}
              />
              <ShimmerPlaceholder
                style={styles.logoUploadBtn}
                shimmerColors={ShimmerHeaderColors}
              />
            </View>
          </LinearGradient>
          <View style={styles.logoContainer}>
            <ShimmerPlaceholder
              style={styles.logoImage}
              shimmerColors={ShimmerColors}
            />
          </View>
        </CustomCards>
        <View style={styles.cardGap} />
        {/* Payment Term Info Text */}
        <View style={{ marginBottom: 6, marginLeft: 2 }}>
          <ShimmerPlaceholder
            style={styles.paymentTermInfo}
            shimmerColors={ShimmerColors}
          />
        </View>
        {/* Retailer Cards List */}
        {[0, 1, 2].map(idx => (
          <View style={{ marginBottom: 10 }} key={idx}>
            <CustomCards>
              <LinearGradient
                colors={[
                  Colors.primary_shades_bg_3,
                  Colors.primary_shades_bg_5,
                ]}
                style={styles.retailerHeaderGradientLinear}>
                <View style={styles.retailerHeaderGradient}>
                  <ShimmerPlaceholder
                    style={styles.retailerHeaderTitle}
                    shimmerColors={ShimmerHeaderColors}
                  />
                </View>
              </LinearGradient>
              <View style={{ padding: 16, marginTop: 4 }}>
                {/* Payment Term Input */}
                <View style={{ marginBottom: 8 }}>
                  <ShimmerPlaceholder
                    style={styles.input}
                    shimmerColors={ShimmerColors}
                  />
                </View>
                {/* Auto Approve Checkbox and Label */}
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 4,
                  }}>
                  <ShimmerPlaceholder
                    style={styles.checkbox}
                    shimmerColors={ShimmerColors}
                  />
                  <ShimmerPlaceholder
                    style={styles.checkboxLabel}
                    shimmerColors={ShimmerColors}
                  />
                </View>
                {/* Auto Approval Upto Input (only for first card, simulate AutoApproveYN === 'Y') */}
                {idx === 0 && (
                  <View style={{ marginTop: 8 }}>
                    <ShimmerPlaceholder
                      style={styles.input}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                )}
              </View>
            </CustomCards>
          </View>
        ))}
        <View style={{ height: 16 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  headerGradient: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    minHeight: 32,
    justifyContent: 'center',
    flex: 1,
  },
  headerGradientLinear: {
    borderRadius: 8,
  },
  headerTitle: {
    height: 18,
    width: 120,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  dropdownLabel: {
    height: 12,
    width: 160,
    borderRadius: 4,
    marginBottom: 8,
  },
  dropdown: {
    height: 43,
    borderRadius: 5,
    marginBottom: 12,
    width: '100%',
  },
  input: {
    height: 38,
    borderRadius: 5,
    marginBottom: 12,
    width: '100%',
  },
  cardGap: {
    marginBottom: 16,
  },
  logoHeaderGradient: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    minHeight: 32,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logoHeaderGradientLinear: {
    borderRadius: 8,
  },
  logoHeaderTitle: {
    height: 16,
    width: 60,
    borderRadius: 6,
    flex: 1,
  },
  logoUploadBtn: {
    height: 24,
    width: 70,
    borderRadius: 6,
    marginLeft: 16,
  },
  logoContainer: {
    padding: 16,
    marginTop: 8,
    alignItems: 'center',
    width: '100%',
    position: 'relative',
  },
  logoImage: {
    width: 75,
    height: 75,
    borderRadius: 10,
  },
  paymentTermInfo: {
    height: 10,
    width: 120,
    borderRadius: 4,
    marginBottom: 4,
  },
  retailerHeaderGradient: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    minHeight: 32,
    justifyContent: 'center',
    flex: 1,
  },
  retailerHeaderGradientLinear: {
    borderRadius: 8,
  },
  retailerHeaderTitle: {
    height: 16,
    width: 180,
    borderRadius: 6,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    marginRight: 8,
  },
  checkboxLabel: {
    height: 14,
    width: 110,
    borderRadius: 4,
  },
});

export default InvoiceConfigurationShimmer;
