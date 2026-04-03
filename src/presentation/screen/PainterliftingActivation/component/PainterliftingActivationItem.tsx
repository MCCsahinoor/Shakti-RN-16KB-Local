import React from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import CustomCards from '../../../components/CustomCards';
import { Colors, Fonts } from '../../../theme/theme';
import { AccessoriesReqListEntity } from '../../../../domain/entities/PainterliftingActivation/PainterliftingActivation.entities';
import { DetailsIcon } from '../../../components/svg/details';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

interface PainterliftingActivationItemProps {
  item: AccessoriesReqListEntity;
  selectedType: string;
  navigation: any;
}

const getStatusLabelAndValue = (selectedType: string, item: AccessoriesReqListEntity) => {
  switch (selectedType) {
    case 'P':
      return { label: 'Pending', value: item.CntPending };
    case 'A':
      return { label: 'Approved', value: item.CntApproved };
    case 'R':
      return { label: 'Rejected', value: item.CntRejected };
    default:
      return { label: 'Total', value: item.CntTotal };
  }
};

const PainterliftingActivationItem: React.FC<PainterliftingActivationItemProps> = ({ item, selectedType, navigation }) => {
  const { label, value } = getStatusLabelAndValue(selectedType, item);
  return (
    <Pressable onPress={() =>
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.ProductWiseLifting,
        params: { painterCode: item.PainterGuid, status: selectedType },
      })
    } style={styles.listItem}>
      <CustomCards>
        <View style={styles.cardContent}>
          <View style={styles.infoSection}>
            <Text style={styles.painterName}>{item.PainterName}</Text>
            {/* <Text style={styles.painterCode}>({item.PainterCode})</Text> */}
            <View style={styles.infoContainer}>
              <View style={styles.infoRow}>
                {/* <Ionicons name="call" size={12} color={Colors.primary_shades_bg_6} />
                <Text style={styles.infoText}>{item.PainterMobile}</Text> */}
                <Text style={styles.painterCode}>{item.PainterCode}</Text>
              </View>
              <View style={styles.statsRow}>
                <Text style={styles.statText}>{label}: {value}</Text>
                <DetailsIcon color={Colors.primary_shades_bg} />
              </View>
            </View>
          </View>
        </View>
      </CustomCards>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  listItem: {
    marginBottom: 8,
    paddingHorizontal: 10,
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardContent: {
    padding: 12,
  },
  infoSection: {
    flex: 1,
  },
  painterName: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_6,
  },
  painterCode: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_6 + '80',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    justifyContent: 'center',
    alignContent: 'center',
  },
  infoText: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_dark_gray,
    lineHeight: 18,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statText: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.primary_shades_bg_5,
    lineHeight: 18,
  },
});

export default PainterliftingActivationItem;
