import React from 'react';
import {TouchableOpacity, View, Text} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import CustomCards from '../../../../components/CustomCards';
import {Colors} from '../../../../theme/theme';
import {formatIndianCurrency} from '../../../../utils/formatIndianCurrency';
import {XpLeadQuotationListResponse} from '../../../../../domain/entities/XpLeadEntry/XpLeadQuotationList.entities';

type Props = {
  quotation: XpLeadQuotationListResponse;
  leadId?: string;
  styles: any;
  onOpenPdf: (url: string) => void;
};

const XpLeadQuotationListItem = ({
  quotation,
  leadId,
  styles,
  onOpenPdf,
}: Props) => {
  return (
    <View style={{marginBottom: 10}}>
      <CustomCards>
        <View>
          <LinearGradient
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            style={styles.modernQuotHeader}>
            <View style={styles.quotHeaderContent}>
              <Icon
                name="receipt-outline"
                size={16}
                color={Colors.full_white}
                style={{marginRight: 6}}
              />
              <Text style={styles.quotIdText}>{`EST-${leadId || ''}-${
                quotation.QuotId
              }`}</Text>
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
              <View style={styles.quotStatusBadge}>
                <Text style={styles.quotStatusBadgeText}>
                  {quotation?.QuotationStatus || 'N/A'}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.headerIconButton}
                onPress={() => onOpenPdf(quotation.PdfLink)}
                activeOpacity={0.8}>
                <Icon
                  name="download-outline"
                  size={16}
                  color={Colors.full_white}
                />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
        <View style={styles.modernQuotBody}>
          <View style={styles.quotInfoRow}>
            <View style={styles.quotInfoItem}>
              <View style={styles.smallIconContainer}>
                <Icon
                  name="calendar-outline"
                  size={14}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <View>
                <Text style={styles.quotInfoLabel}>Date</Text>
                <Text style={styles.quotInfoValue}>
                  {quotation.QuotationDate || '--'}
                </Text>
              </View>
            </View>
            <View style={styles.quotInfoItem}>
              <View style={styles.smallIconContainer}>
                <Icon
                  name="pricetag-outline"
                  size={14}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <View>
                <Text style={styles.quotInfoLabel}>Amount</Text>
                <Text style={styles.quotAmountValue}>{`₹${formatIndianCurrency(
                  quotation.FinalAmount || 0,
                )}`}</Text>
              </View>
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

export default XpLeadQuotationListItem;
