import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Colors, Fonts} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import NoDataFound from '../../../../components/NoDataFound';
import {formatIndianCurrency} from '../../../../utils/formatIndianCurrency';

export interface UrbanOrderData {
  order_display_id: string;
  cli_lead_id: string;
  mim_name_of_firm: string;
  depot_name: string;
  address_of_site: string;
  order_date: string;
  order_value: number;
  oh_status: string;
}

interface Props {
  data: UrbanOrderData[];
  onPressNext: (item: UrbanOrderData) => void;
}

const UrbanOrderListCard: React.FC<Props> = ({data, onPressNext}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return Colors.color_medium_green;
      case 'Rejected':
        return Colors.color_red;
      case 'Pending':
        return Colors.color_yellow;
      default:
        return Colors.color_dark_gray;
    }
  };
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{paddingBottom: 5}}>
      <View>
        {data.map((item, index) => (
          <CustomCards key={index}>
            <LinearGradient
              colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
              style={styles.header}>
              <View style={styles.headerLeft}>
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 100,
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: Colors.full_white + '20',
                    marginRight: 5,
                  }}>
                  <FontAwesome6
                    name="receipt"
                    size={14}
                    color={Colors.full_white}
                  />
                </View>
                <Text style={styles.headerText}>
                  {item.order_display_id || '--'}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => onPressNext?.(item)}
                activeOpacity={0.6}
                style={styles.arrowButton}>
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 100,
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: Colors.full_white + '20',
                  }}>
                  <Ionicons
                    name="arrow-redo-outline"
                    color={Colors.full_white}
                    size={18}
                  />
                </View>
              </TouchableOpacity>
            </LinearGradient>
            <View style={styles.body}>
              <View
                style={[
                  styles.row,
                  {
                    backgroundColor:
                      index % 2 === 0
                        ? Colors.primary_tints_bg_10 + '90'
                        : Colors.full_white,
                  },
                ]}>
                <View style={styles.labelContainer}>
                  <FontAwesome6
                    name="hashtag"
                    size={13}
                    color={Colors.primary_shades_bg_5}
                    style={styles.rowIcon}
                  />
                  <Text style={styles.label}>Lead ID</Text>
                </View>
                <Text style={styles.value}>{item.cli_lead_id || '--'}</Text>
              </View>
              <View
                style={[
                  styles.row,
                  {
                    backgroundColor:
                      index % 2 !== 0
                        ? Colors.primary_tints_bg_10 + '90'
                        : Colors.full_white,
                  },
                ]}>
                <View style={styles.labelContainer}>
                  <FontAwesome6
                    name="building"
                    size={13}
                    color={Colors.primary_shades_bg_5}
                    style={styles.rowIcon}
                  />
                  <Text style={styles.label}>IDEA Firm Name</Text>
                </View>
                <Text style={styles.value}>
                  {item.mim_name_of_firm || '--'}
                </Text>
              </View>
              <View
                style={[
                  styles.row,
                  {
                    backgroundColor:
                      index % 2 === 0
                        ? Colors.primary_tints_bg_10 + '90'
                        : Colors.full_white,
                  },
                ]}>
                <View style={styles.labelContainer}>
                  <FontAwesome6
                    name="warehouse"
                    size={10.5}
                    color={Colors.primary_shades_bg_5}
                    style={styles.rowIcon}
                  />
                  <Text style={styles.label}>Depot Name</Text>
                </View>
                <Text style={styles.value}>{item.depot_name || '--'}</Text>
              </View>
              <View
                style={[
                  styles.row,
                  {
                    backgroundColor:
                      index % 2 !== 0
                        ? Colors.primary_tints_bg_10 + '90'
                        : Colors.full_white,
                  },
                ]}>
                <View style={styles.labelContainer}>
                  <FontAwesome6
                    name="location-dot"
                    size={13}
                    color={Colors.primary_shades_bg_5}
                    style={styles.rowIcon}
                  />
                  <Text style={styles.label}>Address</Text>
                </View>
                <Text style={styles.value}>{item.address_of_site || '--'}</Text>
              </View>
              <View
                style={[
                  styles.row,
                  {
                    backgroundColor:
                      index % 2 === 0
                        ? Colors.primary_tints_bg_10 + '90'
                        : Colors.full_white,
                  },
                ]}>
                <View style={styles.labelContainer}>
                  <FontAwesome6
                    name="calendar-days"
                    size={13}
                    color={Colors.primary_shades_bg_5}
                    style={styles.rowIcon}
                  />
                  <Text style={styles.label}>Order Date</Text>
                </View>
                <Text style={styles.value}>{item.order_date || '--'}</Text>
              </View>
              <View
                style={[
                  styles.row,
                  {
                    backgroundColor:
                      index % 2 !== 0
                        ? Colors.primary_tints_bg_10 + '90'
                        : Colors.full_white,
                  },
                ]}>
                <View style={styles.labelContainer}>
                  <FontAwesome6
                    name="indian-rupee-sign"
                    size={13}
                    color={Colors.primary_shades_bg_5}
                    style={styles.rowIcon}
                  />
                  <Text style={styles.label}>Order Value</Text>
                </View>
                <Text style={styles.value}>
                  ₹ {formatIndianCurrency(item.order_value || '--')}
                </Text>
              </View>
              <View
                style={[
                  styles.row,
                  {
                    backgroundColor:
                      index % 2 === 0
                        ? Colors.primary_tints_bg_10 + '90'
                        : Colors.full_white,
                  },
                ]}>
                <View style={styles.labelContainer}>
                  <FontAwesome6
                    name="circle-check"
                    size={13}
                    color={Colors.primary_shades_bg_5}
                    style={styles.rowIcon}
                  />
                  <Text style={styles.label}>Order Status</Text>
                </View>
                <View
                  style={[
                    styles.badge,
                    {backgroundColor: getStatusColor(item.oh_status) + '30'},
                  ]}>
                  <Text
                    style={[
                      styles.badgeText,
                      {color: getStatusColor(item.oh_status)},
                    ]}>
                    {item.oh_status}
                  </Text>
                </View>
              </View>
            </View>
          </CustomCards>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    borderRadius: 10,
    marginBottom: 10,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 5,
    borderRadius: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.full_white,
    lineHeight: 18,
  },
  arrowButton: {
    padding: 8,
  },
  body: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderBottomWidth: 0.5,
    borderColor: Colors.primary_tints_bg_8,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: '55%',
  },
  rowIcon: {
    width: 18,
    marginRight: 4,
    textAlign: 'center',
  },
  label: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.textColor,
    lineHeight: 16,
  },
  value: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.textColor,
    maxWidth: '45%',
    textAlign: 'right',
    lineHeight: 16,
  },
  badge: {
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignSelf: 'flex-end',
  },
  badgeText: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsMedium,
    textTransform: 'uppercase',
  },
});

export default UrbanOrderListCard;
