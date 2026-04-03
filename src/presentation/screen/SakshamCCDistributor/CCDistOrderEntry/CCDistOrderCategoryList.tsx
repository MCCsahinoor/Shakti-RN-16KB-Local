import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { useFocusEffect } from '@react-navigation/native';
import { CCDistMappingListItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistMappingListResponse.entities';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomFlatList from '../../../components/CustomFlatList';
import { CCDistOrderEntryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistOrderEntryRepository';
import { ProductCatgGetUseCase } from '../../../../domain/useCases/SakshamCCDistributor/ProductCatgGetUseCase';
import { OrderEntryGetDetailUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryGetDetailUseCase';
import { IOrderEntryGetDetailParams } from '../../../../domain/repositories/ICCDistOrderEntryRepository';
import { CCDistOrderEntryDetailItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistOrderEntryDetailItem.entities';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../theme/theme';
import CCDistOrderCategoryShimmer from '../Components/CCDistOrderEntry/CCDistOrderCategoryShimmer';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import OrderCategoryItem from '../Components/CCDistOrderEntry/OrderCategoryItem';
import { CCDistProductCatgItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistProductCatgResponse.entities';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { CCDistDespatchHistoryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistDespatchHistoryRepository';
import { MappingGetListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/MappingGetListUseCase';
import { IMappingGetListParams } from '../../../../domain/repositories/ICCDistDespatchHistoryRepository';

interface CCDistOrderCategoryListProps {
  navigation: any;
  route: { params: { oh_id: number; ccUnserviced: boolean } };
}

const CCDistOrderCategoryList = ({
  navigation,
  route,
}: CCDistOrderCategoryListProps) => {
  const { oh_id, ccUnserviced } = route.params || { oh_id: 0, ccUnserviced: false };
  const [dealerList, setDealerList] = useState<CCDistMappingListItem[]>([]);
  const [selectedDealer, setSelectedDealer] =
    useState<CCDistMappingListItem | null>(null);
  const [orderCategoryList, setOrderCategoryList] = useState<
    CCDistProductCatgItem[]
  >([]);
  const [orderCartList, setOrderCartList] = useState<
    CCDistOrderEntryDetailItem[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cartModalVisible, setCartModalVisible] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [isDealerLoading, setIsDealerLoading] = useState(false);
  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    orderCategoryList,
    [],
    {
      itemsPerPage: 21,
      initialPage: 1,
      onlyLoadMore: true,
    },
  );
  const ccdistOrderEntryRepository = new CCDistOrderEntryRepository();
  const productCatgGetUseCase = new ProductCatgGetUseCase(
    ccdistOrderEntryRepository,
  );
  const orderEntryGetDetailUseCase = new OrderEntryGetDetailUseCase(
    ccdistOrderEntryRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const ccDistDespatchHistoryRepository = new CCDistDespatchHistoryRepository();
  const mappingGetListUseCase = new MappingGetListUseCase(
    ccDistDespatchHistoryRepository,
  );

  useFocusEffect(
    useCallback(() => {
      fetchCategories();
      GetMappedDealerList();
      if (oh_id > 0) fetchOrderDetail();
      return () => {
        resetLoadMore();
      };
    }, [oh_id]),
  );

  const GetMappedDealerList = async () => {
    try {
      setIsDealerLoading(true);
      const userDetails = getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IMappingGetListParams = {
        DealerCode: userDetails.default_dlr_code,
        Keyword: '',
      };
      const res = await mappingGetListUseCase.execute(params);
      if (res && res.MappingList) {
        setDealerList(res.MappingList);
      }
    } catch (error) {
      console.log('Error fetching dealer list:', error);
    } finally {
      setIsDealerLoading(false);
    }
  };

  const fetchCategories = async () => {
    setIsApiCall(true);
    setIsLoading(true);
    try {
      const response = await productCatgGetUseCase.execute({ url: '' });
      setOrderCategoryList(response.ProductCatgList || []);
    } catch (error) {
      console.log('error', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchOrderDetail = async () => {
    setIsLoading(true);
    try {
      const params: IOrderEntryGetDetailParams = { oh_id: oh_id.toString() };
      const response = await orderEntryGetDetailUseCase.execute(params);
      if (response.Header) {
        const foundDealer = dealerList.find(
          d => d.sd_id === response.Header.SdId,
        );
        if (foundDealer) {
          setSelectedDealer(foundDealer);
        } else {
          setSelectedDealer(
            new CCDistMappingListItem({
              sd_dist_code: '',
              sd_id: response.Header.SdId,
              sd_name: response.Header.SdName,
              sd_address1: '',
              sd_address2: '',
              sd_pin: '',
              sd_contact_person: '',
              sd_contact_no: '',
              dist_name: '',
              sd_state: '',
              sd_gstin: '',
              sd_gstin_yn: '',
              active: '',
              sd_app_access_yn: '',
              sd_depot_code: '',
            }),
          );
        }
      }
      if (response.Details.length > 0) {
        setOrderCartList(response.Details);
      }
    } catch (error) {
      console.log('error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const removeRetailerSelection = () => {
    setSelectedDealer(null);
    setOrderCartList([]);
  };

  const goToBrandList = (catg: CCDistProductCatgItem) => {
    if (!selectedDealer) {
      CommonToastModel('error', 'Please select a Retailer', 3000);
      return;
    }
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CCDistOrderBrandList,
      params: {
        oh_id: oh_id,
        catg_data: catg,
        retailer: selectedDealer,
        cartArray: orderCartList,
        ccUnserviced: ccUnserviced,
      },
    });
  };

  const openOrderCartModal = () => {
    if (orderCartList.length > 0) {
      setCartModalVisible(true);
    } else {
    }
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Category'}
        borderRadius={10}
        showCartIcon={orderCartList.length > 0 ? true : false}
        cartCount={orderCartList.length}
        onCartPress={openOrderCartModal}
      />
      <View style={styles.contentContainer}>
        <View style={styles.sectionContainer}>
          <View style={styles.dropdownRow}>
            <View style={styles.dropdownContainer}>
              <View style={styles.dropdownWrapper}>
                <CustomDropdown
                  label="Retailer"
                  dataList={dealerList}
                  selectedValue={selectedDealer}
                  setSelectedValue={setSelectedDealer}
                  lovValue={'sd_name'}
                  requiredStar={true}
                  readOnly={oh_id > 0 || isDealerLoading ? true : false}
                  showLoaderContent={isDealerLoading}
                />
              </View>
              {selectedDealer && oh_id === 0 && (
                <TouchableOpacity
                  onPress={removeRetailerSelection}
                  style={styles.clearIcon}>
                  <View style={styles.clearIconContainer}>
                    <Icon name="close" size={26} color={Colors.RedColor} />
                  </View>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        <View style={styles.sectionContainer}>
          <View style={styles.sectionTitleContainer}>
            <LinearGradient
              colors={[Colors.primary_tints_bg_1, Colors.primary_shades_bg_5]}
              style={styles.sectionTitleGradient}>
              <View style={styles.sectionTitleWrapper}>
                <View style={styles.sectionTitleAccent} />
                <Text style={styles.sectionTitle}>Categories</Text>
                <View style={styles.sectionTitleIcon}>
                  <Icon
                    name="layers-outline"
                    size={20}
                    color={Colors.full_white}
                  />
                </View>
              </View>
            </LinearGradient>
          </View>
          {isLoading ? (
            <CCDistOrderCategoryShimmer />
          ) : (
            <CustomFlatList
              data={loadMoreData}
              numColumns={3}
              renderItem={({ item }) => (
                <OrderCategoryItem item={item} onPress={goToBrandList} />
              )}
              contentContainerStyle={styles.categoryList}
              showsVerticalScrollIndicator={false}
              showShimmer={false}
              isApiCall={isApiCall}
              hasMore={hasMore}
              onEndReached={loadMore}
              onEndReachedThreshold={0.5}
            />
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    padding: 10,
  },
  sectionContainer: {
    marginBottom: 10,
  },
  sectionTitleContainer: {
    marginBottom: 10,
  },
  sectionTitleGradient: {
    borderRadius: 12,
  },
  sectionTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 12,
  },
  sectionTitleAccent: {
    width: 4,
    height: 28,
    borderRadius: 2,
    backgroundColor: Colors.full_white,
    marginRight: 14,
  },
  sectionTitle: {
    flex: 1,
    fontSize: 13,
    color: Colors.full_white,
    letterSpacing: 0.5,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 20,
  },
  sectionTitleIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.full_white + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropdownRow: {
    marginBottom: 8,
  },
  dropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownWrapper: {
    flex: 1,
  },
  clearIcon: {
    padding: 4,
  },
  clearIconContainer: {
    width: 43,
    height: 43,
    borderRadius: 5,
    backgroundColor: Colors.full_white,
    borderWidth: 1,
    borderColor: Colors.color_gray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryList: {
    paddingBottom: 150,
  },
});

export default CCDistOrderCategoryList;
