import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Colors} from '../../../../theme/theme';
import {maskMobileNumber} from '../../../../utils/maskedMobile';

interface SalesTeamItemProps {
  item: any;
  onPress: () => void;
}

const SalesTeamItem: React.FC<SalesTeamItemProps> = ({item, onPress}) => {
  const initials = (item?.dst_staff_name || '')
    .split(' ')
    .map((namePart: string) => namePart.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <CustomCards>
          <View style={styles.cardInner}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials || 'ST'}</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.nameText}>{item.dst_staff_name}</Text>
              <View style={styles.phoneRow}>
                <Feather name="phone" size={12} color={Colors.GreenColor} />
                <Text style={styles.phoneText}>
                  {maskMobileNumber(item.dst_mobile)}
                </Text>
              </View>
            </View>
            <Ionicons
              name="arrow-redo-outline"
              size={26}
              color={Colors.primary_shades_bg_5}
            />
          </View>
        </CustomCards>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 6,
    marginHorizontal: 10,
  },
  cardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary_shades_bg_3 + '30',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_3,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: Colors.primary_shades_bg_3,
    fontSize: 14,
    fontWeight: '700',
  },
  cardContent: {
    flex: 1,
  },
  nameText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary_shades_bg_3,
    marginBottom: 2,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  phoneText: {
    fontSize: 12,
    color: Colors.textColor,
    marginLeft: 6,
  },
});

export default SalesTeamItem;
