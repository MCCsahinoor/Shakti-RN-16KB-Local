import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomCards from '../../../../components/CustomCards';
import {Colors, Fonts} from '../../../../theme/theme';
import {RetailerInvoiceItem} from '../../../../../domain/entities/SakshamCCDistributor/RetailerInvoiceListResponse.entities';

interface StockReceiptItemProps {
  item: RetailerInvoiceItem;
  index: number;
  isDownloading: boolean;
  onDownload: (invoiceId: string) => void;
  onNavigate?: (item: RetailerInvoiceItem) => void;
}

const StockReceiptItem: React.FC<StockReceiptItemProps> = ({
  item,
  index,
  isDownloading,
  onDownload,
  onNavigate,
}) => {
  return (
    <View key={`${item.InvoiceId}-${index}`} style={{marginBottom: 10}}>
      <CustomCards>
        <View style={styles.stockReceiptRow}>
          <View style={styles.stockReceiptContent}>
            <View style={styles.stockReceiptMainRow}>
              <View style={styles.stockReceiptHeaderLeft}>
                <View style={styles.iconAndIdRow}>
                  <FontAwesome5
                    name="receipt"
                    size={14}
                    color={Colors.primary_shades_bg_5}
                    style={styles.stockReceiptIcon}
                  />
                  <View style={styles.stockReceiptIdContainer}>
                    <Text style={styles.stockReceiptText}>
                      {item.InvoiceDisplayId || 'N/A'}
                    </Text>
                    <View style={styles.stockReceiptDateContainer}>
                      <FontAwesome5
                        name="calendar-alt"
                        size={9}
                        color={Colors.primary_shades_bg_5}
                        style={styles.dateIcon}
                      />
                      <Text style={styles.stockReceiptDate}>
                        {item.InvoiceDate || 'N/A'}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              <View style={styles.stockReceiptActions}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => onDownload(item.InvoiceId)}
                  disabled={isDownloading}>
                  <View
                    style={[
                      styles.actionIconContainer,
                      {
                        borderColor: isDownloading
                          ? Colors.color_gray + '30'
                          : Colors.GreenColor + '30',
                      },
                    ]}>
                    <FontAwesome5
                      name="download"
                      size={16}
                      color={
                        isDownloading ? Colors.color_gray : Colors.GreenColor
                      }
                    />
                  </View>
                </TouchableOpacity>

                {onNavigate && (
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => onNavigate(item)}>
                    <View
                      style={[
                        styles.actionIconContainer,
                        {borderColor: Colors.primary_shades_bg_5 + '30'},
                      ]}>
                      <Ionicons
                        name="arrow-redo-outline"
                        size={16}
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
    </View>
  );
};

const styles = StyleSheet.create({
  stockReceiptRow: {
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderWidth: 0,
    backgroundColor: 'transparent',
    position: 'relative',
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
  },
  stockReceiptContent: {
    flex: 1,
    zIndex: 1,
  },
  stockReceiptMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stockReceiptHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  iconAndIdRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginRight: 12,
  },
  stockReceiptIdContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    flex: 1,
  },
  stockReceiptIcon: {
    marginRight: 8,
    opacity: 0.95,
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  stockReceiptText: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.primary_shades_bg_5,
    lineHeight: 16,
    letterSpacing: 0.2,
    marginBottom: 4,
    alignSelf: 'flex-start',
  },
  stockReceiptDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    alignSelf: 'flex-start',
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_5 + '30',
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  dateIcon: {
    marginRight: 6,
    opacity: 0.75,
  },
  stockReceiptDate: {
    fontSize: 9,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_5,
    opacity: 0.85,
    letterSpacing: 0.15,
    lineHeight: 12,
  },
  stockReceiptActions: {
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    marginBottom: 0,
    padding: 1,
  },
  actionIconContainer: {
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderRadius: 12,
    padding: 6,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.12,
    shadowRadius: 4,
    borderWidth: 1.5,
  },
});

export default StockReceiptItem;
