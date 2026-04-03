import {useEffect, useState} from 'react';
import {XpLeadQuotationListResponse} from '../../../../domain/entities/XpLeadEntry/XpLeadQuotationList.entities';
import {XpLeadsRepository} from '../../../../infrastructure/repositories/XpLeads/XpLeadsRepository';
import {StyleSheet, Text, View, ScrollView} from 'react-native';
import {RouteProp} from '@react-navigation/native';
import {Colors, Fonts} from '../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import CustomCards from '../../../components/CustomCards';
import XpLeadQuotationShimmer from './Components/XpLeadQuotationShimmer';
import XpLeadOrderListShimmer from './Components/XpLeadOrderListShimmer';
import XpLeadQuotationListItem from './Components/XpLeadQuotationListItem';
import XpLeadOrderListItem from './Components/XpLeadOrderListItem';
import NoDataFound from '../../../components/NoDataFound';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomDownloadModal from '../../../components/CustomDownloadModal';
import RNFS from 'react-native-fs';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CustomPdfViewer from '../../../components/CustomPdfViewer';
import {XpLeadOrderHeaderListResponse} from '../../../../domain/entities/XpLeadEntry/XpLeadOrderHeaderList.entities';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';

const XpLeadQuotANDOrderList = ({
  route,
  navigation,
}: {
  route: RouteProp<{params: {leadInfo: any}}>;
  navigation: any;
}) => {
  const [quotationList, setQuotationList] = useState<
    XpLeadQuotationListResponse[]
  >([]);
  const [orderHeaderList, setOrderHeaderList] = useState<
    XpLeadOrderHeaderListResponse[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [pdfFilePath, setPdfFilePath] = useState<string | null>(null);
  const xpLeadsRepository = new XpLeadsRepository();

  useEffect(() => {
    if (route?.params?.leadInfo?.lead_id) {
      getQuotationAndOrderList();
    }
  }, []);

  const getQuotationAndOrderList = async () => {
    setIsLoading(true);
    try {
      const res = await xpLeadsRepository.GetQuotationDetailsByLeadId({
        leadId: route.params.leadInfo.lead_id,
      });
      if (res.QuotationList.length > 0) {
        setQuotationList(res.QuotationList);
      }
      if (res.OrderHeaderList.length > 0) {
        setOrderHeaderList(res.OrderHeaderList);
      }
    } catch (error) {
      console.log('error', error);
    } finally {
      setIsLoading(false);
    }
  };

  const downloadAndOpenPdf = async (url: string) => {
    if (!url) {
      CommonToastModel('error', 'Invalid PDF URL', 3000);
      return;
    }
    try {
      setShowDownloadModal(true);
      const fileName = url.substring(url.lastIndexOf('/') + 1) || 'file.pdf';
      const downloadPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

      const download = RNFS.downloadFile({fromUrl: url, toFile: downloadPath});
      const response = await download.promise;

      if (response.statusCode === 200) {
        const exists = await RNFS.exists(downloadPath);
        if (exists) {
          const stat = await RNFS.stat(downloadPath);
          if (stat.size && stat.size > 0) {
            CommonToastModel('success', 'Downloaded successfully', 3000);
            setPdfFilePath(downloadPath);
            setShowPdfViewer(true);
          } else {
            throw new Error('Downloaded file is empty');
          }
        } else {
          throw new Error('File not found after download');
        }
      } else {
        throw new Error('Download failed');
      }
    } catch (err) {
      CommonToastModel('error', 'Failed to download file', 3000);
    } finally {
      setShowDownloadModal(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      {showPdfViewer && pdfFilePath ? (
        <CustomPdfViewer
          visible={showPdfViewer}
          filePath={pdfFilePath}
          onClose={() => {
            setShowPdfViewer(false);
            setPdfFilePath(null);
          }}
          showShare={true}
        />
      ) : null}
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Quotations'}
        borderRadius={10}
      />
      <ScrollView contentContainerStyle={{padding: 10}}>
        {/* Customer card */}
        <View>
          <CustomCards>
            <LinearGradient
              colors={[Colors.GreenColor, Colors.color_dark_green]}
              style={styles.compactHeaderGradient}>
              <View style={styles.compactHeaderRow}>
                <Icon
                  name="briefcase"
                  size={16}
                  color={Colors.full_white}
                  style={{marginRight: 8}}
                />
                <Text style={styles.compactHeaderTitle}>
                  {route?.params?.leadInfo?.lead_id || '--'}
                </Text>
              </View>
            </LinearGradient>
            <View style={styles.modernCardBody}>
              <View style={styles.modernInfoRow}>
                <View style={styles.modernIconContainer}>
                  <Icon
                    name="person-outline"
                    size={18}
                    color={Colors.primary_shades_bg_5}
                  />
                </View>
                <View style={styles.modernInfoContent}>
                  <Text style={styles.modernInfoLabel}>Lead Name</Text>
                  <Text style={styles.modernInfoValue}>
                    {route?.params?.leadInfo?.contact_name || '--'}
                  </Text>
                </View>
              </View>
              <View style={styles.dividerLine} />
              <View style={styles.modernInfoRow}>
                <View style={styles.modernIconContainer}>
                  <Icon
                    name="calendar-outline"
                    size={18}
                    color={Colors.primary_shades_bg_5}
                  />
                </View>
                <View style={styles.modernInfoContent}>
                  <Text style={styles.modernInfoLabel}>Created Date</Text>
                  <Text style={styles.modernInfoValue}>
                    {route?.params?.leadInfo?.la_date || '--'}
                  </Text>
                </View>
              </View>
            </View>
          </CustomCards>
        </View>

        {/* Quotation list */}
        <View style={styles.modernSectionHeader}>
          <View style={styles.sectionHeaderIconContainer}>
            <Icon
              name="document-text"
              size={16}
              color={Colors.color_dark_green}
            />
          </View>
          <Text style={styles.modernSectionTitle}>Quotation List</Text>
        </View>
        {isLoading ? (
          <View>
            <CustomShimmerEffect
              count={1}
              customComponent={<XpLeadQuotationShimmer />}
              height={350}
              width="100%"
              borderRadius={8}
            />
          </View>
        ) : quotationList.length === 0 ? (
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <NoDataFound isApiCall={true} />
          </View>
        ) : (
          <View>
            {quotationList.length > 0 &&
              quotationList.map((quotation, idx) => (
                <XpLeadQuotationListItem
                  key={quotation.QuotId + '-' + idx}
                  quotation={quotation}
                  leadId={route?.params?.leadInfo?.lead_id}
                  styles={styles}
                  onOpenPdf={url => downloadAndOpenPdf(url)}
                />
              ))}
          </View>
        )}

        {/* Orders */}
        <View style={styles.modernSectionHeader}>
          <View style={styles.sectionHeaderIconContainer}>
            <Icon name="cube" size={16} color={Colors.color_dark_green} />
          </View>
          <Text style={styles.modernSectionTitle}>Order List</Text>
        </View>
        {isLoading ? (
          <View>
            <CustomShimmerEffect
              count={1}
              customComponent={<XpLeadOrderListShimmer />}
              height={350}
              width="100%"
              borderRadius={8}
            />
          </View>
        ) : orderHeaderList.length === 0 ? (
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <NoDataFound isApiCall={true} />
          </View>
        ) : (
          <View>
            {orderHeaderList.length > 0 &&
              orderHeaderList.map(order => (
                <XpLeadOrderListItem
                  key={order.OhId}
                  order={order}
                  styles={styles}
                  onPress={() =>
                    navigation.navigate('MainStack', {
                      screen: COMMON_APP_ROUTE_NAME.XpOrderDtlList,
                      params: {orderInfo: order},
                    })
                  }
                />
              ))}
          </View>
        )}
      </ScrollView>
      <CustomDownloadModal
        visible={showDownloadModal}
        onRequestClose={() => setShowDownloadModal(false)}
        title="Downloading Quotation"
        subtitle="Please wait while we prepare your quotation"
        progressText="Processing..."
        footerText="Your quotation will be ready shortly"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  compactHeaderGradient: {
    borderRadius: 10,
  },
  compactHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  compactHeaderTitle: {
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 14,
    lineHeight: 17,
  },
  modernCardBody: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  modernInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  modernIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${Colors.primary_shades_bg_5}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  modernInfoContent: {
    flex: 1,
  },
  modernInfoLabel: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    marginBottom: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  modernInfoValue: {
    fontSize: 13,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsMedium,
  },
  dividerLine: {
    height: 1,
    backgroundColor: Colors.full_whiteLThree,
    marginVertical: 2,
  },
  modernSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginTop: 8,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: Colors.GreenColor + '20',
    borderLeftWidth: 4,
    borderLeftColor: Colors.color_dark_green,
  },
  sectionHeaderIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: `${Colors.color_dark_green}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  modernSectionTitle: {
    flex: 1,
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
    lineHeight: 20,
  },

  // Quotation Styles
  modernQuotHeader: {
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quotHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  quotIdText: {
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 12,
    lineHeight: 18,
  },
  modernQuotBody: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  quotInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    gap: 20,
  },
  quotInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  smallIconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: `${Colors.primary_shades_bg_5}10`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  quotInfoLabel: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    textTransform: 'uppercase',
  },
  quotInfoValue: {
    fontSize: 11,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsMedium,
    marginTop: 2,
  },
  quotAmountValue: {
    fontSize: 13,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsBold,
    marginTop: 2,
  },

  // Order Styles
  modernOrderHeader: {
    borderRadius: 8,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  orderHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  orderIdText: {
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 13,
    lineHeight: 17,
  },
  modernOrderBody: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  orderInfoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  orderGridItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  orderInfoLabel: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    textTransform: 'uppercase',
  },
  orderInfoValue: {
    fontSize: 11,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsMedium,
    marginTop: 2,
  },
  orderValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primary_tints_bg_8,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 8,
  },
  orderValueBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  orderValueLabel: {
    fontSize: 11,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 16,
  },
  orderValueAmount: {
    fontSize: 14,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsBold,
  },
  quotStatusBadge: {
    backgroundColor: Colors.full_white + '20',
    borderWidth: 1,
    borderColor: Colors.full_white + '30',
    borderRadius: 14,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  quotStatusBadgeText: {
    color: Colors.full_white,
    fontSize: 10,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  headerIconButton: {
    width: 30,
    height: 30,
    borderRadius: 16,
    backgroundColor: Colors.full_white + '20',
    borderWidth: 1,
    borderColor: Colors.full_white + '30',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default XpLeadQuotANDOrderList;
