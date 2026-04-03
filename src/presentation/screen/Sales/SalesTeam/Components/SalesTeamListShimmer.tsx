import React from 'react';
import {StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';
import {ShimmerColors} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

interface SalesTeamListShimmerProps {
  items?: number;
}

const SalesTeamListShimmer: React.FC<SalesTeamListShimmerProps> = ({
  items = 7,
}) => {
  return (
    <View style={styles.wrapper}>
      {Array.from({length: items}).map((_, index) => (
        <View key={index} style={styles.cardWrapper}>
          <CustomCards>
            <View style={styles.cardRow}>
              <ShimmerPlaceholder
                style={styles.avatarShimmer}
                shimmerColors={ShimmerColors}
              />

              <View style={styles.contentShimmer}>
                <ShimmerPlaceholder
                  style={styles.titleShimmer}
                  shimmerColors={ShimmerColors}
                />
                <View style={{height: 8}} />
                <ShimmerPlaceholder
                  style={styles.subtitleShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>

              <ShimmerPlaceholder
                style={styles.iconShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
          </CustomCards>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 10,
    paddingTop: 20,
  },
  cardWrapper: {
    marginBottom: 10,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  avatarShimmer: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  contentShimmer: {
    flex: 1,
    marginLeft: 12,
  },
  titleShimmer: {
    width: '60%',
    height: 14,
    borderRadius: 6,
  },
  subtitleShimmer: {
    width: '40%',
    height: 12,
    borderRadius: 6,
  },
  iconShimmer: {
    width: 26,
    height: 26,
    borderRadius: 13,
  },
});

export default SalesTeamListShimmer;
