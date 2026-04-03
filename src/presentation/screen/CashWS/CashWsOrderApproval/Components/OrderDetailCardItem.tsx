import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome5';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomButtons from '../../../../components/AllInputs/CustomButtons';

interface Props {
  item: {
    prd_name?: string;
    pc_desc?: string;
    sku_desc?: string;
    sku_code?: string;
    NOP?: string | number;
  };
  onAccept?: () => void;
  onReject?: () => void;
  showActions: boolean;
  status?: string;
}

const OrderDetailCardItem = ({ item, onAccept, onReject, showActions, status }: Props) => {
  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'accepted':
        return Colors.GreenColor;
      case 'rejected':
        return Colors.RedColor;
      case 'pending':
      default:
        return Colors.color_yellow || Colors.color_gray;
    }
  };
  return (
    <View style={styles.card}>
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <AntDesign
            name="appstore1"
            size={16}
            color={Colors.full_white}
            style={styles.headerIcon}
          />
          <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', width: '90%' }}>
            <Text style={styles.headerText}>{item?.prd_name || '-'}</Text>
            {(status && status.trim() !== '') && (
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(status) }]}>
                <Text style={styles.statusText}>{status}</Text>
              </View>
            )}
          </View>
        </View>
      </LinearGradient>

      <View style={styles.body}>
        <View style={styles.infoRow}>
          <Icon name="tags" size={12} color={Colors.primary_shades_bg_3} style={styles.icon} />
          <Text style={styles.label}>Product Category: </Text>
          <Text style={styles.value}>{item?.pc_desc || '-'}</Text>
        </View>

        <View style={{ display: 'flex', flexDirection: 'row' }}>
          <View style={{ display: 'flex', flexDirection: 'row' }}>
            <Icon name="box-open" size={12} color={Colors.primary_shades_bg_3} style={{ marginRight: 6, marginTop: 4 }} />
            <Text style={styles.label}>SKU Name: </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.value,]}>{item?.sku_desc || '-'}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Icon name="barcode" size={12} color={Colors.primary_shades_bg_3} style={{ marginRight: 6, marginLeft: 2 }} />
          <Text style={styles.label}>SKU Code: </Text>
          <Text style={styles.value}>{item?.sku_code || '-'}</Text>
        </View>

        <View style={styles.infoRow}>
          <Icon name="weight" size={12} color={Colors.primary_shades_bg_3} style={{ marginRight: 6, marginLeft: 2, }} />
          <Text style={styles.label}>NOP: </Text>
          <Text style={styles.value}>{item?.NOP?.toString() || '-'}</Text>
        </View>
        {showActions && (
          <View style={styles.actionButtonsContainer}>
            <View style={styles.buttonWrapper}>
              <View style={styles.buttonContainer}>

                <CustomButtons
                  title="Reject"
                  onPress={onReject ?? (() => { })}
                  isAPICall={false}
                  disabled={false}
                  radius={6}
                  fontSize={12}
                  paddingVertical={8}
                  paddingHorizontal={12}
                  type="Raised"
                  bgColor={Colors.RedColor}
                  fontFamily={Fonts.PoppinsMedium}
                />
              </View>
              <View style={styles.buttonContainer}>
                <CustomButtons
                  title="Approved"
                  onPress={onAccept ?? (() => { })}
                  isAPICall={false}
                  disabled={false}
                  radius={6}
                  fontSize={12}
                  paddingVertical={8}
                  paddingHorizontal={12}
                  type="Raised"
                  bgColor={Colors.GreenColor}
                  fontFamily={Fonts.PoppinsMedium}
                />
              </View>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    backgroundColor: Colors.full_white,
    marginVertical: 3,
    overflow: 'hidden',
    elevation: 2,
  },
  header: {
    borderRadius: 8
  },
  headerText: {
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 14,
  },
  body: {
    padding: 10,
    gap: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 4,
  },
  icon: {
    marginRight: 6,
  },
  label: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 12,
    color: Colors.textColor,
  },
  value: {
    fontFamily: Fonts.RobotoRegular,
    fontSize: 11.5,
    color: Colors.textColor,
  },
  actionButtonsContainer: {
    marginTop: 12,
  },
  buttonWrapper: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  buttonContainer: {
    flex: 1,
  },
  fixedButton: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    padding: 10,
  },
  headerIcon: {
    marginRight: 6,
  },
  headerTitle: {
    color: Colors.full_white,
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 15,
  },
  statusText: {
    fontSize: 10,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    marginTop: 2
  },
});

export default OrderDetailCardItem;
