import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {IBillToAddress} from '../../../../../domain/entities/AccountsWithBerger/AddressDetailsAgainstBillTo';
import Icon from 'react-native-vector-icons/Ionicons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import CustomCards from '../../../../components/CustomCards';
import {Colors, Fonts} from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import NoDataFound from '../../../../components/NoDataFound';

interface BillToAddressListProps {
  data: {
    BillToAddressList: IBillToAddress[];
  };
  onDeleteBillTo: (ddl_id: string) => void;
}

const BillToAddressList: React.FC<BillToAddressListProps> = ({
  data,
  onDeleteBillTo,
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return Colors.color_yellow;
      case 'Rejected':
        return Colors.color_red;
      case 'Approved':
        return Colors.color_medium_green;
      default:
        return Colors.color_dark_gray;
    }
  };

  if (!data.BillToAddressList || data.BillToAddressList.length === 0) {
    return (
      <View style={styles.container}>
        <NoDataFound isApiCall={true} content="No Address Found" />
      </View>
    );
  }

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{paddingBottom: 32}}>
        {data.BillToAddressList.map((item, index) => (
          <React.Fragment key={index}>
            <CustomCards
              style={[
                index !== data.BillToAddressList.length - 1 && {
                  marginBottom: 8,
                },
              ]}>
              <LinearGradient
                colors={[
                  Colors.primary_shades_bg_3,
                  Colors.primary_shades_bg_5,
                ]}
                style={styles.gradientContainer}>
                <View style={styles.header}>
                  <View style={styles.titleContainer}>
                    <FontAwesome6
                      name="building"
                      size={18}
                      color={Colors.full_white}
                      style={styles.headerIcon}
                    />
                    <Text style={styles.name}>{item.ddl_name || '--'}</Text>
                  </View>
                  <View style={styles.headerRight}>
                    <View
                      style={[
                        styles.statusBadge,
                        {
                          backgroundColor: Colors.primary_tints_bg_10,
                        },
                      ]}>
                      <Text
                        style={[
                          styles.statusText,
                          {color: getStatusColor(item.ddl_approval_status)},
                        ]}>
                        {item.ddl_approval_status || '--'}
                      </Text>
                    </View>
                    {item.ddl_approval_status === 'Pending' && (
                      <TouchableOpacity
                        onPress={() => onDeleteBillTo(item.ddl_id)}
                        style={styles.premiumDeleteButton}
                        activeOpacity={0.7}>
                        <Icon
                          name="trash-outline"
                          size={18}
                          color={Colors.color_red}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              </LinearGradient>

              <View style={styles.content}>
                <View style={styles.infoRow}>
                  <View style={styles.infoItem}>
                    <View style={styles.labelContainer}>
                      <Icon
                        name="location-outline"
                        size={16}
                        color={Colors.primary_shades_bg_5}
                        style={styles.icon}
                      />
                      <Text style={styles.label}>Address:</Text>
                    </View>
                    <Text style={styles.value}>
                      {item.ddl_address_1 || '--'}, {item.ddl_address_2 || '--'}
                    </Text>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <View style={styles.infoItem}>
                    <View style={styles.labelContainer}>
                      <Icon
                        name="business-outline"
                        size={16}
                        color={Colors.primary_shades_bg_5}
                        style={styles.icon}
                      />
                      <Text style={styles.label}>City:</Text>
                    </View>
                    <Text style={styles.value}>{item.ddl_city || '--'}</Text>
                  </View>

                  <View style={styles.infoItem}>
                    <View style={styles.labelContainer}>
                      <Icon
                        name="map-outline"
                        size={16}
                        color={Colors.primary_shades_bg_5}
                        style={styles.icon}
                      />
                      <Text style={styles.label}>State:</Text>
                    </View>
                    <Text style={styles.value}>{item.state_name || '--'}</Text>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <View style={styles.infoItem}>
                    <View style={styles.labelContainer}>
                      <Icon
                        name="mail-outline"
                        size={16}
                        color={Colors.primary_shades_bg_5}
                        style={styles.icon}
                      />
                      <Text style={styles.label}>Pincode:</Text>
                    </View>
                    <Text style={styles.value}>{item.ddl_pincode || '--'}</Text>
                  </View>

                  {item.PAN !== '' && (
                    <View style={styles.infoItem}>
                      <View style={styles.labelContainer}>
                        <Icon
                          name="card-outline"
                          size={16}
                          color={Colors.primary_shades_bg_5}
                          style={styles.icon}
                        />
                        <Text style={styles.label}>PAN:</Text>
                      </View>
                      <Text style={styles.value}>{item.PAN || '--'}</Text>
                    </View>
                  )}
                </View>

                {item.GSTIN !== '' && (
                  <View style={styles.infoRow}>
                    <View style={styles.infoItem}>
                      <View style={styles.labelContainer}>
                        <Icon
                          name="document-text-outline"
                          size={16}
                          color={Colors.primary_shades_bg_5}
                          style={styles.icon}
                        />
                        <Text style={styles.label}>GSTIN:</Text>
                      </View>
                      <Text style={styles.value}>{item.GSTIN || '--'}</Text>
                    </View>
                  </View>
                )}
              </View>
            </CustomCards>
            {index !== data.BillToAddressList.length - 1 && (
              <View style={styles.cardSeparator} />
            )}
          </React.Fragment>
        ))}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
  gradientContainer: {
    borderRadius: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerIcon: {
    marginRight: 12,
    opacity: 0.85,
  },
  name: {
    fontSize: 14,
    color: Colors.full_white,
    flex: 1,
    lineHeight: 18,
    fontFamily: Fonts.PoppinsMedium,
  },
  deleteButton: {
    padding: 8,
  },
  content: {
    padding: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 12,
  },
  infoItem: {
    flex: 1,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  icon: {
    marginRight: 8,
  },
  label: {
    fontSize: 12,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsRegular,
    lineHeight: 18,
  },
  value: {
    fontSize: 14,
    color: Colors.textColor,
    marginLeft: 24,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 18,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: Colors.primary_tints_bg_8,
  },
  statusText: {
    fontSize: 12,
    textTransform: 'uppercase',
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 18,
  },
  cardSeparator: {
    height: 8,
    backgroundColor: 'transparent',
  },
  premiumDeleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: Colors.color_red + '50',
    backgroundColor: Colors.primary_tints_bg_10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.12,
    shadowRadius: 4,
    marginLeft: 8,
  },
});

export default BillToAddressList;
