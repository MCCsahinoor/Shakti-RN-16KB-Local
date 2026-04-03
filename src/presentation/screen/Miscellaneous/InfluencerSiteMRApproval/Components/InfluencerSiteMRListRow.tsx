import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome6';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import CustomCards from '../../../../components/CustomCards';
import { Colors, Fonts } from '../../../../theme/theme';
import { MaterialReqListItem } from '../../../../../domain/entities/InfluencerSiteApproval/MaterialReqListResponse.entities';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';

export type InfluencerSiteMRListRowProps = {
  item: MaterialReqListItem;
  onPress: () => void;
};

const getStatusStyle = (aprvYn?: string) => {
  const status = (aprvYn || '').toUpperCase();
  if (status === 'A') {
    return {
      text: 'Approved',
      bg: Colors.GreenColor + '20',
      fg: Colors.GreenColor,
    };
  }
  if (status === 'M') {
    return {
      text: 'Mismatched',
      bg: Colors.RedColor + '20',
      fg: Colors.RedColor,
    };
  }
  return {
    text: 'Pending',
    bg: Colors.color_amber + '20',
    fg: Colors.color_amber,
  };
};

const InfluencerSiteMRListRow = ({
  item,
  onPress,
}: InfluencerSiteMRListRowProps) => {
  const amount = Number(item.TotalValue || 0);
  let amountText = `${amount}`;
  try {
    amountText = formatIndianCurrency(amount);
  } catch (e) { }
  const badge = getStatusStyle(item.AprvYn);

  return (
    <View style={styles.rowWrapper}>
      <CustomCards style={styles.cardRow}>
        <TouchableOpacity style={styles.cardRowTouchable} onPress={onPress}>
          <LinearGradient
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            style={styles.accentBarGrad}
          />

          <View style={styles.rowMainContent}>
            <View style={styles.titleLine}>
              <Text style={styles.rowTitle} numberOfLines={1}>
                Requisition #{item.RowNo}
              </Text>
            </View>
            <View style={styles.rowSubtitleLine}>
              <Icon
                name="calendar-days"
                size={12}
                color={Colors.primary_shades_bg_1}
              />
              <Text style={styles.rowSubtitleText} numberOfLines={1}>
                {item.CreatedDate}
              </Text>
            </View>
          </View>

          <View style={styles.rowRightContent}>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: badge.bg, marginRight: 8 },
              ]}>
              <Text style={[styles.statusText, { color: badge.fg }]}>
                {badge.text}
              </Text>
            </View>
            <LinearGradient
              colors={[
                Colors.buttonGradientTOPClr,
                Colors.buttonGradientBTMClr,
              ]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.amountPill}>
              <Icon
                name="indian-rupee-sign"
                size={11}
                color={Colors.primary_shades_bg_3}
              />
              <Text style={styles.amountText}>{amountText}</Text>
            </LinearGradient>
            <Ionicons
              name="arrow-redo-outline"
              size={18}
              color={Colors.primary_shades_bg_5}
              style={styles.arrowIcon}
            />
          </View>
        </TouchableOpacity>
      </CustomCards>
    </View>
  );
};

export default InfluencerSiteMRListRow;

const styles = StyleSheet.create({
  rowWrapper: {
    marginTop: 10,
  },
  cardRow: {
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
    elevation: 4,
    shadowColor: Colors.textColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 64,
  },
  cardRowTouchable: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 64,
    flex: 1,
  },
  accentBarGrad: {
    width: 4,
    height: '100%',
    borderRadius: 8,
    marginRight: 10,
    marginLeft: -1,
  },
  rowMainContent: {
    flex: 1,
    paddingRight: 8,
  },
  titleLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowTitle: {
    flexShrink: 1,
    fontSize: 14,
    color: Colors.textColor,
    marginRight: 8,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    borderRadius: 14,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 16,
    textTransform: 'uppercase',
  },
  rowSubtitleLine: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  rowSubtitleText: {
    flexShrink: 1,
    fontSize: 12,
    color: Colors.lightGreyText,
    marginLeft: 6,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 16,
  },
  rowRightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  amountPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    marginRight: 8,
  },
  amountText: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_3,
    marginLeft: 4,
    lineHeight: 16,
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  arrowIcon: {
    marginRight: 5,
  },
});
