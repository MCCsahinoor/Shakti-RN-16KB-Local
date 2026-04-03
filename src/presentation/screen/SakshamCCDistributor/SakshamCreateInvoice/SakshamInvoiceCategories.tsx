import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { useFocusEffect } from '@react-navigation/native';
import { SakshamCreateInvoiceRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamCreateInvoiceRepository';
import { GetStockCatListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetStockCatListUseCase';
import { GetDistributorUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetDistributorUseCase';
import { IGetDistributorParams } from '../../../../domain/repositories/ISakshamCreateInvoiceRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { BillingInfoRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/BillingInfoRepository';
import { OrderEntryBillingInfoRetailerListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryBillingInfoRetailerListUseCase';
import { BillingInfoRetailerItem } from '../../../../domain/entities/SakshamCCDistributor/BillingInfoRetailerListResponse.entities';
import { DistributorListItem } from '../../../../domain/entities/SakshamCCDistributor/DistributorListResponse.entities';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../theme/theme';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import InvoiceCategoryItem from '../Components/SakshamCreateInvoice/InvoiceCategoryItem';
import { StockCatListItem } from '../../../../domain/entities/SakshamCCDistributor/StockCatListResponse.entities';
import { groupBy } from '../../../utils/groupBy';
import SakshamInvoiceCategoryShimmer from '../Components/SakshamCreateInvoice/SakshamInvoiceCategoryShimmer';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

interface GroupedCategories {
  [key: string]: StockCatListItem[];
}

const SakshamInvoiceCategories = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const { unservicedInvoice } = route.params || false;
  const [categories, setCategories] = useState<GroupedCategories>({});
  const [retailerList, setRetailerList] = useState<BillingInfoRetailerItem[]>(
    [],
  );
  const [distributor, setDistributor] = useState<DistributorListItem | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isRetailerLoading, setIsRetailerLoading] = useState(false);
  const [selectedRetailer, setSelectedRetailer] =
    useState<BillingInfoRetailerItem | null>(null);
  const [isApiCall, setIsApiCall] = useState(false);
  const [isUserDistributor, setIsUserDistributor] = useState(true);

  const sakshamCreateInvoiceRepository = new SakshamCreateInvoiceRepository();
  const getStockCatListUseCase = new GetStockCatListUseCase(
    sakshamCreateInvoiceRepository,
  );
  const getDistributorUseCase = new GetDistributorUseCase(
    sakshamCreateInvoiceRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const billingInfoRepository = new BillingInfoRepository();
  const billingInfoRetailerListUseCase =
    new OrderEntryBillingInfoRetailerListUseCase(billingInfoRepository);

  const isDistributor = async (): Promise<boolean> => {
    const distributorGroups = ['DIST', 'ALT_L_DIST', 'ALT_F_DIST'];
    const userDetails = await getUserDetailsUseCase.execute();
    const isDist = userDetails?.userGroupCode
      ? distributorGroups.includes(userDetails.userGroupCode)
      : false;
    setIsUserDistributor(isDist);
    return isDist;
  };

  useFocusEffect(
    useCallback(() => {
      getStockCatList();
    }, []),
  );

  const getStockCatList = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const res = await getStockCatListUseCase.execute();
      console.log('StockCatList ===> ', res.StockCatList);

      if (res && res.StockCatList && res.StockCatList.length > 0) {
        const groupedCategories = groupBy(res.StockCatList, 'CgName');
        console.log('groupedCategories ===> ', groupedCategories);
        setCategories(groupedCategories);
        const userDetails = await getUserDetailsUseCase.execute();
        if (await isDistributor()) {
          getOrderEntryBillingInfoRetailerList();
        } else {
          GetDistributor(userDetails?.userId || '');
          // Set default retailer for non-distributor users
          setSelectedRetailer(
            new BillingInfoRetailerItem({
              dealer_code: userDetails?.userId || '',
              dealer_name: userDetails?.userFullName || '',
              depot_code: '',
              billing_info_yn: 'Y',
              listRetailerBillingInfoListModel: null,
            }),
          );
        }
      } else {
        setCategories({});
      }
    } catch (error) {
      console.log('error ===> ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const GetDistributor = async (rtlr_code: string) => {
    try {
      const params: IGetDistributorParams = {
        rtlr_code: rtlr_code,
      };
      const res = await getDistributorUseCase.execute(params);
      console.log('Distributor ===> ', res.DistributorList[0]);
      if (res.DistributorList && res.DistributorList.length > 0) {
        setDistributor(res.DistributorList[0]);
      } else {
        setDistributor(null);
      }
    } catch (error) {
      console.log('error ===> ', error);
    }
  };

  const getOrderEntryBillingInfoRetailerList = async () => {
    try {
      setIsRetailerLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        return;
      }
      const response = await billingInfoRetailerListUseCase.execute({
        dist_code: userDetails.default_dlr_code,
      });

      if (response.RetailerList && response.RetailerList.length > 0) {
        setRetailerList(response.RetailerList);
      } else {
        setRetailerList([]);
      }
    } catch (error: any) {
      console.log('Retailer list error:', error);
    } finally {
      setIsRetailerLoading(false);
    }
  };

  const removeRetailerSelection = () => {
    setSelectedRetailer(null);
  };

  const goToBrandList = (category_data: StockCatListItem) => {
    if (!selectedRetailer) {
      CommonToastModel('error', 'Please select a Retailer.', 3000);
      return;
    }
    if (!distributor) return;
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamInvoiceBrands,
      params: {
        category: category_data,
        distributor: distributor,
        retailer: selectedRetailer,
        unservicedInvoice: unservicedInvoice,
      },
    });
  };

  const renderCategoryGroup = (
    groupName: string,
    categoryItems: StockCatListItem[],
  ) => (
    <View key={groupName} style={styles.categoryGroup}>
      <View style={styles.groupHeader}>
        <LinearGradient
          colors={[Colors.primary_tints_bg_1, Colors.primary_shades_bg_5]}
          style={styles.groupHeaderGradient}>
          <View style={styles.groupHeaderContent}>
            <MaterialCommunityIcons
              name="cube-outline"
              size={20}
              color={Colors.full_white}
            />
            <Text style={styles.groupHeaderText}>{groupName}</Text>
          </View>
        </LinearGradient>
      </View>

      <View style={styles.categoryGrid}>
        {categoryItems.map((item, index) => (
          <InvoiceCategoryItem
            key={`${groupName}-${index}`}
            item={item}
            onPress={goToBrandList}
          />
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Categories'}
        borderRadius={10}
      />

      <View style={styles.contentContainer}>
        {/* Retailer Selection Section */}
        <View style={styles.sectionContainer}>
          <View style={styles.dropdownRow}>
            {!isUserDistributor ? (
              <CustomInputField
                label="Name"
                value={selectedRetailer?.DealerName || ''}
                onChangeText={() => { }}
                requiredStar={false}
                multiline={false}
                isFloatingLabel={false}
                readOnly={true}
              />
            ) : (
              <View style={styles.dropdownContainer}>
                <View style={styles.dropdownWrapper}>
                  <CustomDropdown
                    label="Retailer"
                    dataList={retailerList}
                    selectedValue={selectedRetailer}
                    setSelectedValue={item => {
                      setSelectedRetailer(item);
                      if (item) GetDistributor(item.DealerCode || '');
                    }}
                    lovValue={'DealerName'}
                    requiredStar={true}
                    readOnly={isRetailerLoading}
                    showLoaderContent={isRetailerLoading}
                  />
                </View>
                {selectedRetailer && (
                  <TouchableOpacity
                    onPress={removeRetailerSelection}
                    style={styles.clearIcon}>
                    <View style={styles.clearIconContainer}>
                      <Icon name="close" size={26} color={Colors.RedColor} />
                    </View>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        </View>

        {/* Categories Section */}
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
            <SakshamInvoiceCategoryShimmer />
          ) : (
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.categoriesContent}>
              {Object.keys(categories).map(groupName =>
                renderCategoryGroup(groupName, categories[groupName]),
              )}
            </ScrollView>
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
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  sectionTitleGradient: {
    borderRadius: 12,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 12,
  },
  sectionTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 12,
  },
  sectionTitleAccent: {
    width: 4,
    height: 28,
    borderRadius: 2,
    backgroundColor: Colors.full_white,
    marginRight: 14,
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
  },
  sectionTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: Colors.full_white,
    letterSpacing: 0.5,
    fontFamily: Fonts.PoppinsSemiBold,
    textShadowColor: Colors.dark_black + '40',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  sectionTitleIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.full_white + '20',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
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
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },

  categoriesContent: {
    paddingBottom: 150,
  },
  categoryGroup: {
    marginBottom: 20,
  },
  groupHeader: {
    marginBottom: 12,
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  groupHeaderGradient: {
    borderRadius: 10,
  },
  groupHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  groupHeaderText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.full_white,
    marginLeft: 8,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 18,
  },
  groupItemCount: {
    fontSize: 10,
    color: Colors.full_white + '80',
    fontFamily: Fonts.PoppinsRegular,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -2,
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    zIndex: 1000,
  },
  fabBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: Colors.primary_shades_bg,
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1001,
  },
  fabBadgeText: {
    color: Colors.full_white,
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: Fonts.PoppinsBold,
  },
  fabButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.dark_black + '50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    width: '90%',
    maxHeight: '80%',
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.color_gray + '30',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.dark_black,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  modalBody: {
    padding: 20,
  },
  modalBodyText: {
    fontSize: 14,
    color: Colors.color_gray,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsRegular,
  },
});

export default SakshamInvoiceCategories;
