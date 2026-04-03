import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Image,
  Pressable,
} from 'react-native';
import {ConsumerSamplingRepository} from '../../../infrastructure/repositories/ConsumerSampling/ConsumerSampling.repository';
import {ConsumerSamplingDetailsUseCase} from '../../../domain/useCases/ConsumerSampling/ConsumerSamplingDetails.useCase';
import {useUserDetails} from '../../hooks/userDetailsHooks';
import CustomPageHeader from '../../components/Header/CustomPageHeader';
import {CommonToastModel} from '../../utils/ToastMessageModel';
import {IConsumerSamplingDetailsFormatted} from '../../../domain/repositories/IConsumerSamplingRepository';
import CustomCards from '../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../theme/theme';
import {ConsumerSamplingStyles} from './ConsumerSampling.css';
import IonIcon from 'react-native-vector-icons/Ionicons';
import CustomUltraTable from '../../components/CustomUltraTable';
import CustomImageViewer from '../../components/CustomImageViewer';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import {TableColumn} from '../DashboardDetails/GetPageConfig';

const consumerSamplingDetails = new ConsumerSamplingDetailsUseCase(
  new ConsumerSamplingRepository(),
);

const TABLE_COLUMNS: TableColumn[] = [
  {
    header: 'Brand desc',
    dataKey: 'Brand_desc',
    width: 0.9,
    cellType: 'TEXT' as const,
  },
  {
    header: 'Shade Details',
    dataKey: 'Csd_shade_name',
    width: 1,
    cellType: 'TEXT' as const,
  },
  {
    header: 'SKU',
    dataKey: 'Sku_desc',
    width: 2,
    cellType: 'TEXT' as const,
  },
];

interface ConsumerSamplingDetailsProps {
  route?: {
    params: {
      site_id: string;
    };
  };
  navigation?: any;
}

