import React from 'react';
import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import {Colors, Fonts} from '../../../../theme/theme';
import FontAwesome from 'react-native-vector-icons/FontAwesome6';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomCards from '../../../../components/CustomCards';
import {IDealerWiseBillItem} from '../../../../../domain/entities/AccountsWithBerger/DealerWiseBillToList';

interface DeliveryLocationBillToItemProps {
  item: IDealerWiseBillItem;
  onPress: (item: IDealerWiseBillItem) => void;
}

const DeliveryLocationBillToItem = ({
  item,
  onPress,
}: DeliveryLocationBillToItemProps) => {
  return (
    <View style={styles.cardContainer}>
      <CustomCards>
        <View style={styles.cardContent}>
          <View style={styles.textContainer}>
            <View style={styles.nameContainer}>
              <FontAwesome
                name="store"
                size={18}
                color={Colors.primary_shades_bg_7}
                style={[
                  styles.locationIcon,
                  {
                    backgroundColor: Colors.primary_tints_bg_8,
                  },
                ]}
              />
              <View style={styles.nameAndCodeContainer}>
                <Text
                  style={[styles.customerType, styles.selectedText]}
                  numberOfLines={2}
                  ellipsizeMode="tail">
                  {item.CustometType}
                </Text>
                <View style={[styles.billToButton, styles.selectedButton]}>
                  <Text style={[styles.billToNumber]}>{item.dlr_bill_to}</Text>
                </View>
              </View>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.actionButton, styles.selectedButton]}
            onPress={() => onPress(item)}>
            <Ionicons
              name="arrow-redo-outline"
              size={20}
              color={Colors.primary_shades_bg_7}
            />
          </TouchableOpacity>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 16,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
  },
  textContainer: {
    flex: 1,
    marginRight: 16,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    marginRight: 12,
    opacity: 0.85,
    padding: 6,
    borderRadius: 6,
  },
  nameAndCodeContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  customerType: {
    color: Colors.primary_shades_bg_7,
    fontSize: 14,
    lineHeight: 18,
    flex: 1,
    marginRight: 8,
    fontFamily: Fonts.PoppinsMedium,
  },
  billToButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: Colors.primary_tints_bg_8,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 2,
  },
  billToNumber: {
    color: Colors.primary_shades_bg_7,
    fontSize: 11,
    lineHeight: 18,
    fontFamily: Fonts.PoppinsMedium,
  },
  selectedText: {
    color: Colors.primary_shades_bg_5,
  },
  actionButton: {
    padding: 8,
    backgroundColor: Colors.primary_tints_bg_8,
    borderRadius: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 2,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: Colors.primary_tints_bg_8,
  },
});

export default DeliveryLocationBillToItem;
