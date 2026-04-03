import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import IonIcon from 'react-native-vector-icons/Ionicons';
import CustomCards from '../../../../components/CustomCards';
import {Colors, Fonts} from '../../../../theme/theme';

interface DespatchListItemProps {
  despatch: any;
  index: number;
  onNavigate?: (despatch: any) => void;
}

const DespatchListItem: React.FC<DespatchListItemProps> = ({
  despatch,
  index,
  onNavigate,
}) => {
  return (
    <CustomCards
      key={`${
        despatch.ih_invoice_display_id || despatch.IhInvoiceDisplayId
      }-${index}`}>
      <View style={styles.invoiceRow}>
        <View style={styles.invoiceContent}>
          <View style={styles.invoiceMainRow}>
            <View style={styles.invoiceHeaderLeft}>
              <FontAwesome5
                name="receipt"
                size={15}
                color={Colors.primary_shades_bg_5}
                style={styles.invoiceIcon}
              />
              <View style={styles.invoiceIdAndDateRow}>
                <Text style={styles.invoiceText} numberOfLines={1}>
                  {despatch.ih_invoice_display_id ||
                    despatch.IhInvoiceDisplayId}
                </Text>
                <View style={styles.invoiceDateContainer}>
                  <FontAwesome5
                    name="calendar-alt"
                    size={11}
                    color={Colors.primary_shades_bg_5}
                    style={styles.dateIcon}
                  />
                  <Text style={styles.invoiceDate} numberOfLines={1}>
                    {despatch.inv_date || despatch.InvDate}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.invoiceActions}>
              {onNavigate && (
                <TouchableOpacity
                  onPress={() => onNavigate(despatch)}
                  style={styles.nextPageButton}
                  hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}>
                  <View style={styles.nextIconBackground}>
                    <IonIcon
                      name="arrow-redo-outline"
                      size={19}
                      color={Colors.primary_shades_bg_5}
                    />
                  </View>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </View>
    </CustomCards>
  );
};

const styles = StyleSheet.create({
  invoiceRow: {
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 0,
    backgroundColor: 'transparent',
    position: 'relative',
    overflow: 'hidden',
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
  },
  invoiceContent: {
    flex: 1,
    zIndex: 1,
  },
  invoiceMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  invoiceHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
  },
  invoiceIcon: {
    opacity: 0.95,
    alignSelf: 'center',
    marginTop: 0,
  },
  invoiceIdAndDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flex: 1,
    gap: 20,
  },
  invoiceText: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.primary_shades_bg_5,
    lineHeight: 16,
    letterSpacing: 0.15,
    marginBottom: 0,
    alignSelf: 'center',
    maxWidth: 120,
  },
  invoiceDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'center',
    borderWidth: 1.2,
    borderColor: Colors.primary_shades_bg_5 + '30',
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    minWidth: 100,
  },
  dateIcon: {
    marginRight: 6,
    opacity: 0.75,
    alignSelf: 'center',
  },
  invoiceDate: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_5,
    opacity: 0.85,
    letterSpacing: 0.15,
    lineHeight: 14,
    alignSelf: 'center',
    maxWidth: 100,
  },
  invoiceActions: {
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    flexDirection: 'row',
    gap: 8,
    alignSelf: 'center',
  },
  nextPageButton: {
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  nextIconBackground: {
    borderRadius: 12,
    padding: 7,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.12,
    shadowRadius: 4,
    borderWidth: 1.2,
    borderColor: Colors.primary_shades_bg_5 + '30',
    alignSelf: 'center',
  },
});

export default DespatchListItem;
