import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../../theme/theme';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';
import Icon from 'react-native-vector-icons/FontAwesome5';
import IonIcon from 'react-native-vector-icons/Ionicons';
import CustomCards from '../../../../components/CustomCards';
interface CN85DistributorItemProps {
  item: any;
  onPress: (item: any) => void;
}

const CN85DistributorItem: React.FC<CN85DistributorItemProps> = ({
  item,
  onPress,
}) => {
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.container}>
        <TouchableOpacity onPress={() => onPress(item)}>
          <LinearGradient
            style={{ borderRadius: 8 }}
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
            <View style={styles.headerContainer}>
              <View style={styles.periodContainer}>
                <Icon
                  name="calendar-alt"
                  size={14}
                  color={Colors.full_white}
                  style={styles.headerIcon}
                />
                <Text style={styles.periodText}>
                  {item.target_Period || '-'}
                </Text>
              </View>
              <View style={styles.refundContainer}>
                <Text style={styles.refundAmount}>
                  <Icon
                    name="rupee-sign"
                    size={14}
                    color={Colors.full_white}
                    style={styles.headerIcon}
                  />
                  {formatIndianCurrency(item.proposed_refund_amount)}
                </Text>
                <Text style={styles.label}>Proposed Refund</Text>
              </View>
              <View style={styles.statusContainer}>
                <Text style={styles.statusText}>{item.Status || '-'}</Text>
                <Text style={styles.label}>Status</Text>
              </View>
              <View style={styles.nextIconContainer}>
                <View
                  style={styles.nextIconBackground}>
                  <IonIcon
                    name="arrow-redo-outline"
                    size={18}
                    color={Colors.full_white}
                    style={styles.nextIcon}
                  />
                </View>
              </View>
            </View>
          </LinearGradient>

          <View style={styles.typeContainer}>
            <Icon
              name="layer-group"
              size={12}
              color={Colors.primary_shades_bg_3}
              style={styles.detailIcon}
            />
            <Text style={styles.typeLabel}>Type: </Text>
            <Text style={styles.typeValue}>
              {item.single_volume_type || '-'}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.volumeContainer}>
            <View style={[styles.volumeItem, styles.targetBox]}>
              <Text style={styles.volumeValue}>
                {formatIndianCurrency(item.single_target_volume)}
              </Text>
              <Text style={styles.volumeLabel}>
                Target {item.single_uom || '(Rs.)'}
              </Text>
            </View>
            <View style={[styles.volumeItem, styles.actualBox]}>
              <Text style={styles.volumeValue}>
                {formatIndianCurrency(item.single_achived_volume)}
              </Text>
              <Text style={styles.volumeLabel}>
                Actual {item.single_uom || '(Rs.)'}
              </Text>
            </View>
            <View style={[styles.volumeItem, styles.pendingBox]}>
              <Text style={styles.volumeValue}>
                {formatIndianCurrency(item.single_pending_volume)}
              </Text>
              <Text style={styles.volumeLabel}>
                Pending {item.single_uom || '(Rs.)'}
              </Text>
            </View>
          </View>

          <View style={styles.typeContainer}>
            <Icon
              name="layer-group"
              size={12}
              color={Colors.primary_shades_bg_3}
              style={styles.detailIcon}
            />
            <Text style={styles.typeLabel}>Type: </Text>
            <Text style={styles.typeValue}>{item.dual_volume_type || '-'}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.volumeContainer}>
            <View style={[styles.volumeItem, styles.targetBox]}>
              <Text style={styles.volumeValue}>
                {formatIndianCurrency(item.dual_target_volume)}
              </Text>
              <Text style={styles.volumeLabel}>
                Target {item.dual_uom || ''}
              </Text>
            </View>
            <View style={[styles.volumeItem, styles.actualBox]}>
              <Text style={styles.volumeValue}>
                {formatIndianCurrency(item.dual_achived_volume)}
              </Text>
              <Text style={styles.volumeLabel}>
                Actual {item.dual_uom || ''}
              </Text>
            </View>
            <View style={[styles.volumeItem, styles.pendingBox]}>
              <Text style={styles.volumeValue}>
                {formatIndianCurrency(item.dual_pending_volume)}
              </Text>
              <Text style={styles.volumeLabel}>
                Pending {item.dual_uom || ''}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  container: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 0,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: { width: 0, height: 2 },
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
  periodContainer: {
    flex: 4,
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
  },
  refundContainer: {
    flex: 4,
    alignItems: 'center',
  },
  statusContainer: {
    flex: 2,
    alignItems: 'center',
  },
  periodText: {
    fontSize: 10,
    lineHeight: 15,
    color: Colors.full_white,
    fontWeight: '500',
    width: '85%',
    fontFamily: Fonts.PoppinsSemiBold,
  },
  refundAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
  },
  statusText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
  },
  label: {
    fontSize: 8,
    color: Colors.full_white,
    opacity: 0.8,
    fontFamily: Fonts.PoppinsMedium,
  },
  typeContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 5,
    marginVertical: 5,
    marginHorizontal: 8,
  },
  typeLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    textTransform: 'uppercase',
  },
  typeValue: {
    opacity: 0.8,
    fontSize: 12,
    fontFamily: Fonts.RobotoRegular,
  },
  volumeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginVertical: 10,
    marginHorizontal: 8,
  },
  volumeItem: {
    flex: 1,
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    backgroundColor: Colors.full_white,
    borderWidth: 1,
  },
  targetBox: {
    borderColor: Colors.primary_shades_bg_5,
    backgroundColor: Colors.primary_shades_bg_5 + '10',
  },
  actualBox: {
    borderColor: Colors.color_medium_green,
    backgroundColor: Colors.color_green + '10',
  },
  pendingBox: {
    borderColor: Colors.color_yellow,
    backgroundColor: Colors.color_yellow + '10',
  },
  volumeValue: {
    fontSize: 12,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
  },
  volumeLabel: {
    fontSize: 10,
    color: Colors.textColor,
    opacity: 0.7,
    marginTop: 4,
    fontFamily: Fonts.PoppinsMedium,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.textColor + '20',
  },
  headerIcon: {
    marginRight: 4,
  },
  volumeIcon: {
    marginRight: 2,
  },
  detailIcon: {
    marginRight: 4,
  },
  nextIconContainer: {
    flex: 1,
  },
  nextIconBackground: {
    width: 30,
    height: 30,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    backgroundColor: Colors.full_white + '20',
  },
  nextIcon: {
    padding: 2,
  },
});

export default CN85DistributorItem;
