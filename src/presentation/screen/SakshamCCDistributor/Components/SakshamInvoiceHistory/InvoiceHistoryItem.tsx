import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import IonIcon from 'react-native-vector-icons/Ionicons';
import CustomCards from '../../../../components/CustomCards';
import {Colors, Fonts} from '../../../../theme/theme';
import {InvoiceHistoryItem as InvoiceHistoryItemType} from '../../../../../domain/entities/SakshamCCDistributor/InvoiceHistory.entities';

interface InvoiceHistoryItemProps {
  invoice: InvoiceHistoryItemType;
  index: number;
  isDownloading: boolean;
  onDownload: (invoiceId: string) => void;
  onNavigate?: (invoice: InvoiceHistoryItemType) => void;
}

const InvoiceHistoryItem: React.FC<InvoiceHistoryItemProps> = ({
  invoice,
  index,
  isDownloading,
  onDownload,
  onNavigate,
}) => {
  return (
    <CustomCards key={`${invoice.InvoiceId}-${index}`}>
      <View style={styles.invoiceRow}>
        <View style={styles.invoiceContent}>
          <View style={styles.invoiceMainRow}>
            <View style={styles.invoiceHeaderLeft}>
              <View style={styles.iconAndIdRow}>
                <FontAwesome5
                  name="receipt"
                  size={14}
                  color={Colors.primary_shades_bg_5}
                  style={styles.invoiceIcon}
                />
                <View style={styles.invoiceIdContainer}>
                  <Text style={styles.invoiceText}>
                    {invoice.InvoiceDisplayId}
                  </Text>
                  <View style={styles.invoiceDateContainer}>
                    <FontAwesome5
                      name="calendar-alt"
                      size={9}
                      color={Colors.primary_shades_bg_5}
                      style={styles.dateIcon}
                    />
                    <Text style={styles.invoiceDate}>
                      {invoice.InvoiceDate}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
            <View style={styles.invoiceActions}>
              {/* Inline watermark for Berger invoices */}
              {invoice.InvoiceType === 'berger' ? (
                <Image
                  source={require('../../../../assets/images/berger1001.png')}
                  style={styles.inlineLogo}
                  resizeMode="contain"
                />
              ) : (
                <Image
                  source={require('../../../../assets/images/warehouse.png')}
                  style={{
                    ...styles.inlineLogo,
                    width: 40,
                    height: 40,
                    opacity: 0.9,
                  }}
                  resizeMode="contain"
                />
              )}
              {invoice.ConfirmedYN !== 'Y' ? (
                <TouchableOpacity style={styles.actionButton}>
                  <View
                    style={{
                      ...styles.actionIconContainer,
                      borderColor: Colors.RedColor + '30',
                    }}>
                    <FontAwesome5
                      name="times-circle"
                      size={20}
                      color={Colors.RedColor}
                    />
                  </View>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => onDownload(invoice.InvoiceId)}
                  disabled={isDownloading}>
                  <View
                    style={{
                      ...styles.actionIconContainer,
                      borderColor: Colors.GreenColor + '30',
                    }}>
                    <FontAwesome5
                      name={isDownloading ? 'spinner' : 'cloud-download-alt'}
                      size={20}
                      color={Colors.GreenColor}
                      style={isDownloading ? {opacity: 0.7} : {}}
                    />
                  </View>
                </TouchableOpacity>
              )}
              {/* Navigation Arrow Icon */}
              {onNavigate && (
                <TouchableOpacity
                  onPress={() => onNavigate(invoice)}
                  style={styles.nextPageButton}
                  hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}>
                  <View style={styles.nextIconBackground}>
                    <IonIcon
                      name="arrow-redo-outline"
                      size={20}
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
  invoiceContent: {
    flex: 1,
    zIndex: 1,
  },
  invoiceMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  invoiceHeaderLeft: {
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
  invoiceIdContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    flex: 1,
  },
  invoiceIcon: {
    marginRight: 8,
    opacity: 0.95,
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  invoiceText: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.primary_shades_bg_5,
    lineHeight: 16,
    letterSpacing: 0.2,
    marginBottom: 4,
    alignSelf: 'flex-start',
  },
  invoiceDateContainer: {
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
  invoiceDate: {
    fontSize: 9,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_5,
    opacity: 0.85,
    letterSpacing: 0.15,
    lineHeight: 12,
  },
  inlineLogo: {
    width: 60,
    height: 60,
    marginRight: 8,
    alignSelf: 'center',
  },
  invoiceActions: {
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    flexDirection: 'row',
  },
  actionButton: {
    marginBottom: 0,
    padding: 1,
    marginRight: 4,
  },
  actionIconContainer: {
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderRadius: 12,
    padding: 6,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.12,
    shadowRadius: 4,
    // elevation: 3,
    borderWidth: 1.5,
  },
  nextPageButton: {
    marginLeft: 12,
    padding: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextIconBackground: {
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderRadius: 12,
    padding: 6,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.12,
    shadowRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_5 + '30',
  },
});

export default InvoiceHistoryItem;
