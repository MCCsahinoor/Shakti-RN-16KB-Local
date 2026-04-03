import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SakshamUnservicedOrderListItemShimmer = () => {
  return (
    <View style={styles.cardWrapper}>
      <CustomCards>
        <View style={styles.row}>
          <ShimmerPlaceholder
            style={styles.iconShimmer}
            shimmerColors={ShimmerColors}
          />
          <View style={{flex: 1}}>
            <ShimmerPlaceholder
              style={styles.titleShimmer}
              shimmerColors={ShimmerColors}
            />
            <View style={styles.dateRow}>
              <ShimmerPlaceholder
                style={styles.dateIconShimmer}
                shimmerColors={[
                  Colors.primary_shades_bg_2 + '40',
                  Colors.primary_shades_bg_2 + '80',
                  Colors.primary_shades_bg_2 + '40',
                ]}
              />
              <ShimmerPlaceholder
                style={styles.dateTextShimmer}
                shimmerColors={[
                  Colors.primary_shades_bg_2 + '40',
                  Colors.primary_shades_bg_2 + '80',
                  Colors.primary_shades_bg_2 + '40',
                ]}
              />
            </View>
          </View>
          <ShimmerPlaceholder
            style={styles.arrowShimmer}
            shimmerColors={ShimmerColors}
          />
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  cardWrapper: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  iconShimmer: {
    borderRadius: 20,
    width: 40,
    height: 40,
    marginRight: 12,
  },
  titleShimmer: {
    height: 16,
    width: 120,
    borderRadius: 4,
    marginBottom: 8,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateIconShimmer: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 4,
  },
  dateTextShimmer: {
    height: 13,
    width: 60,
    borderRadius: 4,
  },
  arrowShimmer: {
    width: 22,
    height: 22,
    borderRadius: 11,
    marginLeft: 10,
  },
});

export default SakshamUnservicedOrderListItemShimmer;
