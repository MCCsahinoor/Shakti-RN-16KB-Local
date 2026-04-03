import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const MultiUserListShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.shimmerContainer}>
        <View style={styles.contentContainer}>
          <View style={styles.leftContent}>
            {/* User Info Section */}
            <View style={styles.userInfoRow}>
              <ShimmerPlaceholder
                style={styles.shimmerAvatar}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerName}
                shimmerColors={ShimmerColors}
              />
            </View>

            {/* Contact Section */}
            <View style={styles.contactSection}>
              {/* Email Row */}
              <View style={styles.contactRow}>
                <ShimmerPlaceholder
                  style={styles.shimmerIconContainer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.shimmerEmail}
                  shimmerColors={ShimmerColors}
                />
              </View>

              {/* Phone Row */}
              <View style={styles.contactRow}>
                <ShimmerPlaceholder
                  style={styles.shimmerIconContainer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.shimmerPhone}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
          </View>

          {/* Action Container */}
          <View style={styles.actionContainer}>
            <ShimmerPlaceholder
              style={styles.shimmerArrow}
              shimmerColors={ShimmerColors}
            />
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 8,
  },
  shimmerContainer: {
    borderRadius: 12,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 4,
    backgroundColor: Colors.full_white,
    borderWidth: 0.5,
    borderColor: Colors.primary_tints_bg_9,
  },
  contentContainer: {
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  leftContent: {
    flex: 1,
    marginRight: 12,
  },
  userInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  shimmerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  shimmerName: {
    flex: 1,
    height: 16,
    borderRadius: 4,
  },
  contactSection: {
    gap: 6,
    paddingLeft: 2,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  shimmerIconContainer: {
    width: 20,
    height: 20,
    borderRadius: 5,
  },
  shimmerEmail: {
    flex: 1,
    height: 12,
    borderRadius: 4,
  },
  shimmerPhone: {
    flex: 1,
    height: 12,
    borderRadius: 4,
  },
  actionContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 2,
  },
  shimmerArrow: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
});

export default MultiUserListShimmer;
