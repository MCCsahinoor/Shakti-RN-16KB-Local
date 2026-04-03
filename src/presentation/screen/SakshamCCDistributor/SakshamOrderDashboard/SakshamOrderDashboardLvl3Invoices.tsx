import { View, Text, StyleSheet, ScrollView } from 'react-native';
import React, { useState, useEffect } from 'react';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { Colors, Fonts } from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { formatIndianCurrency } from '../../../utils/formatIndianCurrency';

const SakshamOrderDashboardLvl3Invoices = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const { navParams } = route.params || {};
  const [skuList, setSkuList] = useState<any[]>([]);

  useEffect(() => {
    if (navParams?.lvlThreeSKUList) {
      setSkuList([...navParams.lvlThreeSKUList]);
    }
  }, [navParams]);

  const RetailerInfo = () => {
    if (!navParams?.lvlThreeRtlrList?.[0]) return null;

    const retailer = navParams.lvlThreeRtlrList[0];
    return (
      <View style={styles.wrapper}>
        <CustomCards style={styles.cardBox}>
          <LinearGradient
            colors={[
              Colors.primary_shades_bg_1,
              Colors.primary_shades_bg_3,
              Colors.primary_shades_bg_5,
            ]}
            style={styles.retailerGradient}>
            <View style={styles.retailerGradientContent}>
              <View style={styles.premiumPattern}>
                <View style={styles.patternCircle1} />
                <View style={styles.patternCircle2} />
                <View style={styles.patternCircle3} />
              </View>
              <View style={styles.retailerContent}>
                <FontAwesome5
                  name="store"
                  size={18}
                  color={Colors.full_white}
                  style={styles.retailerIcon}
                />
                <Text style={styles.retailerText}>
                  {retailer.dlr_dealer_name} ({retailer.ih_retailer_code})
                </Text>
              </View>
            </View>
          </LinearGradient>
        </CustomCards>
      </View>
    );
  };

  const InvoiceDetails = () => {
    if (!navParams?.inv_dtls?.[0]) return null;

    const invoice = navParams.inv_dtls[0];
    return (
      <View style={styles.wrapper}>
        <CustomCards style={styles.cardBox}>
          <LinearGradient
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            style={styles.invoiceGradient}>
            <View style={styles.invoiceGradientContent}>
              <FontAwesome5
                name="receipt"
                size={16}
                color={Colors.full_white}
                style={styles.invoiceIcon}
              />
              <Text style={styles.invoiceId}>{navParams.inv_id}</Text>
            </View>
          </LinearGradient>
          <View style={styles.invoiceContent}>
            <View style={styles.invoiceGrid}>
              <View style={styles.invoiceColumn}>
                <View style={[styles.valueBox, styles.dateBox]}>
                  <View style={styles.valueRow}>
                    <FontAwesome5
                      name="calendar-alt"
                      size={14}
                      color={Colors.primary_shades_bg_5}
                      style={styles.valueIcon}
                    />
                    <Text
                      style={[
                        styles.invoiceValue,
                        { color: Colors.primary_shades_bg_5 },
                      ]}>
                      {invoice.inv_date}
                    </Text>
                  </View>
                  <Text style={styles.invoiceLabel}>Invoice Date</Text>
                </View>
              </View>
              <View style={styles.invoiceColumn}>
                <View style={[styles.valueBox, styles.totalBox]}>
                  <View style={styles.valueRow}>
                    <FontAwesome5
                      name="rupee-sign"
                      size={14}
                      color={Colors.GreenColor}
                      style={styles.valueIcon}
                    />
                    <Text
                      style={[styles.invoiceValue, { color: Colors.GreenColor }]}>
                      {formatIndianCurrency(invoice.INV_VAL)}
                    </Text>
                  </View>
                  <Text style={styles.invoiceLabel}>Total Value</Text>
                </View>
              </View>
              <View style={styles.invoiceColumn}>
                <View style={[styles.valueBox, styles.selfBox]}>
                  <View style={styles.valueRow}>
                    <FontAwesome5
                      name="rupee-sign"
                      size={14}
                      color={Colors.color_purple}
                      style={styles.valueIcon}
                    />
                    <Text
                      style={[
                        styles.invoiceValue,
                        { color: Colors.color_purple },
                      ]}>
                      {formatIndianCurrency(invoice.TOT_INV)}
                    </Text>
                  </View>
                  <Text style={styles.invoiceLabel}>Self Serviced</Text>
                </View>
              </View>
            </View>
          </View>
        </CustomCards>
      </View>
    );
  };

  const SKUList = () => {
    if (!navParams?.inv_dtls?.[0] || !skuList.length) return null;

    const currentInvoiceId = navParams.inv_dtls[0].ih_invoice_id;

    return skuList
      .filter(item => item.ih_invoice_id === currentInvoiceId)
      .map((item, index) => (
        <View key={index} style={styles.wrapper}>
          <CustomCards style={styles.skuCardBox}>
            <View style={styles.skuContent}>
              <View style={styles.skuHeader}>
                <FontAwesome5
                  name="cube"
                  size={14}
                  color={Colors.primary_shades_bg_5}
                  style={styles.skuIcon}
                />
                <Text style={styles.skuTitle}>{item.sku_desc}</Text>
              </View>
              <View style={styles.skuDetails}>
                <View style={styles.skuInfoRow}>
                  <View style={styles.skuCodeContainer}>
                    <Text style={styles.skuCode}>{item.sku_code}</Text>
                  </View>
                  <View style={styles.pricePill}>
                    <FontAwesome5
                      name="rupee-sign"
                      size={12}
                      color={Colors.GreenColor}
                      style={styles.priceIcon}
                    />
                    <Text style={styles.pricePillText}>
                      {formatIndianCurrency(item.sku_dnp)}
                    </Text>
                  </View>
                  <View style={styles.nopPill}>
                    <Text style={styles.nopPillLabel}>NOP</Text>
                    <Text style={styles.nopPillValue}>
                      {item.id_nop || '0'}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </CustomCards>
        </View>
      ));
  };

  return (
    <View style={styles.container}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Invoice Details'}
        borderRadius={10}
      />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {RetailerInfo()}
          {InvoiceDetails()}
          {SKUList()}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 10,
  },
  wrapper: {
    marginBottom: 12,
  },
  cardBox: {
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: Colors.primary_tints_bg_10,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    marginBottom: 6,
    overflow: 'hidden',
  },
  retailerGradient: {
    borderRadius: 8,
  },
  retailerGradientContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 8,
    position: 'relative',
  },
  premiumPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  patternCircle1: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.full_white + '20',
  },
  patternCircle2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.full_white + '10',
  },
  patternCircle3: {
    position: 'absolute',
    top: '50%',
    right: '20%',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.full_white + '12',
  },
  retailerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  retailerIcon: {
    marginRight: 12,
  },
  retailerText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.full_white,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    flex: 1,
  },
  invoiceGradient: {
    borderRadius: 8,
  },
  invoiceGradientContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 8,
    position: 'relative',
  },
  invoiceIcon: {
    marginRight: 10,
  },
  invoiceId: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.full_white,
    flex: 1,
    lineHeight: 16,
  },
  invoiceContent: {
    padding: 18,
    backgroundColor: Colors.full_white,
  },
  invoiceGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  invoiceColumn: {
    flex: 1,
    alignItems: 'center',
  },
  valueBox: {
    width: '95%',
    aspectRatio: 1.8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    marginHorizontal: 2,
    paddingVertical: 10,
    paddingHorizontal: 6,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    borderWidth: 2,
    backgroundColor: Colors.full_white,
  },
  dateBox: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderColor: Colors.primary_shades_bg_5,
  },
  totalBox: {
    backgroundColor: Colors.GreenColor + '15',
    borderColor: Colors.GreenColor,
  },
  selfBox: {
    backgroundColor: Colors.color_purple + '15',
    borderColor: Colors.color_purple,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  valueIcon: {
    marginRight: 4,
  },
  invoiceValue: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsBold,
    marginBottom: 2,
    lineHeight: 12,
  },
  invoiceLabel: {
    fontSize: 9,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.lightGreyText,
    textAlign: 'center',
    lineHeight: 12,
  },
  skuCardBox: {
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: Colors.primary_tints_bg_10,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    marginBottom: 6,
  },
  skuContent: {
    padding: 10,
  },
  skuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  skuIcon: {
    marginRight: 10,
  },
  skuTitle: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.textColor,
    flex: 1,
    lineHeight: 18,
  },
  skuDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  skuInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  skuCodeContainer: {
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
    justifyContent: 'center',
  },
  skuCode: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_5,
    fontWeight: '600',
    lineHeight: 16,
  },
  pricePill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.GreenColor + '15',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: Colors.GreenColor + '30',
    marginLeft: 4,
  },
  pricePillText: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.GreenColor,
    marginLeft: 2,
    lineHeight: 16,
  },
  nopPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '40',
    marginLeft: 4,
  },
  nopPillLabel: {
    fontSize: 9,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_5,
    marginRight: 5,
    lineHeight: 12,
  },
  nopPillValue: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.primary_shades_bg_5,
    lineHeight: 16,
  },
  priceIcon: {
    marginRight: 4,
  },
});

export default SakshamOrderDashboardLvl3Invoices;
