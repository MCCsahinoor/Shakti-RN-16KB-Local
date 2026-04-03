import React from 'react';
import {StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import CustomCards from '../../components/CustomCards';
import {Colors, ShimmerColors} from '../../theme/theme';

type SummaryCardShimmerProps = {
  isLastInvoice: boolean;
};

const SummaryCardShimmer = ({isLastInvoice}: SummaryCardShimmerProps) => {
  const rows = isLastInvoice ? 3 : 1;

  return (
    <View style={styles.wrapper}>
      <CustomCards>
        <View style={styles.content}>
          <View style={{flex: 1, padding: 8}}>
            <View style={{paddingTop: 8}}>
              {Array.from({length: rows}).map((_, index) => (
                <View style={styles.row} key={index}>
                  <View style={styles.labelContainer}>
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.iconShimmer}
                    />
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.labelShimmer}
                    />
                  </View>
                  <ShimmerPlaceholder
                    LinearGradient={LinearGradient}
                    shimmerColors={ShimmerColors}
                    style={styles.valueShimmer}
                  />
                </View>
              ))}
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingTop: 7,
    paddingHorizontal: 7,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 6,
    backgroundColor: Colors.primary_tints_bg_10,
  },
  labelShimmer: {
    width: 120,
    height: 12,
    borderRadius: 4,
    backgroundColor: Colors.primary_tints_bg_10,
  },
  valueShimmer: {
    width: 80,
    height: 12,
    borderRadius: 4,
    backgroundColor: Colors.primary_tints_bg_10,
  },
  cardImageShimmer: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 10,
    backgroundColor: Colors.primary_tints_bg_10,
  },
});

export default SummaryCardShimmer;
