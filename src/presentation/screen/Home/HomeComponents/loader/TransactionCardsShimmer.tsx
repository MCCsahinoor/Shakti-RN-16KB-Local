import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import SectionHeader from '../../../../components/Header/SectionHeader';
import { ShimmerColors } from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 32) / 2;

// Card colors to match the actual component
const cardColors = [
  '#6366F1', // Invoice - Blue
  '#1D4ED8', // Credit Notes (Scheme) - Dark Blue
  '#2563EB', // Credit Notes (Other) - Royal Blue
  '#3B82F6', // Debit Notes - Sky Blue
  '#3B82F6', // Payments - Cyan Blue
  '#6366F1', // Cheque Bounces - Teal Blue 
];

// Utility: Generate a second gradient color by adjusting brightness
const getGradientPair = (baseColor: string): string[] => {
  const lighten = (color: string, percent: number): string => {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min(255, (num >> 16) + amt);
    const G = Math.min(255, ((num >> 8) & 0x00ff) + amt);
    const B = Math.min(255, (num & 0x0000ff) + amt);
    return `#${((R << 16) | (G << 8) | B).toString(16).padStart(6, '0')}`;
  };
  return [lighten(baseColor, 20), baseColor];
};

const TransactionCardsShimmer = () => {
  return (
    <>
      <SectionHeader title="Transaction Summary" />

      {/* Shimmer Switch Box Container */}
      <View style={styles.transactionSummaryContainer}>
        <View style={styles.switchBox}>
          {[1, 2, 3].map((_, index) => (
            <View key={index} style={{ flex: 1, gap: 4 }}>
              <ShimmerPlaceholder
                style={styles.switchOptionShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
          ))}
        </View>
      </View>

      {/* Card Shimmers */}
      <View style={styles.transactionSummaryCardsContainer}>
        {Array.from({ length: 6 }).map((_, index) => (
          <LinearGradient
            key={index}
            colors={getGradientPair(cardColors[index % 6])}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.transactionSummaryCard, { width: CARD_WIDTH }]}>
            <View style={styles.cardContent}>
              <View>
                <ShimmerPlaceholder
                  style={styles.transactionSummaryValue}
                  shimmerColors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
                />
                <ShimmerPlaceholder
                  style={styles.transactionSummaryLabel}
                  shimmerColors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
                />
              </View>
              <ShimmerPlaceholder
                style={styles.transactionSummaryButton}
                shimmerColors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
              />
            </View>
          </LinearGradient>
        ))}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  transactionSummaryContainer: {
    width: '100%',
    zIndex: 100,
    paddingHorizontal: 8,
    paddingBottom: 10,
  },
  switchBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 4,
    elevation: 4,
    shadowColor: '#c0c0c0',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
  },
  switchOptionShimmer: {
    width: (Dimensions.get('window').width - 8 * 2 - 2 * 2 - 8) / 3,
    height: 35,
    borderRadius: 10,
  },
  transactionSummaryCardsContainer: {
    paddingHorizontal: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  transactionSummaryCard: {
    width: 'auto',
    borderRadius: 8,
    marginBottom: 10,
    justifyContent: 'space-between',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardContent: {
    padding: 10,
  },
  transactionSummaryValue: {
    width: 60,
    height: 18,
    borderRadius: 6,
  },
  transactionSummaryLabel: {
    width: 120,
    height: 12,
    borderRadius: 4,
    marginTop: 2,
  },
  transactionSummaryButton: {
    width: 80,
    height: 20,
    borderRadius: 100,
    alignSelf: 'flex-end',
    marginTop: 5,
  },
});

export default TransactionCardsShimmer;
