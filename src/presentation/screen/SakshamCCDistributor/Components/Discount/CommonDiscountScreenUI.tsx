import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import CustomPageHeader from '../../../../components/Header/CustomPageHeader';
import CustomDropdown from '../../../../components/AllInputs/CustomDropdown';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import { Colors, Fonts } from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import CustomFlatList from '../../../../components/CustomFlatList';
import CustomShimmerEffect from '../../../../components/CustomShimmerEffect';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomFilters from '../../../../components/CustomFilters';
import { useSearchAndLoadMore } from '../../../../hooks/useSearchAndLoadMore';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../../store';
import { setFilter, toggleFilter } from '../../../../store/reducers/filterSlice';
import CustomCards from '../../../../components/CustomCards';
import CustomFullPageModal from '../../../../components/CustomFullPageModal';

interface CommonDiscountItem {
  BrandId: string;
  SdId?: string;
  RetailerCode?: string;
  Pergerntage: string | number;
  TypeAmtPercentage?: string;
  OebDesc: string;
  DealerName?: string;
  DistCode?: string;
  [key: string]: any;
}

interface RetailerItem {
  RetailerCode: string;
  RetailerName: string;
  [key: string]: any;
}

interface CommonDiscountScreenUIProps {
  navigation: any;
  discountList: CommonDiscountItem[];
  retailerList: RetailerItem[];
  isLoading: boolean;
  genDiscount: string;
  genDiscType: string;
  savedRtlrData: any[];
  discTypeMap: Record<string, string>;
  discountStep: number;
  shimmerComponent: React.ReactElement;
  retailerModalComponent: React.ComponentType<any>;
  showRetailerModal: boolean;
  retailerModalData: any;

  // Handlers
  onGenDiscTypeChange: (type: string) => void;
  onGenDiscountChange: (delta: number) => void;
  onItemDiscTypeChange: (brandId: string, type: string) => void;
  onItemDiscountChange: (item: CommonDiscountItem, delta: number) => void;
  onSubmit: () => void;
  onOpenRetailerModal: (prod_data: CommonDiscountItem) => void;
  onCloseRetailerModal: () => void;
  onSaveRetailerModal: (data: any) => void;

  // Field mapping for different data structures
  fieldMapping: {
    retailerIdField: string; // 'SdId' for CCDist, 'RetailerCode' for Saksham
    generalFilterValue: string; // '0' for CCDist, '000000' for Saksham
  };
}

