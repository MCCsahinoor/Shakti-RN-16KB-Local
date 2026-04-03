import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

interface UrbanSiteApprovalShimmerProps {
  count?: number;
}

const UrbanSiteApprovalShimmer: React.FC<UrbanSiteApprovalShimmerProps> = ({
  count = 3,
}) => {
  return (
    <>
      {Array(count)
        .fill(0)
        .map((_, index) => (
          <View key={`shimmer-${index}`} style={styles.cardWrapper}>
            <CustomCards>
              <View style={styles.cardBody}>
                {/* Header Section with Gradient */}
                <LinearGradient
                  colors={[
                    Colors.primary_shades_bg_3,
                    Colors.primary_shades_bg_5,
                  ]}
                  style={styles.headerGradient}>
                  <View style={styles.headerSection}>
                    {/* Project Site Name with Status Badge */}
                    <View style={styles.siteNameSection}>
                      <View style={styles.siteNameRow}>
                        <ShimmerPlaceholder
                          style={styles.siteNameShimmer}
                          shimmerColors={ShimmerHeaderColors}
                        />
                        <ShimmerPlaceholder
                          style={styles.statusBadgeShimmer}
                          shimmerColors={ShimmerHeaderColors}
                        />
                      </View>
                    </View>
                  </View>
                </LinearGradient>

                {/* Details Section */}
                <View style={styles.detailsSection}>
                  {/* Detail Rows */}
                  {Array(4)
                    .fill(0)
                    .map((_, idx) => (
                      <View key={`detail-${idx}`} style={styles.detailRow}>
                        <ShimmerPlaceholder
                          style={styles.iconShimmer}
                          shimmerColors={ShimmerColors}
                        />
                        <ShimmerPlaceholder
                          style={styles.labelShimmer}
                          shimmerColors={ShimmerColors}
                        />
                        <ShimmerPlaceholder
                          style={styles.valueShimmer}
                          shimmerColors={ShimmerColors}
                        />
                      </View>
                    ))}

                  {/* Contractor Row with Chips */}
                  <View style={styles.detailRow}>
                    <ShimmerPlaceholder
                      style={styles.iconShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.labelShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <View style={styles.contractorChipsContainer}>
                      <ShimmerPlaceholder
                        style={styles.contractorChipShimmer}
                        shimmerColors={ShimmerColors}
                      />
                      <ShimmerPlaceholder
                        style={styles.contractorChipShimmer}
                        shimmerColors={ShimmerColors}
                      />
                      <ShimmerPlaceholder
                        style={styles.contractorChipShimmer}
                        shimmerColors={ShimmerColors}
                      />
                    </View>
                  </View>

                  {/* Project Values Row */}
                  <View style={styles.valueRow}>
                    <View style={styles.valueItem}>
                      <ShimmerPlaceholder
                        style={styles.valueLabelShimmer}
                        shimmerColors={ShimmerColors}
                      />
                      <ShimmerPlaceholder
                        style={styles.valueTextShimmer}
                        shimmerColors={ShimmerColors}
                      />
                    </View>
                    <View style={styles.valueItem}>
                      <ShimmerPlaceholder
                        style={styles.valueLabelShimmer}
                        shimmerColors={ShimmerColors}
                      />
                      <ShimmerPlaceholder
                        style={styles.valueTextShimmer}
                        shimmerColors={ShimmerColors}
                      />
                    </View>
                  </View>
                </View>

                {/* Accordion - Requirements */}
                <View style={styles.accordion}>
                  <View style={styles.accordionHeader}>
                    <ShimmerPlaceholder
                      style={styles.accordionTitleShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.accordionIconShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtonsContainer}>
                  <View style={styles.actionButtonWrapper}>
                    <ShimmerPlaceholder
                      style={styles.buttonShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                  <View style={styles.actionButtonWrapper}>
                    <ShimmerPlaceholder
                      style={styles.buttonShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                </View>
              </View>
            </CustomCards>
          </View>
        ))}
    </>
  );
};

const styles = StyleSheet.create({
  cardWrapper: {
    marginBottom: 12,
  },
  cardBody: {
    overflow: 'hidden',
  },
  headerGradient: {
    borderRadius: 8,
  },
  headerSection: {
    gap: 8,
    padding: 10,
  },
  siteNameSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  siteNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  siteNameShimmer: {
    height: 14,
    flex: 1,
    borderRadius: 4,
  },
  statusBadgeShimmer: {
    height: 22,
    width: 70,
    borderRadius: 100,
  },
  detailsSection: {
    padding: 5,
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 2,
    gap: 6,
  },
  iconShimmer: {
    width: 20,
    height: 20,
    borderRadius: 4,
  },
  labelShimmer: {
    width: 70,
    height: 14,
    borderRadius: 4,
  },
  valueShimmer: {
    flex: 1,
    height: 14,
    borderRadius: 4,
  },
  valueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.primary_tints_bg_10,
    gap: 8,
  },
  valueItem: {
    flex: 1,
    backgroundColor: Colors.primary_tints_bg_10,
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
  },
  valueLabelShimmer: {
    width: '60%',
    height: 12,
    borderRadius: 4,
    marginBottom: 4,
  },
  valueTextShimmer: {
    width: '80%',
    height: 16,
    borderRadius: 4,
  },
  contractorChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    flex: 1,
    alignItems: 'center',
  },
  contractorChipShimmer: {
    height: 20,
    width: 65,
    borderRadius: 12,
  },
  accordion: {
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
    borderRadius: 8,
    marginBottom: 8,
    marginHorizontal: 5,
    overflow: 'hidden',
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: Colors.primary_tints_bg_10,
  },
  accordionTitleShimmer: {
    width: 100,
    height: 12,
    borderRadius: 4,
  },
  accordionIconShimmer: {
    width: 12,
    height: 12,
    borderRadius: 4,
  },
  accordionContent: {
    padding: 12,
    backgroundColor: Colors.full_white,
    gap: 6,
  },
  requirementRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: Colors.primary_tints_bg_10,
    borderRadius: 5,
    marginBottom: 4,
  },
  requirementLabelShimmer: {
    flex: 1,
    height: 12,
    borderRadius: 4,
  },
  requirementValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  valueBadgeShimmer: {
    height: 20,
    width: 50,
    borderRadius: 8,
  },
  checkIconShimmer: {
    width: 14,
    height: 14,
    borderRadius: 4,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    gap: 5,
    overflow: 'hidden',
  },
  actionButtonWrapper: {
    flex: 1,
  },
  buttonShimmer: {
    height: 44,
    width: '100%',
    borderRadius: 8,
  },
});

export default UrbanSiteApprovalShimmer;