const ConsumerSamplingDetails: React.FC<ConsumerSamplingDetailsProps> = ({
  route,
  navigation,
}) => {
  const samplingId = route?.params?.site_id;
  const {isLoading, userDetails, fetchUserDetails} = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const [consumerSamplingDetailsData, setConsumerSamplingDetailsData] =
    useState<IConsumerSamplingDetailsFormatted['details']>([]);
  const [productSku, setProductSku] = useState<
    IConsumerSamplingDetailsFormatted['product']
  >([]);
  const [siteImages, setSiteImages] = useState<
    IConsumerSamplingDetailsFormatted['images']
  >([]);
  const [showImageViewer, setShowImageViewer] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [isDetailsApiCall, setIsDetailsApiCall] = useState(false);

  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  useEffect(() => {
    if (userDetailsData && userDetailsData.default_dlr_code) {
      getConsumerSamplingDetails();
    }
  }, [userDetailsData]);

  const getConsumerSamplingDetails = async () => {
    try {
      setIsDetailsApiCall(true);
      const res = await consumerSamplingDetails.execute({
        dealerCode: userDetailsData.default_dlr_code,
        sampId: samplingId ?? '',
      });
      if (res.details && res.details.length > 0) {
        setConsumerSamplingDetailsData(res.details);
      } else {
        setConsumerSamplingDetailsData([]);
      }
      if (res.product && res.product.length > 0) {
        setProductSku(res.product);
      } else {
        setProductSku([]);
      }
      if (res.images && res.images.length > 0) {
        setSiteImages(res.images);
      } else {
        setSiteImages([]);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
      return null;
    } finally {
      setIsDetailsApiCall(false);
    }
  };

  const preViewData = (url: string) => {
    setPreviewUrl(url);
    setShowImageViewer(true);
  };

  if (isDetailsApiCall) {
    return (
      <React.Fragment>
        <CustomInnerPageHeader
          navigation={navigation}
          headerTitle={'Consumer Sampling Details'}
          height={90}
        />
        <View style={{padding: 10}}>
          <CustomShimmerEffect
            count={1}
            height={150}
            width="100%"
            borderRadius={8}
          />
          <CustomShimmerEffect
            count={1}
            height={80}
            width="100%"
            borderRadius={8}
          />
          <CustomShimmerEffect
            count={1}
            height={100}
            width="100%"
            borderRadius={8}
          />
        </View>
      </React.Fragment>
    );
  }

  return (
    <React.Fragment>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Consumer Sampling Details'}
        height={90}
      />
      <ScrollView style={{padding: 10}}>
        {consumerSamplingDetailsData.map((item: any, index: number) => (
          <View style={{marginBottom: 10}} key={index}>
            <CustomCards>
              <LinearGradient
                style={{borderRadius: 8}}
                colors={[
                  Colors.primary_shades_bg_3,
                  Colors.primary_shades_bg_5,
                ]}>
                <View style={ConsumerSamplingStyles.headerContainer}>
                  <View style={ConsumerSamplingStyles.periodContainer}>
                    <Text
                      style={{
                        ...ConsumerSamplingStyles.periodText,
                        width: '100%',
                      }}>
                      {' '}
                      {item.Dealer_name}{' '}
                    </Text>
                  </View>
                </View>
              </LinearGradient>

              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <View style={ConsumerSamplingStyles.typeContainer}>
                  <IonIcon
                    name="pin"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                    style={ConsumerSamplingStyles.detailIcon}
                  />
                  <Text style={ConsumerSamplingStyles.typeLabel}>Region: </Text>
                  <Text style={ConsumerSamplingStyles.typeValue}>
                    {item.Regn_new}
                  </Text>
                </View>

                <View style={ConsumerSamplingStyles.typeContainer}>
                  <IonIcon
                    name="locate"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                    style={ConsumerSamplingStyles.detailIcon}
                  />
                  <Text style={ConsumerSamplingStyles.typeLabel}>Depot: </Text>
                  <Text style={ConsumerSamplingStyles.typeValue}>
                    {item.Depot_name}
                  </Text>
                </View>
              </View>

              <View style={ConsumerSamplingStyles.typeContainer}>
                <IonIcon
                  name="checkmark-done"
                  size={12}
                  color={Colors.primary_shades_bg_3}
                  style={ConsumerSamplingStyles.detailIcon}
                />
                <Text style={ConsumerSamplingStyles.typeLabel}>
                  Sampling Id:{' '}
                </Text>
                <Text style={ConsumerSamplingStyles.typeValue}>
                  {item.Samp_id}
                </Text>
              </View>
              <View style={ConsumerSamplingStyles.typeContainer}>
                <IonIcon
                  name="calendar"
                  size={12}
                  color={Colors.primary_shades_bg_3}
                  style={ConsumerSamplingStyles.detailIcon}
                />
                <Text style={ConsumerSamplingStyles.typeLabel}>
                  Sampling Date:{' '}
                </Text>
                <Text style={ConsumerSamplingStyles.typeValue}>
                  {item.Samp_date}
                </Text>
              </View>
              <View style={ConsumerSamplingStyles.typeContainer}>
                <IonIcon
                  name="person"
                  size={12}
                  color={Colors.primary_shades_bg_3}
                  style={ConsumerSamplingStyles.detailIcon}
                />
                <Text style={ConsumerSamplingStyles.typeLabel}>
                  Customer Name:{' '}
                </Text>
                <Text style={ConsumerSamplingStyles.typeValue}>
                  {item.Customer_name}
                </Text>
              </View>
              <View style={ConsumerSamplingStyles.typeContainer}>
                <IonIcon
                  name="location"
                  size={12}
                  color={Colors.primary_shades_bg_3}
                  style={ConsumerSamplingStyles.detailIcon}
                />
                <Text style={ConsumerSamplingStyles.typeLabel}>
                  Customer Address:{' '}
                </Text>
                <Text style={ConsumerSamplingStyles.typeValue}>
                  {item.Customer_address}
                </Text>
              </View>
              <View style={ConsumerSamplingStyles.typeContainer}>
                <IonIcon
                  name="pricetag"
                  size={12}
                  color={Colors.primary_shades_bg_3}
                  style={ConsumerSamplingStyles.detailIcon}
                />
                <Text style={ConsumerSamplingStyles.typeLabel}>
                  Brand Name:{' '}
                </Text>
                <Text style={ConsumerSamplingStyles.typeValue}>Brand Name</Text>
              </View>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <View style={ConsumerSamplingStyles.typeContainer}>
                  <IonIcon
                    name="document"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                    style={ConsumerSamplingStyles.detailIcon}
                  />
                  <Text style={ConsumerSamplingStyles.typeLabel}>
                    CN Number:{' '}
                  </Text>
                  <Text style={ConsumerSamplingStyles.typeValue}>
                    {item.Credit_note_number}
                  </Text>
                </View>
                <View style={ConsumerSamplingStyles.typeContainer}>
                  <IonIcon
                    name="calendar"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                    style={ConsumerSamplingStyles.detailIcon}
                  />
                  <Text style={ConsumerSamplingStyles.typeLabel}>
                    CN Date:{' '}
                  </Text>
                  <Text style={ConsumerSamplingStyles.typeValue}>
                    {item.Credit_note_date}
                  </Text>
                </View>
              </View>
            </CustomCards>
          </View>
        ))}

        <CustomUltraTable
          data={productSku}
          columns={TABLE_COLUMNS}
          fontSize={12}
          autoAdjustRowHeight={true}
        />

        <View style={{marginVertical: 10}}>
          <CustomCards>
            <LinearGradient
              style={{borderRadius: 8}}
              colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
              <View style={ConsumerSamplingStyles.headerContainer}>
                <View style={ConsumerSamplingStyles.periodContainer}>
                  <Text
                    style={{
                      ...ConsumerSamplingStyles.periodText,
                      width: '100%',
                    }}>
                    Site Images
                  </Text>
                </View>
              </View>
            </LinearGradient>
            <View style={ConsumerSamplingStyles.imageGridContainer}>
              {siteImages.length > 0 ? (
                <React.Fragment>
                  {siteImages.map((item: any, index: number) => (
                    <View key={index} style={ConsumerSamplingStyles.imageItem}>
                      <Pressable onPress={() => preViewData(item.Site_img)}>
                        <Image
                          source={{uri: item.Site_img}}
                          style={ConsumerSamplingStyles.siteImage}
                        />
                      </Pressable>
                    </View>
                  ))}
                </React.Fragment>
              ) : (
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      ...ConsumerSamplingStyles.periodText,
                      width: '100%',
                    }}>
                    No images found
                  </Text>
                </View>
              )}
            </View>
          </CustomCards>
        </View>
      </ScrollView>

      {showImageViewer && (
        <CustomImageViewer
          imagesList={siteImages.map((item: any) => ({
            url: item.Site_img,
            title: item.Site_img,
          }))}
          singleImage={{url: previewUrl || '', title: ''}}
          sendDataToParent={setShowImageViewer}
        />
      )}
    </React.Fragment>
  );
};

export default ConsumerSamplingDetails;
