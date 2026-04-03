import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import {Colors, Fonts} from '../../../../theme/theme';
import {InvoiceListItem} from '../../../../../domain/entities/SakshamCCDistributor/InvoiceListResponse.entities';

interface InvoiceHeaderProps {
  invoice: InvoiceListItem;
}

const InvoiceHeader: React.FC<InvoiceHeaderProps> = ({invoice}) => {
  return (
    <CustomCards>
      <LinearGradient
        colors={[
          Colors.primary_shades_bg_1,
          Colors.primary_shades_bg_3,
          Colors.primary_shades_bg_5,
        ]}
        style={styles.retailerGradient}>
        <View style={styles.headerContent}>
          <View style={styles.leftBlock}>
            {invoice?.InvoiceDisplayId && (
              <>
                <FontAwesome5
                  name="receipt"
                  size={13}
                  color={Colors.full_white}
                  style={styles.icon}
                />
                <Text style={styles.invoiceInfo}>
                  {invoice.InvoiceDisplayId}
                </Text>
              </>
            )}
          </View>
          <View style={styles.rightBlock}>
            {invoice?.InvoiceDate && (
              <>
                <FontAwesome5
                  name="calendar"
                  size={13}
                  color={Colors.full_white}
                  style={styles.icon}
                />
                <Text style={styles.invoiceDate}>{invoice.InvoiceDate}</Text>
              </>
            )}
          </View>
        </View>
      </LinearGradient>
    </CustomCards>
  );
};

const styles = StyleSheet.create({
  retailerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  headerContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  rightBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  icon: {
    marginRight: 6,
    marginLeft: 8,
  },
  invoiceInfo: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.full_white,
    opacity: 0.9,
    marginRight: 4,
    lineHeight: 14,
  },
  invoiceDate: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.full_white,
    opacity: 0.9,
    marginRight: 4,
    lineHeight: 14,
  },
});

export default InvoiceHeader;
