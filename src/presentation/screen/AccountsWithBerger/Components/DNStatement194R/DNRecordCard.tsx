import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { Colors, Fonts } from '../../../../theme/theme';
import { IDNDetails } from '../../../../../domain/entities/AccountsWithBerger/DNDetailsResponse.entities';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';

interface DNRecordCardProps {
  record: IDNDetails;
  index: number;
}

const DNRecordCard: React.FC<DNRecordCardProps> = ({ record, index }) => {
  return (
    <View key={index} style={styles.wrapper}>
      <View style={styles.cardContainer}>
        <LinearGradient
          style={styles.gradientHeader}
          colors={[Colors.GreenColor, Colors.color_dark_green]}>
          <View style={styles.headerContent}>
            <View style={styles.giftInfoContainer}>
              <Icon
                name="gift"
                size={16}
                color={Colors.full_white}
                style={styles.headerIcon}
              />
              <Text style={styles.giftName}>{record.gf_gift_name || '-'}</Text>
            </View>
            <View style={styles.orderContainer}>
              <Text style={styles.orderText}>
                {record.dnrd_order_srl || '-'}
              </Text>
              <Text style={styles.orderLabel}>Order ID</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.cardContent}>
          <View style={styles.detailsSection}>
            <View style={styles.detailsTable}>
              <View style={styles.tableRow}>
                <View style={styles.tableCell}>
                  <View style={styles.cellContent}>
                    <Icon
                      name="receipt"
                      size={16}
                      color={Colors.primary_shades_bg_3}
                      style={styles.cellIcon}
                    />
                    <View style={styles.cellTextContainer}>
                      <Text style={styles.cellLabel}>Advice No.</Text>
                      <Text style={styles.cellValue} numberOfLines={1}>
                        {record.dnrd_advice_no || '-'}
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={styles.tableCell}>
                  <View style={styles.cellContent}>
                    <Icon
                      name="calendar-alt"
                      size={16}
                      color={Colors.primary_shades_bg_3}
                      style={styles.cellIcon}
                    />
                    <View style={styles.cellTextContainer}>
                      <Text style={styles.cellLabel}>Advice Date</Text>
                      <Text style={styles.cellValue}>
                        {record.dnrd_advice_date || '-'}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              <View style={styles.tableDivider} />

              <View style={styles.tableRow}>
                <View style={styles.tableCell}>
                  <View style={styles.cellContent}>
                    <Icon
                      name="id-card"
                      size={16}
                      color={Colors.primary_shades_bg_3}
                      style={styles.cellIcon}
                    />
                    <View style={styles.cellTextContainer}>
                      <Text style={styles.cellLabel}>Doc. ID</Text>
                      <Text style={styles.cellValue}>
                        {record.dnrd_dn_no || '-'}
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={styles.tableCell}>
                  <View style={styles.cellContent}>
                    <Icon
                      name="calendar-check"
                      size={16}
                      color={Colors.primary_shades_bg_3}
                      style={styles.cellIcon}
                    />
                    <View style={styles.cellTextContainer}>
                      <Text style={styles.cellLabel}>Release Date</Text>
                      <Text style={styles.cellValue}>
                        {record.dnrd_release_date || '-'}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.statsSection}>
            <View style={[styles.statItem, styles.quantityBox]}>
              <Icon
                name="boxes"
                size={16}
                color={Colors.primary_shades_bg_3}
                style={styles.statIcon}
              />
              <Text style={styles.statValue}>
                {record.dnrd_desp_qty || '0'}
              </Text>
              <Text style={styles.statLabel}>Quantity (PCS)</Text>
            </View>
            <View style={[styles.statItem, styles.valueBox]}>
              <Icon
                name="rupee-sign"
                size={16}
                color={Colors.color_medium_green}
                style={styles.statIcon}
              />
              <Text style={styles.statValue}>
                {formatIndianCurrency(record.total_desp_amount || 0)}
              </Text>
              <Text style={styles.statLabel}>Gift Value</Text>
            </View>
            <View style={[styles.statItem, styles.dnBox]}>
              <Icon
                name="receipt"
                size={16}
                color={Colors.color_yellow}
                style={styles.statIcon}
              />
              <Text style={styles.statValue}>
                {formatIndianCurrency(record.dnrd_dn_amount || 0)}
              </Text>
              <Text style={styles.statLabel}>DN Amount</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 8,
  },
  cardContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 6,
    marginHorizontal: 8,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '15',
  },
  gradientHeader: {
    borderRadius: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
  },
  giftInfoContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 6,
  },
  giftName: {
    color: Colors.full_white,
    fontSize: 12,
    fontWeight: '600',
    fontFamily: Fonts.PoppinsMedium,
    flex: 1,
    lineHeight: 16,
  },
  orderContainer: {
    alignItems: 'flex-end',
  },
  orderText: {
    color: Colors.full_white,
    fontSize: 11,
    fontWeight: 'bold',
    fontFamily: Fonts.PoppinsMedium,
  },
  orderLabel: {
    color: Colors.full_white,
    fontSize: 9,
    opacity: 0.9,
    fontFamily: Fonts.PoppinsMedium,
    marginTop: 1,
  },
  cardContent: {
    padding: 10,
  },
  detailsSection: {
    marginBottom: 12,
  },
  detailsTable: {
    width: '100%',
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  tableCell: {
    flex: 1,
    alignItems: 'flex-start',
  },
  cellContent: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  cellIcon: {
    marginRight: 10,
    width: 18,
    textAlign: 'center',
  },
  cellTextContainer: {
    flex: 1,
    flexDirection: 'column',
  },
  cellLabel: {
    fontSize: 9,
    fontWeight: '600',
    color: Colors.textColor + 'AA',
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  cellValue: {
    fontSize: 11,
    color: Colors.textColor,
    fontFamily: Fonts.RobotoMedium,
    fontWeight: '500',
  },
  tableDivider: {
    height: 1,
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    marginHorizontal: 16,
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 6,
    backgroundColor: Colors.full_white,
    borderWidth: 1,
  },
  quantityBox: {
    borderColor: Colors.primary_shades_bg_5,
    backgroundColor: Colors.primary_shades_bg_5 + '08',
  },
  valueBox: {
    borderColor: Colors.color_medium_green,
    backgroundColor: Colors.color_green + '08',
  },
  dnBox: {
    borderColor: Colors.color_yellow,
    backgroundColor: Colors.color_yellow + '08',
  },
  statIcon: {
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 9,
    color: Colors.textColor,
    opacity: 0.7,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 12,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.textColor + '15',
    marginVertical: 8,
  },
});

export default DNRecordCard;