const CommonDiscountScreenUI: React.FC<CommonDiscountScreenUIProps> = ({
  navigation,
  discountList,
  retailerList,
  isLoading,
  genDiscount,
  genDiscType,
  savedRtlrData,
  discTypeMap,
  discountStep,
  shimmerComponent,
  retailerModalComponent: RetailerModalComponent,
  showRetailerModal,
  retailerModalData,

  // Handlers
  onGenDiscTypeChange,
  onGenDiscountChange,
  onItemDiscTypeChange,
  onItemDiscountChange,
  onSubmit,
  onOpenRetailerModal,
  onCloseRetailerModal,
  onSaveRetailerModal,

  // Field mapping
  fieldMapping,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);

  const {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(discountList, ['OebDesc', 'BrandId'], {
    itemsPerPage: 10,
    initialPage: 1,
  });

  // Filter loadMoreData to only include general discount items
  const generalLoadMoreData = loadMoreData.filter(
    item =>
      item[fieldMapping.retailerIdField] === fieldMapping.generalFilterValue,
  );

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'List Of Products'}
        borderRadius={10}
        height={100}
      />
      {discountList.length > 0 && (
        <CustomFilters
          showOnlyLocalSearch={true}
          showLocalSearch={true}
          disableLocalSearch={discountList.length === 0}
          onSearch={handleSearch}
          isOpen={isOpen}
          onToggle={() => dispatch(toggleFilter())}
          title="Search Products"
          searchValue={searchQuery}
        />
      )}

      {isLoading ? (
        <View style={{ marginHorizontal: 10, marginTop: 10 }}>
          <CustomShimmerEffect
            count={6}
            customComponent={shimmerComponent}
            height={120}
            width="100%"
            borderRadius={12}
          />
        </View>
      ) : (
        <>
          <View style={{ margin: 5 }}>
            <CustomCards>
              <LinearGradient
                colors={[Colors.GreenColor, Colors.color_dark_green]}
                style={styles.cardHeaderGradient}>
                <View style={styles.headerContainer}>
                  <View style={styles.dealerContainer}>
                    <View style={styles.businessIconContainer}>
                      <View
                        style={styles.businessIconBackground}>
                        <MaterialCommunityIcons
                          name="cube-outline"
                          size={18}
                          color={Colors.full_white}
                        />
                      </View>
                    </View>
                    <Text style={styles.generalTitle}>
                      General Discount For All
                    </Text>
                  </View>
                </View>
              </LinearGradient>
              <View style={styles.detailsSection}>
                <View style={styles.others}>
                  <View style={styles.dropdownContainer}>
                    <CustomDropdown
                      dataList={[
                        { label: 'Percentage (%)', value: 'P' },
                        { label: 'Amount/UOM (₹)', value: 'A' },
                      ]}
                      label={'Discount Type'}
                      setSelectedValue={(val: any) =>
                        onGenDiscTypeChange(val?.value || '')
                      }
                      selectedValue={{
                        label:
                          genDiscType === 'P'
                            ? 'Percentage (%)'
                            : genDiscType === 'A'
                              ? 'Amount/UOM (₹)'
                              : '',
                        value: genDiscType,
                      }}
                      lovValue="label"
                      readOnly={isLoading}
                    />
                  </View>
                  <View style={styles.buttons}>
                    <TouchableOpacity
                      onPress={() => onGenDiscountChange(-discountStep)}
                      style={[styles.iconButton, styles.iconButtonRed]}
                      disabled={isLoading}>
                      <Ionicons
                        name="remove"
                        size={22}
                        style={styles.iconText}
                        color={Colors.RedColor}
                      />
                    </TouchableOpacity>
                    <Text style={styles.discountValue}>
                      {Number(genDiscount).toFixed(2)}
                    </Text>
                    <TouchableOpacity
                      onPress={() => onGenDiscountChange(discountStep)}
                      style={[styles.iconButton, styles.iconButtonGreen]}
                      disabled={isLoading}>
                      <Ionicons
                        name="add"
                        size={22}
                        style={styles.iconText}
                        color={Colors.GreenColor}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </CustomCards>
          </View>
          <CustomFlatList
            data={generalLoadMoreData}
            renderItem={({ item }: { item: CommonDiscountItem }) => (
              <View style={{ marginBottom: 10 }}>
                <CustomCards>
                  <LinearGradient
                    colors={[
                      Colors.primary_shades_bg_3,
                      Colors.primary_shades_bg_5,
                    ]}
                    style={styles.cardHeaderGradient}>
                    <View style={styles.headerContainer}>
                      <View style={styles.dealerContainer}>
                        <View style={styles.businessIconContainer}>
                          <View
                            style={styles.businessIconBackground}>
                            <MaterialCommunityIcons
                              name="cube-outline"
                              size={18}
                              color={Colors.full_white}
                            />
                          </View>
                        </View>
                        <Text style={styles.dealerName} numberOfLines={1}>
                          {item.OebDesc}
                        </Text>
                      </View>
                      <TouchableOpacity
                        style={styles.forwardButton}
                        onPress={() => {
                          onOpenRetailerModal(item);
                        }}
                        activeOpacity={0.7}>
                        <View style={styles.nextIconBackground}>
                          <Ionicons
                            name="arrow-redo-outline"
                            size={20}
                            color={Colors.full_white}
                            style={styles.forwardIcon}
                          />
                        </View>
                      </TouchableOpacity>
                    </View>
                  </LinearGradient>
                  <View style={styles.detailsSection}>
                    <View style={styles.detailRow}>
                      <View style={styles.dropdownContainer}>
                        <CustomDropdown
                          dataList={[
                            { label: 'Percentage (%)', value: 'P' },
                            { label: 'Amount/UOM (₹)', value: 'A' },
                          ]}
                          label={'Discount Type'}
                          setSelectedValue={(val: any) =>
                            onItemDiscTypeChange(item.BrandId, val?.value || '')
                          }
                          selectedValue={{
                            label:
                              (discTypeMap[
                                item.BrandId +
                                item[fieldMapping.retailerIdField]
                              ] ?? item.TypeAmtPercentage) === 'P'
                                ? 'Percentage (%)'
                                : (discTypeMap[
                                  item.BrandId +
                                  item[fieldMapping.retailerIdField]
                                ] ?? item.TypeAmtPercentage) === 'A'
                                  ? 'Amount/UOM (₹)'
                                  : '',
                            value:
                              discTypeMap[
                              item.BrandId +
                              item[fieldMapping.retailerIdField]
                              ] ??
                              item.TypeAmtPercentage ??
                              '',
                          }}
                          lovValue="label"
                        />
                      </View>
                      <View style={styles.buttons}>
                        <TouchableOpacity
                          onPress={() =>
                            onItemDiscountChange(item, -discountStep)
                          }
                          style={[styles.iconButton, styles.iconButtonRed]}
                          activeOpacity={0.7}>
                          <Ionicons
                            name="remove"
                            size={22}
                            style={styles.iconText}
                            color={Colors.RedColor}
                          />
                        </TouchableOpacity>
                        <Text style={styles.discountValue}>
                          {parseFloat(String(item.Pergerntage)).toFixed(2)}
                        </Text>
                        <TouchableOpacity
                          onPress={() =>
                            onItemDiscountChange(item, discountStep)
                          }
                          style={[styles.iconButton, styles.iconButtonGreen]}
                          activeOpacity={0.7}>
                          <Ionicons
                            name="add"
                            size={22}
                            style={styles.iconText}
                            color={Colors.GreenColor}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </CustomCards>
              </View>
            )}
            keyExtractor={obj =>
              obj.BrandId + obj[fieldMapping.retailerIdField]
            }
            contentContainerStyle={styles.listContainer}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            hasMore={hasMore}
            isApiCall={isLoading}
            showsVerticalScrollIndicator={false}
            showShimmer={true}
            shimmerComponent={shimmerComponent}
            shimmerHeight={120}
            shimmerWidth="100%"
            shimmerBorderRadius={12}
            shimmerCount={1}
          />
        </>
      )}
      <CustomButton
        title="SUBMIT"
        onPress={onSubmit}
        isAPICall={isLoading}
        disabled={isLoading}
        radius={0}
        fontSize={16}
        paddingVertical={14}
        paddingHorizontal={0}
        type="Flat"
        bgColor={Colors.primary_shades_bg_4}
        useGradient={true}
        gradientColors={[
          Colors.primary_shades_bg_2,
          Colors.primary_shades_bg_5,
        ]}
        iconName="send-o"
        iconFamily="FontAwesome"
        iconPosition="left"
      />
      <CustomFullPageModal
        visible={showRetailerModal}
        onClose={onCloseRetailerModal}
        title={retailerModalData?.prod_data?.OebDesc || 'Retailer List'}
        headerIconFamily="MaterialCommunityIcons"
        headerIconName="cube-outline">
        {retailerModalData && RetailerModalComponent && (
          <RetailerModalComponent
            prod_data={retailerModalData.prod_data}
            allItemsList={retailerModalData.allItemsList}
            allRtlrList={retailerModalData.allRtlrList}
            savedRtlrData={retailerModalData.savedRtlrData}
            onClose={onCloseRetailerModal}
            onSave={onSaveRetailerModal}
          />
        )}
      </CustomFullPageModal>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  generalTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.full_white,
    fontFamily: 'Poppins-SemiBold',
  },
  cardHeaderGradient: {
    borderRadius: 8,
    minHeight: 48,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  dealerContainer: {
    flex: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  businessIconContainer: {
    marginRight: 8,
  },
  businessIconBackground: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    backgroundColor: Colors.full_white + '20',
  },
  dealerName: {
    fontSize: 13,
    lineHeight: 16,
    color: Colors.full_white,
    fontWeight: '600',
    width: '100%',
    fontFamily: Fonts.PoppinsMedium,
    flexWrap: 'wrap',
  },
  nextIconBackground: {
    width: 26,
    height: 26,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  detailsSection: {
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 10,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  detailItem: {
    flex: 1,
    marginRight: 10,
  },
  forwardButton: {
    marginLeft: 10,
    padding: 4,
    backgroundColor: '#ffffff20',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  buttons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconButton: {
    width: 30,
    height: 30,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    marginHorizontal: 2,
    padding: 0,
  },
  iconButtonRed: {
    borderColor: Colors.RedColor,
    backgroundColor: Colors.RedColor + '15',
  },
  iconButtonGreen: {
    borderColor: Colors.GreenColor,
    backgroundColor: Colors.GreenColor + '15',
  },
  iconText: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: Fonts.RobotoBold,
  },
  discountValue: {
    minWidth: 40,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: 'Poppins-SemiBold',
    marginHorizontal: 2,
  },
  listContainer: {
    padding: 10,
    paddingBottom: 32,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 32,
    color: '#aaa',
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
  },
  stickyFooter: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    padding: 16,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 8,
    alignItems: 'center',
  },
  others: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  forwardIcon: {
    fontSize: 18,
    color: Colors.full_white,
    fontWeight: 'bold',
    marginTop: 1,
  },
  dropdownContainer: {
    flex: 1,
    marginRight: 12,
  },
});

export default CommonDiscountScreenUI;
