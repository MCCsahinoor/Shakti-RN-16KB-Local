import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors, Fonts} from '../../../../theme/theme';
import SectionHeader from './SectionHeader';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import {PrimaryInfoItem} from '../../../../../domain/entities/ShopMeet/PrimaryInfo.entities';
import {PainterItem} from '../../../../../domain/entities/ShopMeet/Painter.entities';
import {DGMeetListItem} from '../../../../../domain/entities/ShopMeet/DGMeetListResponse.entities';

interface AttendeeSectionProps {
  primaryInfo: PrimaryInfoItem | null;
  painterList: PainterItem[];
  meetItem: DGMeetListItem;
  isOpen: boolean;
  onToggle: (id: string) => void;
  onAcknowledge: (painter: any) => void;
}

const AttendeeSection: React.FC<AttendeeSectionProps> = ({
  primaryInfo,
  painterList,
  meetItem,
  isOpen,
  onToggle,
  onAcknowledge,
}) => {
  return (
    <View style={styles.cardContainer}>
      <SectionHeader
        title="Attendee Details"
        id="1"
        iconName="users"
        isOpen={isOpen}
        onPress={onToggle}
        rightNode={
          <Text style={styles.accordionCount}>
            Total Cost: {primaryInfo?.TotalCost || '-'}
          </Text>
        }
      />
      {isOpen && (
        <View style={styles.accordionBody}>
          {painterList.length === 0 ? (
            <Text style={styles.noDataText}>No records found.</Text>
          ) : (
            <View>
              <View style={styles.tableHeaderRow}>
                <Text style={[styles.tableHeaderCell, {flex: 2}]}>Type</Text>
                <Text
                  style={[
                    styles.tableHeaderCell,
                    {flex: 3, textAlign: 'center'},
                  ]}>
                  Name
                </Text>
                <Text
                  style={[
                    styles.tableHeaderCell,
                    {flex: 3, textAlign: 'right'},
                  ]}>
                  Number
                </Text>
              </View>
              {painterList.map((p: any, idx: number) => (
                <View key={idx}>
                  <View style={styles.tableRow}>
                    <Text style={[styles.tableCell, {flex: 2}]}>
                      {p.RegisteredYn || '-'}
                    </Text>
                    <Text
                      style={[
                        styles.tableCell,
                        {flex: 3, textAlign: 'center'},
                      ]}>
                      {p.MaPainterName || '-'}
                    </Text>
                    <Text
                      style={[styles.tableCell, {flex: 3, textAlign: 'right'}]}>
                      {p.MaPainterMobile || '-'}
                    </Text>
                  </View>

                  {/* Nested table for BD Team with sample SKU */}
                  {meetItem?.MeetFrom === 'BD Team' &&
                    p.SampleSku &&
                    p.SampleSku !== '' && (
                      <View style={styles.nestedTableContainer}>
                        <View style={styles.nestedTable}>
                          <View style={styles.nestedTableHeader}>
                            <Text
                              style={[styles.nestedTableHeaderCell, {flex: 3}]}>
                              Product
                            </Text>
                            <Text
                              style={[
                                styles.nestedTableHeaderCell,
                                {flex: 2, textAlign: 'center'},
                              ]}>
                              SKU
                            </Text>
                            <Text
                              style={[
                                styles.nestedTableHeaderCell,
                                {flex: 2, textAlign: 'right'},
                              ]}>
                              Action
                            </Text>
                          </View>
                          <View style={styles.nestedTableRow}>
                            <Text style={[styles.nestedTableCell, {flex: 3}]}>
                              {p.ProductName || '-'}
                            </Text>
                            <Text
                              style={[
                                styles.nestedTableCell,
                                {flex: 2, textAlign: 'center'},
                              ]}>
                              {p.SampleSku || '-'}
                            </Text>
                            <View
                              style={[
                                styles.nestedTableCell,
                                {
                                  flex: 2,
                                  alignItems: 'flex-end',
                                  justifyContent: 'center',
                                },
                              ]}>
                              {!p.SkuApprvYn || p.SkuApprvYn === '' ? (
                                <CustomButton
                                  title="Acknowledge"
                                  onPress={() => onAcknowledge(p)}
                                  paddingVertical={4}
                                  paddingHorizontal={8}
                                  fontSize={8}
                                  disabled={false}
                                  isAPICall={false}
                                  radius={25}
                                  type="Flat"
                                  bgColor={Colors.GreenColor}
                                  fontFamily={Fonts.PoppinsMedium}
                                  useGradient={true}
                                  gradientColors={[
                                    Colors.GreenColor,
                                    Colors.color_dark_green,
                                  ]}
                                />
                              ) : (
                                <Text style={styles.approvalStatusText}>
                                  {p.SkuApprvYn === 'Y'
                                    ? 'Approved'
                                    : 'Rejected'}
                                </Text>
                              )}
                            </View>
                          </View>
                        </View>
                      </View>
                    )}
                </View>
              ))}
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 6,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.13,
    shadowRadius: 12,
    borderWidth: 0,
  },
  accordionBody: {
    backgroundColor: Colors.full_white,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  accordionCount: {
    fontSize: 12,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    opacity: 0.9,
    lineHeight: 16,
  },
  noDataText: {
    fontSize: 12,
    color: Colors.RedColor,
    textAlign: 'left',
    lineHeight: 18,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    paddingVertical: 6,
    backgroundColor: Colors.primary_shades_bg_5,
    borderRadius: 6,
    marginBottom: 6,
  },
  tableHeaderCell: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 12,
    color: Colors.full_white,
    paddingHorizontal: 8,
    textAlign: 'left',
    lineHeight: 16,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.color_light_gray,
  },
  tableCell: {
    fontSize: 12,
    color: Colors.textColor,
    paddingHorizontal: 8,
    textAlign: 'left',
    lineHeight: 18,
  },
  nestedTableContainer: {
    borderRadius: 8,
    marginTop: 8,
    marginHorizontal: 4,
  },
  nestedTable: {
    backgroundColor: Colors.full_white,
    borderRadius: 6,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.18,
    shadowRadius: 5,
  },
  nestedTableHeader: {
    flexDirection: 'row',
    backgroundColor: Colors.primary_shades_bg_2,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    paddingVertical: 8,
  },
  nestedTableHeaderCell: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 11,
    color: Colors.full_white,
    paddingHorizontal: 8,
    textAlign: 'left',
    lineHeight: 14,
  },
  nestedTableRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
  },
  nestedTableCell: {
    fontSize: 11,
    color: Colors.textColor,
    paddingHorizontal: 8,
    textAlign: 'left',
    lineHeight: 16,
  },
  approvalStatusText: {
    fontSize: 11,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    textAlign: 'right',
  },
});

export default AttendeeSection;
