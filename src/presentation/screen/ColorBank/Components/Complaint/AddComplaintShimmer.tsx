import React from 'react';
import {View, StyleSheet} from 'react-native';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const AddComplaintShimmer = () => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.scrollView}>
        <View style={styles.wrapper}>
          <CustomCards style={styles.container}>
            <LinearGradient
              style={{borderRadius: 8}}
              colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
              <View style={styles.headerContainer}>
                <View style={styles.idContainer}>
                  <ShimmerPlaceholder
                    style={styles.headerIconShimmer}
                    shimmerColors={ShimmerHeaderColors}
                  />
                  <ShimmerPlaceholder
                    style={styles.idTextShimmer}
                    shimmerColors={ShimmerHeaderColors}
                  />
                </View>
                <View style={styles.statusContainer}>
                  <ShimmerPlaceholder
                    style={styles.badgeShimmer}
                    shimmerColors={ShimmerHeaderColors}
                  />
                </View>
              </View>
            </LinearGradient>

            <View style={styles.contentContainer}>
              <View style={styles.detailsGrid}>
                {/* Depot */}
                <View style={styles.detailItem}>
                  <ShimmerPlaceholder
                    style={styles.detailIconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <View>
                    <ShimmerPlaceholder
                      style={styles.detailLabelShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.detailValueShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                </View>

                {/* Dealer */}
                <View style={[styles.detailItem, styles.fullWidth]}>
                  <ShimmerPlaceholder
                    style={styles.detailIconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <View>
                    <ShimmerPlaceholder
                      style={styles.detailLabelShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.detailValueShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                </View>

                {/* Contact Person */}
                <View style={styles.detailItem}>
                  <ShimmerPlaceholder
                    style={styles.detailIconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <View>
                    <ShimmerPlaceholder
                      style={styles.detailLabelShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.detailValueShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                </View>

                {/* Contact Phone */}
                <View style={styles.detailItem}>
                  <ShimmerPlaceholder
                    style={styles.detailIconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <View>
                    <ShimmerPlaceholder
                      style={styles.detailLabelShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.detailValueShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                </View>

                {/* Installation Date */}
                <View style={styles.detailItem}>
                  <ShimmerPlaceholder
                    style={styles.detailIconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <View>
                    <ShimmerPlaceholder
                      style={styles.detailLabelShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.detailValueShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                </View>

                {/* Installation Address */}
                <View style={[styles.detailItem, styles.fullWidth]}>
                  <ShimmerPlaceholder
                    style={styles.detailIconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <View>
                    <ShimmerPlaceholder
                      style={styles.detailLabelShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.detailValueShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                </View>
              </View>
            </View>
          </CustomCards>
        </View>

        {/* Form Shimmer */}
        <CustomCards style={styles.formContainer}>
          <View style={styles.contentContainer}>
            {/* Complaint Type Dropdown Shimmer */}
            <View style={styles.formElement}>
              <ShimmerPlaceholder
                style={styles.dropdownShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>

            {/* Sub Complaint Type Dropdown Shimmer */}
            <View style={styles.formElement}>
              <ShimmerPlaceholder
                style={styles.dropdownShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>

            {/* Nature of Complaints Input Shimmer */}
            <View style={styles.formElement}>
              <ShimmerPlaceholder
                style={styles.textAreaShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>

            {/* Submit Button Shimmer */}
            <ShimmerPlaceholder
              style={styles.buttonShimmer}
              shimmerColors={ShimmerColors}
            />
          </View>
        </CustomCards>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  scrollView: {
    flex: 1,
    padding: 10,
  },
  wrapper: {
    marginBottom: 16,
  },
  container: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 0,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    padding: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    alignItems: 'center',
  },
  idContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconShimmer: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 4,
  },
  idTextShimmer: {
    width: 120,
    height: 18,
    borderRadius: 4,
  },
  statusContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeShimmer: {
    width: 80,
    height: 24,
    borderRadius: 12,
  },
  contentContainer: {
    padding: 8,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '50%',
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  fullWidth: {
    width: '100%',
  },
  detailIconShimmer: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 5,
    marginTop: 2,
  },
  detailLabelShimmer: {
    width: 100,
    height: 16,
    borderRadius: 4,
    marginBottom: 4,
  },
  detailValueShimmer: {
    width: 120,
    height: 16,
    borderRadius: 4,
  },
  addressContainer: {
    flex: 1,
  },
  formContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 12,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  formElement: {
    marginBottom: 12,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  labelShimmer: {
    width: 120,
    height: 16,
    borderRadius: 4,
  },
  requiredStarShimmer: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 4,
  },
  dropdownShimmer: {
    width: '100%',
    height: 40,
    borderRadius: 4,
  },
  textAreaShimmer: {
    width: '100%',
    height: 80,
    borderRadius: 4,
  },
  buttonShimmer: {
    width: '100%',
    height: 44,
    borderRadius: 8,
    marginTop: 8,
  },
});

export default AddComplaintShimmer;
