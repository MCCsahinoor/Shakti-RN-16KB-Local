import React, {useCallback, useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import {SakshamStockReceiptRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamStockReceiptRepository';
import {RetailerInvoiceMRUpdateUseCase} from '../../../../domain/useCases/SakshamCCDistributor/RetailerInvoiceMRUpdateUseCase';
import {RetailerInvoiceGetDetailUseCase} from '../../../../domain/useCases/SakshamCCDistributor/RetailerInvoiceGetDetailUseCase';
import {useFocusEffect} from '@react-navigation/native';
import {
  IGetStockReceiptDetailParams,
  IGetStockReceiptMRUpdateParams,
} from '../../../../domain/repositories/ISakshamStockReceiptRepository';
import {RetailerInvoiceDetailItem} from '../../../../domain/entities/SakshamCCDistributor/RetailerInvoiceDetailItem.entities';
import {RetailerInvoiceHeaderItem} from '../../../../domain/entities/SakshamCCDistributor/RetailerInvoiceHeaderItem.entities';
import CustomCards from '../../../components/CustomCards';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import {Colors, Fonts} from '../../../theme/theme';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import SakshamStockReceiptDetailsShimmer from '../Components/SakshamStockReceipt/SakshamStockReceiptDetailsShimmer';
import CustomSubmitModal from '../../../components/CustomSubmitModal';
import CustomImageFilePicker from '../../../components/CustomImageFilePicker';

// Import new components
import DealerInfoCard from '../Components/SakshamStockReceipt/DealerInfoCard';
import StockReceiptItemCard from '../Components/SakshamStockReceipt/StockReceiptItemCard';
import SakshamStockReceiptFooter from '../Components/SakshamStockReceipt/SakshamStockReceiptFooter';
import CustomImageViewer from '../../../components/CustomImageViewer';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../store';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';

interface InvoiceSkuItem {
  HeaderId: string;
  SkuCode: string;
  SkuDescription: string;
  SkuDnp: number;
  SkuDiscountPercent: number;
  SkuGstRate: number;
  Nop: number;
  MrNop: number;
  NopStep: number;
  ListOrderEntryInvoiceRetailerGetDtlsModel: any | null;
  nop: number;
  totalItemVal: number;
}

interface CheckoutData {
  invoice_id: string;
  img: string;
  remarks: string;
  invoice_entry_mr_dtl: Array<{
    id_hdr_id: string;
    id_sku_code: string;
    id_mr_nop: number;
  }>;
}

const SakshamStockReceiptDetails = ({route, navigation}: any) => {
  const {stockReceipt} = route.params || {};
  const dispatch = useDispatch<AppDispatch>();
  const [stockReceiptDetails, setStockReceiptDetails] = useState<any>(null);
  const [invoiceSkuList, setInvoiceSkuList] = useState<InvoiceSkuItem[]>([]);
  const [invoiceSkuOrgnList, setInvoiceSkuOrgnList] = useState<
    InvoiceSkuItem[]
  >([]);
  const [totalOrderValue, setTotalOrderValue] = useState<number>(0);
  const [display, setDisplay] = useState<boolean>(false);
  const [docImage, setDocImage] = useState<string>('');
  const [remarks, setRemarks] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isImagePickerVisible, setIsImagePickerVisible] = useState(false);
  const [showImageViewer, setShowImageViewer] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  const sakshamStockReceiptRepository = new SakshamStockReceiptRepository();
  const retailerInvoiceGetDetailsUseCase = new RetailerInvoiceGetDetailUseCase(
    sakshamStockReceiptRepository,
  );
  const retailerInvoiceMRUpdateUseCase = new RetailerInvoiceMRUpdateUseCase(
    sakshamStockReceiptRepository,
  );

  useFocusEffect(
    useCallback(() => {
      if (stockReceipt && stockReceipt.InvoiceId) {
        getStockReceiptDetails();
      }
    }, [stockReceipt]),
  );

  const actualTotal = (
    skuDnp: number,
    skuNop: number,
    skuDiscountPercent: number,
    skuGstRate: number,
  ): number => {
    return (
      (Number(skuDnp) * ((100 - Number(skuDiscountPercent)) / 100) +
        (Number(skuDnp) *
          ((100 - Number(skuDiscountPercent)) / 100) *
          Number(skuGstRate)) /
          100) *
      Number(skuNop)
    );
  };

  const calculateTotalOrderValue = (skuList: InvoiceSkuItem[]): number => {
    let total = 0;
    skuList.forEach(item => {
      total += actualTotal(
        item.SkuDnp,
        item.nop,
        item.SkuDiscountPercent,
        item.SkuGstRate,
      );
    });
    return total;
  };

  const checkDisplayStatus = (
    skuList: InvoiceSkuItem[],
    originalList: InvoiceSkuItem[],
  ): boolean => {
    for (let i = 0; i < originalList.length; i++) {
      for (let j = 0; j < skuList.length; j++) {
        if (originalList[i].SkuCode === skuList[j].SkuCode) {
          if (originalList[i].MrNop === skuList[j].nop) {
            return false;
          } else {
            return true;
          }
        }
      }
    }
    return false;
  };

  const addItem = (item: InvoiceSkuItem) => {
    const updatedList = invoiceSkuList.map(skuItem => {
      if (skuItem.SkuCode === item.SkuCode) {
        const newNop = skuItem.nop + Number(skuItem.NopStep);
        const totalItemVal = Number(skuItem.SkuDnp) * newNop;
        return {
          ...skuItem,
          nop: newNop,
          totalItemVal: totalItemVal,
        } as InvoiceSkuItem;
      }
      return skuItem;
    });

    setInvoiceSkuList(updatedList);
    const newTotal = calculateTotalOrderValue(updatedList);
    setTotalOrderValue(newTotal);
    setDisplay(checkDisplayStatus(updatedList, invoiceSkuOrgnList));
  };

  const removeItem = (item: InvoiceSkuItem) => {
    const updatedList = invoiceSkuList.map(skuItem => {
      if (skuItem.SkuCode === item.SkuCode) {
        const newNop = Math.max(0, skuItem.nop - Number(skuItem.NopStep));
        const totalItemVal = Number(skuItem.SkuDnp) * newNop;
        return {
          ...skuItem,
          nop: newNop,
          totalItemVal: totalItemVal,
        } as InvoiceSkuItem;
      }
      return skuItem;
    });
    setInvoiceSkuList(updatedList);
    const newTotal = calculateTotalOrderValue(updatedList);
    setTotalOrderValue(newTotal);
    setDisplay(checkDisplayStatus(updatedList, invoiceSkuOrgnList));
  };

  const handleSkuChange = (item: InvoiceSkuItem, newNop: string) => {
    let nopValue = Number(newNop) || 0;
    if (nopValue === 0) {
      item.nop = 0;
    } else if (nopValue % item.NopStep !== 0) {
      item.nop = item.NopStep;
      CommonToastModel('error', `Please enter multiply of ${item.NopStep}`);
    } else {
      item.nop = nopValue;
    }

    item.totalItemVal = Number(item.SkuDnp) * item.nop;
    const updatedCart = [...invoiceSkuList];
    const newTotal = calculateTotalOrderValue(updatedCart);
    setTotalOrderValue(newTotal);
    setInvoiceSkuList(updatedCart);
    setDisplay(checkDisplayStatus(updatedCart, invoiceSkuOrgnList));
  };

  const handleImageSelected = (imageUri: string) => {
    setDocImage(imageUri);
  };

  const checkOutPopUp = () => {
    const checkoutData: CheckoutData = {
      invoice_id: stockReceipt.InvoiceId,
      img: display ? docImage : '',
      remarks: display ? remarks : '',
      invoice_entry_mr_dtl: [],
    };

    invoiceSkuList.forEach(item => {
      if (item.nop > 0) {
        checkoutData.invoice_entry_mr_dtl.push({
          id_hdr_id: item.HeaderId,
          id_sku_code: item.SkuCode,
          id_mr_nop: item.nop,
        });
      }
    });

    console.log('Checkout Data:', checkoutData);

    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Invoice Update',
        subHeaderText: 'Are you sure to submit?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'Cancel',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          checkOutAPI(JSON.stringify(checkoutData));
          dispatch(hideAlert());
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const checkOutAPI = async (jsonData: string) => {
    try {
      setIsSubmitting(true);
      const params: IGetStockReceiptMRUpdateParams = {jsonstr: jsonData};
      const res = await retailerInvoiceMRUpdateUseCase.execute(params);
      if (res && res.ValidUserYN === 'Y') {
        if (res.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            res.Msg || 'Invoice Update successful',
            3000,
          );
          navigation.goBack();
        } else {
          CommonToastModel('error', res.Msg || 'Invoice Update failed', 3000);
        }
      } else {
        CommonToastModel('error', res.Msg || 'Invalid User', 3000);
      }
    } catch (error) {
      console.log('Checkout error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStockReceiptDetails = async () => {
    try {
      setIsLoading(true);
      const params: IGetStockReceiptDetailParams = {
        invoice_id: stockReceipt.InvoiceId,
      };
      const res = await retailerInvoiceGetDetailsUseCase.execute(params);
      setStockReceiptDetails(res);

      if (res.HasInvoiceDetails) {
        const skuList: InvoiceSkuItem[] = res.InvoiceDetails.map(
          (item: any) => {
            return {
              HeaderId: item.id_hdr_id,
              SkuCode: item.id_sku_code,
              SkuDescription: item.sku_desc,
              SkuDnp: item.id_sku_dnp,
              SkuDiscountPercent: item.id_sku_discount_percent,
              SkuGstRate: item.id_sku_gst_rate,
              Nop: item.id_nop,
              MrNop: item.id_mr_nop,
              NopStep: item.id_nop_step,
              ListOrderEntryInvoiceRetailerGetDtlsModel:
                item.listOrderEntryInvoiceRetailerGetDtlsModel,
              // Add our custom properties
              nop: item.id_mr_nop,
              totalItemVal: 0,
            } as InvoiceSkuItem;
          },
        );
        setInvoiceSkuList(skuList);
        setInvoiceSkuOrgnList([...skuList]);
        const total = calculateTotalOrderValue(skuList);
        setTotalOrderValue(total);
        setDisplay(checkDisplayStatus(skuList, skuList));
      }
    } catch (error) {
      console.log('Error fetching details:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderDocumentAndRemarksSection = () => (
    <CustomCards>
      <View style={styles.documentAndRemarksContent}>
        <View style={styles.documentSection}>
          <View style={styles.documentHeader}>
            <Text style={styles.documentTitle}>
              {docImage ? 'Selected Document' : 'Upload Document'}
            </Text>

            <TouchableOpacity
              onPress={() => setIsImagePickerVisible(true)}
              style={styles.premiumUploadButton}
              activeOpacity={0.85}>
              <LinearGradient
                colors={[Colors.color_purple, Colors.primary_shades_bg]}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}
                style={styles.premiumUploadGradient}>
                <FontAwesome
                  name="cloud-upload"
                  size={12}
                  color={Colors.full_white}
                />
                <Text style={styles.premiumUploadText}>Upload</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {docImage && (
            <View style={styles.imagePreviewContainer}>
              <Image source={{uri: docImage}} style={styles.documentImage} />
              <TouchableOpacity
                style={styles.imageRemoveButton}
                onPress={() => setDocImage('')}>
                <FontAwesome name="times" size={10} color={Colors.RedColor} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.imageViewButton}
                onPress={() => {
                  setPreviewUrl(docImage);
                  setShowImageViewer(true);
                }}>
                <FontAwesome
                  name="eye"
                  size={10}
                  color={Colors.primary_shades_bg}
                />
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.remarksSection}>
          <CustomInputField
            label="Remarks"
            defaultValue={remarks}
            onChangeText={(text: string) => setRemarks(text)}
            placeholder="Enter remarks"
            isFloatingLabel={false}
            requiredStar={false}
          />
        </View>
      </View>
    </CustomCards>
  );

  return (
    <>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle="Invoice Update"
        borderRadius={16}
      />

      <View style={styles.mainContainer}>
        {isLoading ? (
          <SakshamStockReceiptDetailsShimmer />
        ) : (
          <>
            <View style={styles.headerSection}>
              <DealerInfoCard
                dealerName={stockReceipt?.InvoiceDisplayId || 'Stock Receipt'}
                orderId={stockReceipt?.InvoiceId || ''}
                orderDate={
                  stockReceiptDetails?.FirstInvoiceHeader?.FormattedInvoiceDate
                }
              />
              {renderDocumentAndRemarksSection()}
            </View>

            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={styles.scrollViewContent}>
              {invoiceSkuList.map((item, index) => (
                <StockReceiptItemCard
                  key={item.SkuCode + index}
                  item={item}
                  onQuantityChange={handleSkuChange}
                  onAddItem={addItem}
                  onRemoveItem={removeItem}
                />
              ))}
            </ScrollView>
            <SakshamStockReceiptFooter
              MaterialReceivedYN={
                stockReceiptDetails?.FirstInvoiceHeader?.MaterialReceivedYN ===
                'Y'
                  ? true
                  : false
              }
              totalOrderValue={totalOrderValue}
              isSubmitting={isSubmitting}
              onSubmit={checkOutPopUp}
            />
          </>
        )}
      </View>

      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title="Invoice Update"
        subtitle="Please wait while we process your invoice update request"
      />
      <CustomImageFilePicker
        onImageSelected={handleImageSelected}
        showCamera={true}
        showGallery={true}
        showFile={false}
        isBottomSheetVisible={isImagePickerVisible}
        onBottomSheetClose={() => setIsImagePickerVisible(false)}
      />
      {showImageViewer && (
        <CustomImageViewer
          imagesList={[]}
          singleImage={{url: previewUrl || '', title: 'Photo'}}
          sendDataToParent={setShowImageViewer}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  headerSection: {
    padding: 5,
    backgroundColor: Colors.pageBackground,
    zIndex: 2,
    gap: 10,
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.primary_shades_bg_5 + '50',
  },
  documentAndRemarksContent: {
    padding: 10,
  },
  premiumUploadButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#667eea',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    zIndex: 10,
  },
  premiumUploadGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 3,
    paddingHorizontal: 10,
    minHeight: 24,
    borderRadius: 16,
  },
  premiumUploadText: {
    marginLeft: 4,
    fontSize: 11,
    fontWeight: '600',
    color: Colors.full_white,
    fontFamily: 'Roboto-Medium',
    letterSpacing: 0.1,
  },
  uploadInfo: {
    flex: 1,
  },
  uploadLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textColor,
    marginBottom: 2,
  },
  uploadSubtext: {
    fontSize: 12,
    color: Colors.lightGreyText,
  },
  documentSection: {
    marginBottom: 5,
  },
  documentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  documentTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textColor,
  },
  imagePreviewContainer: {
    alignSelf: 'center',
    backgroundColor: Colors.color_bg || '#f8f9fa',
    borderRadius: 8,
    padding: 4,
    shadowColor: Colors.color_dark_gray || '#666',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 1,
    position: 'relative',
  },
  documentImage: {
    width: 60,
    height: 60,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#eee',
  },
  imageRemoveButton: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: Colors.full_white,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.RedColor,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  imageViewButton: {
    position: 'absolute',
    bottom: 2,
    left: 2,
    backgroundColor: '#fff',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  removeImageButton: {
    backgroundColor: '#fff',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.RedColor,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  removeImageText: {
    color: Colors.RedColor,
    fontSize: 12,
    fontWeight: 'bold',
  },
  remarksSection: {
    marginTop: 5,
  },
  scrollView: {
    flex: 1,
    padding: 10,
    marginTop: 0,
  },
  scrollViewContent: {
    paddingBottom: 150,
  },
});

export default SakshamStockReceiptDetails;
