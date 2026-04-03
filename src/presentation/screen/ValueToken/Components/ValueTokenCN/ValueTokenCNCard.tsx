import React from 'react';
import {Text, View, TouchableOpacity, StyleSheet} from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import Icon from 'react-native-vector-icons/FontAwesome5';
import IonIcon from 'react-native-vector-icons/Ionicons';
import {Colors, Fonts} from '../../../../theme/theme';
import {CNListItem} from '../../../../../domain/entities/ValueToken/CNListVr1Response.entities';
import {formatIndianCurrency} from '../../../../utils/formatIndianCurrency';
import moment from 'moment';

interface ValueTokenCNCardProps {
  item: CNListItem;
  index: number;
  onPress: (item: CNListItem) => void;
}

const ValueTokenCNCard = ({item, index, onPress}: ValueTokenCNCardProps) => {
  return (
    <TouchableOpacity
      key={index}
      activeOpacity={0.8}
      onPress={() => onPress(item)}
      style={{marginBottom: 10}}>
      <CustomCards>
        <View style={styles.cnCardContent}>
          <View style={styles.cnCardLeft}>
            <View style={styles.cnCardInfoRow}>
              <Icon
                name="hashtag"
                size={16}
                color={Colors.primary_shades_bg_5}
              />
              <Text style={styles.cnCardLabel}>{item.DocRefNo}</Text>
            </View>
            <View style={styles.cnCardInfoRow}>
              <Icon
                name="calendar-alt"
                size={16}
                color={Colors.primary_shades_bg_5}
              />
              <Text style={styles.cnCardDate}>
                {moment(item.DocRefNoDt).format('DD MMM, YYYY')}
              </Text>
            </View>
          </View>
          <View style={styles.cnCardRight}>
            <View style={styles.cnCardAmountContainer}>
              <Icon
                name="rupee-sign"
                size={18}
                color={Colors.primary_shades_bg_5}
              />
              <Text style={styles.cnCardAmount}>
                {formatIndianCurrency(item.Amt || 0)}
              </Text>
            </View>
            <IonIcon
              name="arrow-redo-circle"
              size={32}
              color={Colors.primary_shades_bg_3}
              style={styles.navigationIcon}
            />
          </View>
        </View>
      </CustomCards>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cnCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  cnCardLeft: {
    flex: 1,
    marginRight: 16,
  },
  cnCardInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  cnCardLabel: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
    marginLeft: 8,
    lineHeight: 18,
    letterSpacing: 0.2,
  },
  cnCardDate: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_dark_gray,
    marginLeft: 8,
    lineHeight: 16,
    letterSpacing: 0.1,
  },
  cnCardRight: {
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cnCardAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  cnCardAmount: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.primary_shades_bg_5,
    marginLeft: 4,
    lineHeight: 16,
    letterSpacing: 0.3,
  },
  navigationIcon: {
    marginLeft: 8,
  },
});

export default ValueTokenCNCard;
