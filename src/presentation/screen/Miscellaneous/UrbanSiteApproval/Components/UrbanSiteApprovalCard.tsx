import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import Icon from 'react-native-vector-icons/FontAwesome';
import IconMaterial from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import { UrbanSiteApprovalItem } from '../../../../../domain/entities/Miscellaneous/UrbanSiteApproval/UrbanSiteApprovalItem.entities';
import UrbanSiteLocationMapModal from './UrbanSiteLocationMapModal';

interface UrbanSiteApprovalCardProps {
  item: UrbanSiteApprovalItem;
  index: number;
  isExpanded: boolean;
  selectedType: string;
  onToggleRequirement: (index: number) => void;
  onAcceptReject: (
    action: 'accept' | 'reject',
    ulmId: number,
    projectValue: number,
    turnkeyContYn: string,
  ) => void;
}

const UrbanSiteApprovalCard: React.FC<UrbanSiteApprovalCardProps> = ({
  item,
  index,
  isExpanded,
  selectedType,
  onToggleRequirement,
  onAcceptReject,
}) => {
  const [isMapModalVisible, setIsMapModalVisible] = useState(false);

  return (
    <View style={styles.cardWrapper}>
      <CustomCards>
        <View style={styles.cardBody}>
          {/* Header Section with Gradient */}
          <LinearGradient
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            style={styles.headerGradient}>
            <View style={styles.headerSection}>
              {/* Project Site Name on Top */}
              <View style={styles.siteNameSection}>
                <IconMaterial
                  name="office-building-marker"
                  size={16}
                  color={Colors.full_white}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.siteLabel}>Site Name</Text>
                  <View style={styles.siteValueRow}>
                    <Text style={styles.siteNameValue} numberOfLines={1}>
                      {(item.RpsNameOfProjectSite || 'Abc') +
                        (item.UlmId ? ` (${item.UlmId || '--'})` : '')}
                    </Text>
                  </View>
                </View>
                {/* Status Badge */}
                <View
                  style={[
                    styles.statusBadge,
                    item.DealerApprvStatus === 'Approved' &&
                    styles.statusBadgeApproved,
                    item.DealerApprvStatus === 'Rejected' &&
                    styles.statusBadgeRejected,
                    item.DealerApprvStatus === 'Pending' &&
                    styles.statusBadgePending,
                  ]}>
                  <Text
                    style={[
                      styles.statusBadgeText,
                      item.DealerApprvStatus === 'Approved' &&
                      styles.statusBadgeTextApproved,
                      item.DealerApprvStatus === 'Rejected' &&
                      styles.statusBadgeTextRejected,
                      item.DealerApprvStatus === 'Pending' &&
                      styles.statusBadgeTextPending,
                    ]}>
                    {item.DealerApprvStatus || 'N/A'}
                  </Text>
                </View>
              </View>
            </View>
          </LinearGradient>

          {/* Details Section */}
          <View style={styles.detailsSection}>
            <View style={styles.detailRow}>
              <View style={styles.detailIconContainer}>
                <Icon
                  name="map-marker"
                  size={16}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <Text style={styles.detailLabel}>Location:</Text>
              {item.Latitude && item.Longitude && item.Accuracy ? (
                <TouchableOpacity
                  onPress={() => setIsMapModalVisible(true)}
                  activeOpacity={0.7}
                  style={{ flex: 1 }}>
                  <Text style={styles.detailValueClickable}>
                    {item.SiteAddressDetails}
                  </Text>
                </TouchableOpacity>
              ) : (
                <Text style={styles.detailValue}>
                  {item.SiteAddressDetails}
                </Text>
              )}
            </View>
            <View style={styles.detailRow}>
              <View style={styles.detailIconContainer}>
                <IconMaterial
                  name="account-arrow-right"
                  size={16}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <Text style={styles.detailLabel}>Referred By:</Text>
              <Text style={styles.detailValue}>{item.LeadSource || '--'}</Text>
            </View>
            <View style={styles.detailRow}>
              <View style={styles.detailIconContainer}>
                <Icon
                  name="lightbulb-o"
                  size={16}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <Text style={styles.detailLabel}>Associated Idea:</Text>
              <Text style={styles.detailValue}>{item.AssociatedIdea}</Text>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailIconContainer}>
                <IconMaterial
                  name="office-building"
                  size={16}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <Text style={styles.detailLabel}>Type:</Text>
              <Text style={styles.detailValue}>{item.TypeOfSite}</Text>
            </View>
            <View style={styles.detailRow}>
              <View style={styles.detailIconContainer}>
                <IconMaterial
                  name="account-hard-hat"
                  size={16}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <Text style={styles.detailLabel}>Contractor:</Text>
              <View style={styles.contractorChipsContainer}>
                {item.AssociatedContrName &&
                  item.AssociatedContrName.split('|').map(
                    (contractor, index) => (
                      <View key={index} style={styles.contractorChip}>
                        <Text style={styles.contractorChipText}>
                          {contractor.trim()}
                        </Text>
                      </View>
                    ),
                  )}
              </View>
            </View>
            {/* Project Values */}
            <View style={styles.valueRow}>
              <View style={styles.valueItem}>
                <View style={styles.valueHeader}>
                  <IconMaterial
                    name="cash-multiple"
                    size={16}
                    color={Colors.primary_shades_bg_5}
                  />
                  <Text style={styles.valueLabel}>Total Potential Value</Text>
                </View>
                <Text style={styles.valueText}>
                  ₹{item.UlmTotalProjectValue}L
                </Text>
              </View>
              <View style={styles.valueItem}>
                <View style={styles.valueHeader}>
                  <IconMaterial
                    name="cash-check"
                    size={16}
                    color={Colors.primary_shades_bg_5}
                  />
                  <Text style={styles.valueLabel}>TLV Value</Text>
                </View>
                <Text style={styles.valueText}>₹{item.DealerTlvVal}L</Text>
              </View>
            </View>
          </View>

          {/* Requirement Accordion */}
          <View style={styles.accordion}>
            <TouchableOpacity
              style={styles.accordionHeader}
              onPress={() => onToggleRequirement(index)}>
              <View style={styles.accordionTitleContainer}>
                <IconMaterial
                  name="clipboard-list-outline"
                  size={16}
                  color={Colors.primary_shades_bg_5}
                />
                <Text style={styles.accordionTitle}>Requirements</Text>
              </View>
              <Icon
                name={isExpanded ? 'chevron-up' : 'chevron-down'}
                size={14}
                color={Colors.primary_shades_bg_5}
              />
            </TouchableOpacity>

            {isExpanded && (
              <View style={styles.accordionContent}>
                {item.IntPaintingYn === 'Yes' && (
                  <View style={styles.requirementRow}>
                    <Text style={styles.requirementLabel}>
                      Int. Painting({item.IntBrand}):
                    </Text>
                    <View style={styles.requirementValueContainer}>
                      <View style={styles.valueBadge}>
                        <Text style={styles.valueBadgeText}>
                          {`₹${item.UlmIntPaintingValue}L`}
                        </Text>
                      </View>
                      <Icon name="check" size={14} color={Colors.GreenColor} />
                    </View>
                  </View>
                )}
                {item.ExtPaintingYn === 'Yes' && (
                  <View style={styles.requirementRow}>
                    <Text style={styles.requirementLabel}>
                      Ext. Painting({item.ExtBrand}):
                    </Text>
                    <View style={styles.requirementValueContainer}>
                      <View style={styles.valueBadge}>
                        <Text style={styles.valueBadgeText}>
                          {`₹${item.UlmExtPaintingValue}L`}
                        </Text>
                      </View>
                      <Icon name="check" size={14} color={Colors.GreenColor} />
                    </View>
                  </View>
                )}
                {item.UlmBathroomWfRequiredYn === 'Yes' && (
                  <View style={styles.requirementRow}>
                    <Text style={styles.requirementLabel}>
                      Bathroom waterproofing Required:
                    </Text>
                    <View style={styles.requirementValueContainer}>
                      <View style={styles.valueBadge}>
                        <Text style={styles.valueBadgeText}>
                          {`₹${item.UlmBathroomWfValue}L`}
                        </Text>
                      </View>
                      <Icon name="check" size={14} color={Colors.GreenColor} />
                    </View>
                  </View>
                )}
                {item.UlmTileAdhesiveYn === 'Yes' && (
                  <View style={styles.requirementRow}>
                    <Text style={styles.requirementLabel}>
                      Tile Adhesive Required:
                    </Text>
                    <View style={styles.requirementValueContainer}>
                      <View style={styles.valueBadge}>
                        <Text style={styles.valueBadgeText}>
                          {`₹${item.UlmTileAdhesiveValue}L`}
                        </Text>
                      </View>
                      <Icon name="check" size={14} color={Colors.GreenColor} />
                    </View>
                  </View>
                )}
                {item.UlmTileGroutYn === 'Yes' && (
                  <View style={styles.requirementRow}>
                    <Text style={styles.requirementLabel}>
                      Tile Grout Required:
                    </Text>
                    <View style={styles.requirementValueContainer}>
                      <View style={styles.valueBadge}>
                        <Text style={styles.valueBadgeText}>
                          {`₹${item.UlmTileGroutValue}L`}
                        </Text>
                      </View>
                      <Icon name="check" size={14} color={Colors.GreenColor} />
                    </View>
                  </View>
                )}
                {item.UlmFoundationDpcRequiredYn === 'Yes' && (
                  <View style={styles.requirementRow}>
                    <Text style={styles.requirementLabel}>
                      Foundation DPC Required:
                    </Text>
                    <View style={styles.requirementValueContainer}>
                      <View style={styles.valueBadge}>
                        <Text style={styles.valueBadgeText}>
                          {`₹${item.UlmFoundationDpcValue}L`}
                        </Text>
                      </View>
                      <Icon name="check" size={14} color={Colors.GreenColor} />
                    </View>
                  </View>
                )}
                {item.UlmBasementYn === 'Yes' && (
                  <View style={styles.requirementRow}>
                    <Text style={styles.requirementLabel}>
                      Basement Required:
                    </Text>
                    <View style={styles.requirementValueContainer}>
                      <View style={styles.valueBadge}>
                        <Text style={styles.valueBadgeText}>
                          {`₹${item.UlmBasementDpcValue}L`}
                        </Text>
                      </View>
                      <Icon name="check" size={14} color={Colors.GreenColor} />
                    </View>
                  </View>
                )}
                {item.UlmRoofCoatingsRequiredYn === 'Yes' && (
                  <View style={styles.requirementRow}>
                    <Text style={styles.requirementLabel}>
                      Roof coating Required:
                    </Text>
                    <View style={styles.requirementValueContainer}>
                      <View style={styles.valueBadge}>
                        <Text style={styles.valueBadgeText}>
                          {`₹${item.UlmRoofCoatingsValue}L`}
                        </Text>
                      </View>
                      <Icon name="check" size={14} color={Colors.GreenColor} />
                    </View>
                  </View>
                )}
                {item.UlmAdmixtureRequiredYn === 'Yes' && (
                  <View style={styles.requirementRow}>
                    <Text style={styles.requirementLabel}>
                      Admixture Required:
                    </Text>
                    <View style={styles.requirementValueContainer}>
                      <View style={styles.valueBadge}>
                        <Text style={styles.valueBadgeText}>
                          {`₹${item.UlmAdmixtureValue}L`}
                        </Text>
                      </View>
                      <Icon name="check" size={14} color={Colors.GreenColor} />
                    </View>
                  </View>
                )}
                {item.UlmExteriorTexturesRequiredYn === 'Yes' && (
                  <View style={styles.requirementRow}>
                    <Text style={styles.requirementLabel}>
                      Exterior Textures Required:
                    </Text>
                    <View style={styles.requirementValueContainer}>
                      <View style={styles.valueBadge}>
                        <Text style={styles.valueBadgeText}>
                          {`₹${item.UlmExteriorTexturesValue}L`}
                        </Text>
                      </View>
                      <Icon name="check" size={14} color={Colors.GreenColor} />
                    </View>
                  </View>
                )}
                {item.UlmRepairProductYn === 'Yes' && (
                  <View style={styles.requirementRow}>
                    <Text style={styles.requirementLabel}>
                      Repair Product Required:
                    </Text>
                    <View style={styles.requirementValueContainer}>
                      <View style={styles.valueBadge}>
                        <Text style={styles.valueBadgeText}>
                          {`₹${item.RepairProductValue}L`}
                        </Text>
                      </View>
                      <Icon name="check" size={14} color={Colors.GreenColor} />
                    </View>
                  </View>
                )}
                {item.PuttyRequiredYn === 'Y' && (
                  <View style={styles.requirementRow}>
                    <Text style={styles.requirementLabel}>Putty Required:</Text>
                    <View style={styles.requirementValueContainer}>
                      <View style={styles.valueBadge}>
                        <Text style={styles.valueBadgeText}>
                          {`₹${item.PuttyValue}L`}
                        </Text>
                      </View>
                      <Icon name="check" size={14} color={Colors.GreenColor} />
                    </View>
                  </View>
                )}
              </View>
            )}
          </View>

          {/* Action Buttons - Only for Pending */}
          {selectedType === 'pending' && (
            <View style={styles.actionButtonsContainer}>
              <View style={styles.actionButtonWrapper}>
                <CustomButton
                  title="Accept"
                  onPress={() =>
                    onAcceptReject(
                      'accept',
                      item.UlmId,
                      item.UlmTotalProjectValue,
                      item.TurnkeyContYn,
                    )
                  }
                  type="Flat"
                  paddingVertical={8}
                  paddingHorizontal={5}
                  fontSize={12}
                  disabled={false}
                  isAPICall={false}
                  radius={8}
                  bgColor={Colors.GreenColor}
                  useGradient={true}
                  gradientColors={[Colors.GreenColor, Colors.color_dark_green]}
                />
              </View>
              <View style={styles.actionButtonWrapper}>
                <CustomButton
                  title="Reject"
                  onPress={() =>
                    onAcceptReject(
                      'reject',
                      item.UlmId,
                      item.UlmTotalProjectValue,
                      item.TurnkeyContYn,
                    )
                  }
                  type="Flat"
                  paddingVertical={8}
                  paddingHorizontal={5}
                  fontSize={12}
                  disabled={false}
                  isAPICall={false}
                  radius={8}
                  bgColor={Colors.RedColor}
                  useGradient={true}
                  gradientColors={[Colors.RedColor, Colors.color_dark_red]}
                />
              </View>
            </View>
          )}
        </View>
      </CustomCards>

      {/* Map Modal */}
      <UrbanSiteLocationMapModal
        visible={isMapModalVisible}
        onClose={() => setIsMapModalVisible(false)}
        latitude={item.Latitude || ''}
        longitude={item.Longitude || ''}
        accuracy={item.Accuracy || ''}
        siteName={item.RpsNameOfProjectSite}
      />
    </View>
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
    paddingBottom: 0,
  },
  siteName: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.full_white,
    flex: 1,
    lineHeight: 18,
  },
  siteLabel: {
    fontSize: 10,
    color: Colors.full_white + 'CC',
    fontFamily: Fonts.PoppinsMedium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  siteValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  siteNameValue: {
    fontSize: 12,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
    flex: 1,
    lineHeight: 20,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  chipBadge: {
    backgroundColor: Colors.full_white + '30',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: Colors.full_white + '40',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  chipText: {
    fontSize: 10,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    textTransform: 'uppercase',
    lineHeight: 16,
  },
  detailsSection: {
    padding: 5,
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 2,
  },
  detailIconContainer: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    width: 80,
    marginRight: 6,
    lineHeight: 18,
  },
  detailValue: {
    fontSize: 12,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsMedium,
    flex: 1,
    lineHeight: 18,
  },
  detailValueClickable: {
    fontSize: 12,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsSemiBold,
    flex: 1,
    lineHeight: 18,
    textDecorationLine: 'underline',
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
  valueHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  valueLabel: {
    fontSize: 10,
    color: Colors.lightGreyText,
    fontFamily: Fonts.PoppinsSemiBold,
    textTransform: 'uppercase',
    lineHeight: 16,
  },
  valueText: {
    fontSize: 14,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 20,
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
  accordionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  accordionTitle: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_5,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    lineHeight: 18,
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
  requirementLabel: {
    fontSize: 11,
    color: Colors.textColor,
    flex: 1,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 16,
  },
  requirementValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  valueBadge: {
    backgroundColor: Colors.primary_shades_bg_5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  valueBadgeText: {
    fontSize: 10,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 14,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    gap: 5,
    overflow: 'hidden',
  },
  actionButtonWrapper: {
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  statusBadgeApproved: {
    backgroundColor: Colors.full_white + '20',
    borderWidth: 1,
    borderColor: Colors.full_white + '40',
  },
  statusBadgeRejected: {
    backgroundColor: Colors.full_white + '20',
    borderWidth: 1,
    borderColor: Colors.full_white + '40',
  },
  statusBadgePending: {
    backgroundColor: Colors.full_white + '20',
    borderWidth: 1,
    borderColor: Colors.full_white + '40',
  },
  statusBadgeText: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsSemiBold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    lineHeight: 14,
  },
  statusBadgeTextApproved: {
    color: Colors.full_white,
  },
  statusBadgeTextRejected: {
    color: Colors.full_white,
  },
  statusBadgeTextPending: {
    color: Colors.full_white,
  },
  contractorChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    flex: 1,
    alignItems: 'center',
  },
  contractorChip: {
    backgroundColor: Colors.primary_tints_bg_10,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
  },
  contractorChipText: {
    fontSize: 10,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 14,
  },
});

export default UrbanSiteApprovalCard;
