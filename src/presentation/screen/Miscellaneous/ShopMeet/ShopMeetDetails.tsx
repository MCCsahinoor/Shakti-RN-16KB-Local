import React, { useCallback, useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Image,
  Modal,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { ShopMeetRepository } from '../../../../infrastructure/repositories/ShopMeet/ShopMeetRepository';
import { GetDGMeetDetailUseCase } from '../../../../domain/useCases/ShopMeet/GetDGMeetDetailUseCase';
import { GetBDMeetDetailsUseCase } from '../../../../domain/useCases/ShopMeet/GetBDMeetDetailsUseCase';
import { useFocusEffect } from '@react-navigation/native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { DGMeetListItem } from '../../../../domain/entities/ShopMeet/DGMeetListResponse.entities';
import {
  IFocConfirmationParams,
  IGetBDMeetDetailsParams,
  IGetDGMeetDetailParams,
} from '../../../../domain/repositories/IShopMeetRepository';
import { Colors } from '../../../theme/theme';
import Icon from 'react-native-vector-icons/FontAwesome5';
import ShopMeetDetailsShimmer from './Components/ShopMeetDetailsShimmer';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import { AppDispatch } from '../../../store';
import { useDispatch } from 'react-redux';
import { FOCConfirmationUseCase } from '../../../../domain/useCases/ShopMeet/FOCConfirmationUseCase';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import CustomSubmitModal from '../../../components/CustomSubmitModal';
import { PrimaryInfoItem } from '../../../../domain/entities/ShopMeet/PrimaryInfo.entities';
import { ProductItem } from '../../../../domain/entities/ShopMeet/Product.entities';
import { PainterItem } from '../../../../domain/entities/ShopMeet/Painter.entities';
import { RecordingItem } from '../../../../domain/entities/ShopMeet/Recording.entities';
import { MeetImageItem } from '../../../../domain/entities/ShopMeet/MeetImage.entities';
import { BillImageItem } from '../../../../domain/entities/ShopMeet/BillImage.entities';
import ShopMeetHeaderCard from './Components/ShopMeetHeaderCard';
import MomSection from './Components/MomSection';
import AttendeeSection from './Components/AttendeeSection';
import ProductsSection from './Components/ProductsSection';
import RecordingsSection from './Components/RecordingsSection';
import MeetImagesSection from './Components/MeetImagesSection';
import BillImagesSection from './Components/BillImagesSection';

const { width } = Dimensions.get('window');

const ShopMeetDetails = ({ route, navigation }: any) => {
  const { meetItem }: { meetItem: DGMeetListItem } = route.params || {};
  const [isLoading, setIsLoading] = useState(true);
  const [primaryInfo, setPrimaryInfo] = useState<PrimaryInfoItem | null>(null);
  const [productList, setProductList] = useState<ProductItem[]>([]);
  const [painterList, setPainterList] = useState<PainterItem[]>([]);
  const [recordingList, setRecordingList] = useState<RecordingItem[]>([]);
  const [meetImageList, setMeetImageList] = useState<MeetImageItem[]>([]);
  const [billImageList, setBillImageList] = useState<BillImageItem[]>([]);
  const [menuGroup, setMenuGroup] = useState<string>('');
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const [modalImageSrc, setModalImageSrc] = useState('');
  const shopMeetRepository = new ShopMeetRepository();
  const getDGMeetDetailUseCase = new GetDGMeetDetailUseCase(shopMeetRepository);
  const getBDMeetDetailsUseCase = new GetBDMeetDetailsUseCase(
    shopMeetRepository,
  );
  const focConfirmationUseCase = new FOCConfirmationUseCase(shopMeetRepository);
  const dispatch = useDispatch<AppDispatch>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (meetItem) {
        if (meetItem.MeetType === 'DG') {
          fetchDGMeetDetail(meetItem);
        } else {
          fetchBDMeetDetails(meetItem);
        }
      }
    }, []),
  );

  const mapDGResponse = (response: any) => {
    setPrimaryInfo(response?.PrimaryInfo || null);
    setProductList(response?.ProductList || []);
    setPainterList(response?.PainterList || []);
    setRecordingList(response?.RecordingList || []);
    setMeetImageList(response?.MeetImageList || []);
    setBillImageList(response?.BillImageList || []);
  };

  const mapBDResponse = (response: any) => {
    setPrimaryInfo(response?.PrimaryInfo || null);
    setProductList(response?.ProductList || []);
    setPainterList(response?.PainterList || []);
    setRecordingList(response?.RecordingList || []);
    setMeetImageList(response?.MeetImageList || []);
    setBillImageList(response?.BillImageList || []);
  };

  const fetchDGMeetDetail = async (item: DGMeetListItem) => {
    try {
      setIsLoading(true);
      const params: IGetDGMeetDetailParams = { MeetId: item.MmMeetId };
      const response = await getDGMeetDetailUseCase.execute(params);
      console.log('DG Meet response:', response);
      mapDGResponse(response);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchBDMeetDetails = async (item: DGMeetListItem) => {
    try {
      setIsLoading(true);
      const params: IGetBDMeetDetailsParams = { MeetId: item.MmMeetId };
      const response = await getBDMeetDetailsUseCase.execute(params);
      console.log('BD Meet response:', response);
      mapBDResponse(response);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const openBellowBox = (groupId: string) => {
    if (menuGroup === groupId) {
      setMenuGroup('');
    } else {
      setMenuGroup(groupId);
    }
  };

  const viewImage = (src: string) => {
    setModalImageSrc(src);
    setImageModalVisible(true);
  };

  const closeImage = () => {
    setImageModalVisible(false);
    setModalImageSrc('');
  };

  const handleAcknowledge = (painter: any) => {
    console.log('Acknowledge painter:', painter);
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Acknowledge',
        subHeaderText: 'Are you sure you want to acknowledge?',
        confirmActionButtonText: 'YES',
        skipButtonText: 'NO',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          handleAcknowledgePainter(painter, 'Y');
        },
        onSkip: () => {
          handleAcknowledgePainter(painter, 'N');
        },
      }) as any,
    );
  };

  const handleAcknowledgePainter = async (painter: any, apprv_yn: string) => {
    try {
      setIsSubmitting(true);
      const params: IFocConfirmationParams = {
        meet_id: meetItem.MmMeetId,
        painter_id: painter.MaPainterId || '',
        sku_code: painter.SkuCode || '',
        apprv_yn: apprv_yn,
      };
      const response = await focConfirmationUseCase.execute(params);
      if (response.ValidUserYN === 'Y') {
        if (response.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            response.Msg || 'Painter acknowledged successfully',
            3000,
          );
          navigation.goBack();
        } else {
          CommonToastModel(
            'error',
            response.Msg || 'Failed to acknowledge painter',
            2000,
          );
        }
      } else {
        CommonToastModel('error', response.Msg || 'Invalid user', 2000);
      }
      setIsSubmitting(false);
      dispatch(hideAlert());
    } catch (error) {
      dispatch(hideAlert());
      console.log(error);
    } finally {
      dispatch(hideAlert());
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Shop/Painter Meet Details'}
        borderRadius={10}
      />
      {isLoading ? (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <ShopMeetDetailsShimmer />
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <ShopMeetHeaderCard primaryInfo={primaryInfo} />
          <MomSection
            primaryInfo={primaryInfo}
            isOpen={menuGroup === 'mom'}
            onToggle={openBellowBox}
          />
          <AttendeeSection
            primaryInfo={primaryInfo}
            painterList={painterList}
            meetItem={meetItem}
            isOpen={menuGroup === '1'}
            onToggle={openBellowBox}
            onAcknowledge={handleAcknowledge}
          />
          <ProductsSection
            productList={productList}
            isOpen={menuGroup === '2'}
            onToggle={openBellowBox}
          />
          <RecordingsSection
            recordingList={recordingList}
            isOpen={menuGroup === '5'}
            onToggle={openBellowBox}
          />
          <MeetImagesSection
            meetImageList={meetImageList}
            isOpen={menuGroup === '3'}
            onToggle={openBellowBox}
            onImagePress={viewImage}
          />
          <BillImagesSection
            billImageList={billImageList}
            isOpen={menuGroup === '4'}
            onToggle={openBellowBox}
            onImagePress={viewImage}
          />
        </ScrollView>
      )}

      <Modal
        visible={imageModalVisible}
        transparent
        onRequestClose={closeImage}
        statusBarTranslucent={true}>
        <View style={styles.modalBackdrop}>
          <TouchableOpacity style={styles.modalClose} onPress={closeImage}>
            <Icon name="times" size={28} color={Colors.full_white} />
          </TouchableOpacity>
          <Image
            source={{ uri: modalImageSrc }}
            style={styles.modalImage}
            resizeMode="contain"
          />
        </View>
      </Modal>

      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title="Painter Acknowledge"
        subtitle="Please wait while we process your painter acknowledge request"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  scrollContent: {
    padding: 10,
    paddingBottom: 24,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: '#000000CC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalImage: {
    width: width - 40,
    height: width - 40,
  },
  modalClose: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 2,
  },
});

export default ShopMeetDetails;
