import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  Controller,
  useForm,
  type Resolver,
  type SubmitHandler,
} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {XpLeadRequirementsSchema} from '../../../../domain/schemas/XpLeadEntry/Requirements.schema';
import {
  IRequirementsFormData,
  InitialRequirementsFormData,
} from '../../../store/types/xpLeadEntry.interface';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {Colors, Fonts} from '../../../theme/theme';
import {
  setRequirements,
  setSelectedTab,
  setLeadEntry,
} from '../../../store/reducers/xpLeadEntrySlice';
import {RootState} from '../../../store/rootReducer';
import {XpLeadsRepository} from '../../../../infrastructure/repositories/XpLeads/XpLeadsRepository';
import {ViewPromocodeOffer} from '../../../../domain/entities/XpLeadEntry/XpLeadViewPromocodeOffer.entities';
import CustomBottomSheet from '../../../components/CustomBottomSheet';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface RequirementsProps {
  onNext?: () => void;
  onSubmit?: () => any;
  isColdLead?: boolean;
}

interface IntExtItem {
  lov_code: string;
  lov_value: string;
  isChecked: boolean;
}

interface DropdownItem {
  lov_code: string;
  lov_value: string;
}

const Requirements: React.FC<RequirementsProps> = ({
  onNext,
  onSubmit,
  isColdLead,
}) => {
  const schemaResolver = yupResolver(
    XpLeadRequirementsSchema,
  ) as unknown as Resolver<IRequirementsFormData>;

  const {
    control,
    handleSubmit,
    formState: {errors, isSubmitted},
    setValue,
    watch,
    trigger,
  } = useForm<IRequirementsFormData>({
    resolver: schemaResolver,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: InitialRequirementsFormData,
  });

  const dispatch = useDispatch();
  const {basicInfo} = useSelector(
    (state: RootState) => state.XpLeadEntryDetails,
  );
  const [interiorDetail, setInteriorDetail] = useState<boolean>(false);
  const [exteriorDetail, setExteriorDetail] = useState<boolean>(false);
  const xpLeadEntryDetails = useSelector(
    (state: RootState) => state.XpLeadEntryDetails,
  );

  // Get LOV data from Redux store
  const {lovData} = useSelector((state: RootState) => state.XpLeadEntryDetails);
  const noOfRoomsOptions = lovData.RoomTypeList;
  const noOfFloorsOptions = lovData.FloorTypeList;
  const siteTypeOptions = lovData.SiteTypeList;
  const paintingTypeList = lovData.PaintingTypeList;

  const [promoValidate, setPromoValidate] = useState(false);
  const [cntCount, setCntCount] = useState(0);
  const [validatedPromoCode, setValidatedPromoCode] = useState('');
  const [intExtList, setIntExtList] = useState<IntExtItem[]>([]);
  const [selectedNoOfRooms, setSelectedNoOfRooms] =
    useState<DropdownItem | null>(null);
  const [selectedNoOfFloors, setSelectedNoOfFloors] =
    useState<DropdownItem | null>(null);
  const [selectedSiteType, setSelectedSiteType] = useState<DropdownItem | null>(
    null,
  );
  const [offersOfPromoCode, setOffersOfPromoCode] = useState<
    ViewPromocodeOffer[]
  >([]);
  const [showOffersBottomSheet, setShowOffersBottomSheet] =
    useState<boolean>(false);
  const xpLeadsRepository = new XpLeadsRepository();

  // Watch int_ext_type for conditional validation
  const intExtTypeValue = watch('int_ext_type');
  const promoCodeValue = watch('promoCode');

  // Initialize IntExtList from Redux when LOV data is available and restore saved selections
  useEffect(() => {
    if (lovData.IntExtList.length > 0) {
      const savedIntExtType = xpLeadEntryDetails?.requirements?.int_ext_type;

      if (savedIntExtType) {
        // If there are saved selections, restore them
        const selectedIntExt = savedIntExtType.split(',');
        const updatedIntExtList = lovData.IntExtList.map(item => ({
          ...item,
          isChecked: selectedIntExt.includes(item.lov_code),
        }));

        setIntExtList(updatedIntExtList);
        setInteriorDetail(
          updatedIntExtList.some(
            item => item.lov_code === 'Interior' && item.isChecked,
          ),
        );
        setExteriorDetail(
          updatedIntExtList.some(
            item => item.lov_code === 'Exterior' && item.isChecked,
          ),
        );
      } else {
        // No saved selections, initialize with all unchecked
        setIntExtList(
          lovData.IntExtList.map(item => ({
            ...item,
            isChecked: false,
          })),
        );
      }
    }
  }, [lovData.IntExtList, xpLeadEntryDetails?.requirements?.int_ext_type]);

  // Pre-select dropdowns from store values when LOV data is loaded
  useEffect(() => {
    if (
      noOfRoomsOptions.length > 0 ||
      noOfFloorsOptions.length > 0 ||
      siteTypeOptions.length > 0
    ) {
      const storeReq = xpLeadEntryDetails?.requirements;
      if (storeReq?.noOfRooms) {
        const found =
          noOfRoomsOptions.find(
            (i: any) => i.lov_code === storeReq.noOfRooms,
          ) || null;
        setSelectedNoOfRooms(found);
      }
      if (storeReq?.noOfFloors) {
        const found =
          noOfFloorsOptions.find(
            (i: any) => i.lov_code === storeReq.noOfFloors,
          ) || null;
        setSelectedNoOfFloors(found);
      }
      if (storeReq?.typeOfSite) {
        const found =
          siteTypeOptions.find(
            (i: any) => i.lov_code === storeReq.typeOfSite,
          ) || null;
        setSelectedSiteType(found);
      }
    }
  }, [noOfRoomsOptions, noOfFloorsOptions, siteTypeOptions]);

  const checkValue = (item: IntExtItem) => {
    let updatedIntExtList = intExtList.map(intExt =>
      intExt.lov_code === item.lov_code
        ? {...intExt, isChecked: !intExt.isChecked}
        : intExt,
    );
    setIntExtList(updatedIntExtList);

    const hasInterior = updatedIntExtList.some(
      item => item.lov_code === 'Interior' && item.isChecked,
    );
    const hasExterior = updatedIntExtList.some(
      item => item.lov_code === 'Exterior' && item.isChecked,
    );

    setInteriorDetail(hasInterior);
    setExteriorDetail(hasExterior);

    // Update the int_ext_type field in react-hook-form
    const selectedIntExt = updatedIntExtList
      .filter(intExt => intExt.isChecked)
      .map(intExt => intExt.lov_code)
      .join(',');

    setValue('int_ext_type', selectedIntExt, {shouldValidate: true});

    // Trigger validation for conditional fields
    trigger(['carpetArea', 'noOfRooms', 'noOfFloors']);
  };

  // Populate form with store data on mount
  useEffect(() => {
    if (xpLeadEntryDetails?.requirements) {
      const requirementsData: any = xpLeadEntryDetails.requirements;
      Object.keys(requirementsData).forEach(key => {
        if (requirementsData[key] !== undefined) {
          setValue(key as keyof IRequirementsFormData, requirementsData[key], {
            shouldValidate: false,
          });
        }
      });
    }
  }, [xpLeadEntryDetails.requirements, setValue]);

  // Reset validation if promo code is changed after validation
  useEffect(() => {
    if (
      promoValidate &&
      validatedPromoCode &&
      promoCodeValue !== validatedPromoCode
    ) {
      setPromoValidate(false);
      setCntCount(0);
      setValidatedPromoCode('');
    }
  }, [promoCodeValue, promoValidate, validatedPromoCode]);

  const validatePromoCode = async (promoCode: string) => {
    if (promoCode.trim()) {
      try {
        const response = await xpLeadsRepository.ValidatePromoCode({
          promo_code: promoCode,
        });
        if (response.Results.length > 0) {
          console.log('this is response', response.Results);
          const isValid = response.Results[0].cnt === 1;
          setCntCount(response.Results[0].cnt);

          if (isValid) {
            // Valid promo code - show remove icon and view icon
            setPromoValidate(true);
            setValidatedPromoCode(promoCode);
            CommonToastModel('success', response.Results[0].msg);
          } else {
            // Invalid promo code - keep showing APPLY button
            setPromoValidate(false);
            setValidatedPromoCode('');
            CommonToastModel('error', response.Results[0].msg);
          }
        } else {
          CommonToastModel('error', 'Invalid promo code');
          setPromoValidate(false);
          setValidatedPromoCode('');
        }
      } catch (error) {
        console.log('this is error', error);
        setPromoValidate(false);
        setValidatedPromoCode('');
      }
    }
  };

  const removePromoCode = () => {
    setPromoValidate(false);
    setCntCount(0);
    setValidatedPromoCode('');
    setValue('promoCode', '', {shouldValidate: false});
  };

  const viewOffers = async () => {
    const promoCodeValue = watch('promoCode');
    try {
      const response = await xpLeadsRepository.GetOfferDetailsByPromoCode({
        promo_code: promoCodeValue,
      });
      if (response.Offers.length > 0) {
        setOffersOfPromoCode(response.Offers);
        setShowOffersBottomSheet(true);
        console.log('this is response', response.Offers);
      } else {
        CommonToastModel('error', response.Msg);
      }
    } catch (error) {
      console.log('this is error', error);
    }
  };

  const closeOffersBottomSheet = () => {
    setShowOffersBottomSheet(false);
    setOffersOfPromoCode([]);
  };

  const onBackPress = () => {
    dispatch(
      setLeadEntry({
        ...xpLeadEntryDetails,
        selectedTab: 'AddressDetails',
      }),
    );
  };

  const onFormSubmit: SubmitHandler<IRequirementsFormData> = data => {
    console.log('this is data', data);

    // Check if promo code is entered but not validated
    if (data.promoCode && data.promoCode.trim() && !promoValidate) {
      CommonToastModel(
        'error',
        'Please validate the promo code before submitting',
      );
      return;
    }

    // Dispatch to Redux store
    dispatch(setRequirements(data));

    if (basicInfo?.leadSource.toLowerCase() === 'cold leads') {
      onSubmit?.();
    } else {
      dispatch(setSelectedTab('FinalSubmit'));
      CommonToastModel('success', 'Requirements saved successfully');
    }
  };

  const goToFinalPage = handleSubmit(onFormSubmit);

  return (
    <View style={{flex: 1}}>
      <KeyboardAwareScrollView
        enableOnAndroid
        extraScrollHeight={80}
        resetScrollToCoords={{x: 0, y: 0}}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1, paddingBottom: 50}}
        style={styles.container}>
        <View style={styles.contentContainer}>
          {/* Interior/Exterior Selection */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="int_ext_type"
              render={({field: {value}}) => (
                <View style={styles.checkboxContainer}>
                  <View style={styles.modernHeader}>
                    <View style={styles.headerIconContainer}>
                      <Ionicons
                        name="home-outline"
                        size={18}
                        color={Colors.primary_shades_bg_5}
                      />
                    </View>
                    <View style={styles.headerTextContainer}>
                      <Text style={styles.modernHeaderTitle}>
                        Select Type
                        <Text style={styles.requiredStar}> *</Text>
                      </Text>
                      <Text style={styles.modernHeaderSubtitle}>
                        {intExtList.length > 0
                          ? 'Choose Interior and/or Exterior painting'
                          : 'No data found'}
                      </Text>
                    </View>
                  </View>
                  {intExtList.map((item, index) => (
                    <View key={index} style={styles.bouncyCheckboxItem}>
                      <BouncyCheckbox
                        size={22}
                        fillColor={Colors.primary_shades_bg_5}
                        unFillColor={Colors.full_white}
                        text={item.lov_value}
                        iconStyle={{borderColor: Colors.color_gray}}
                        innerIconStyle={{borderWidth: 2}}
                        textStyle={{
                          fontSize: 14,
                          fontFamily: Fonts.PoppinsRegular,
                          color: Colors.color_black,
                          textDecorationLine: 'none',
                        }}
                        isChecked={item.isChecked}
                        onPress={() => checkValue(item)}
                      />
                    </View>
                  ))}
                  {errors.int_ext_type?.message && (
                    <Text style={styles.errorText}>
                      {errors.int_ext_type.message}
                    </Text>
                  )}
                </View>
              )}
            />
          </View>

          {/* Carpet Area - Only if Interior is selected */}
          {interiorDetail && (
            <View style={styles.fieldContainer}>
              <Controller
                control={control}
                name="carpetArea"
                render={({field: {onChange, value}}) => (
                  <CustomInputField
                    label="Carpet Area"
                    placeholder="Carpet area(approx in Sq.Ft.)"
                    value={value}
                    onChangeText={(text: string) => onChange(text)}
                    requiredStar={true}
                    isFloatingLabel={false}
                    keyboardType="numeric"
                    maxLength={4}
                    error={isSubmitted ? errors.carpetArea?.message : undefined}
                  />
                )}
              />
            </View>
          )}

          {/* No Of Rooms - Only if Interior is selected */}
          {interiorDetail && (
            <View style={styles.fieldContainer}>
              <Controller
                control={control}
                name="noOfRooms"
                render={({field: {onChange, value}}) => (
                  <CustomDropdown
                    dataList={noOfRoomsOptions}
                    label="No Of rooms"
                    setSelectedValue={(val: DropdownItem | null) => {
                      setSelectedNoOfRooms(val);
                      onChange(val?.lov_code || '');
                    }}
                    selectedValue={selectedNoOfRooms}
                    requiredStar={true}
                    lovValue="lov_value"
                    placeholder="Select"
                    error={isSubmitted ? errors.noOfRooms?.message : undefined}
                  />
                )}
              />
            </View>
          )}

          {/* No Of Floors - Only if Exterior is selected */}
          {exteriorDetail && (
            <View style={styles.fieldContainer}>
              <Controller
                control={control}
                name="noOfFloors"
                render={({field: {onChange, value}}) => (
                  <CustomDropdown
                    dataList={noOfFloorsOptions}
                    label="No Of Floors"
                    setSelectedValue={(val: DropdownItem | null) => {
                      setSelectedNoOfFloors(val);
                      onChange(val?.lov_code || '');
                    }}
                    selectedValue={selectedNoOfFloors}
                    requiredStar={true}
                    lovValue="lov_value"
                    placeholder="Select"
                    error={isSubmitted ? errors.noOfFloors?.message : undefined}
                  />
                )}
              />
            </View>
          )}

          {/* Painting Type */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="paintingType"
              render={({field: {onChange, value}}) => (
                <View style={styles.checkboxContainer}>
                  <View style={styles.modernHeader}>
                    <View style={styles.headerIconContainer}>
                      <Ionicons
                        name="color-palette-outline"
                        size={18}
                        color={Colors.primary_shades_bg_5}
                      />
                    </View>
                    <View style={styles.headerTextContainer}>
                      <Text style={styles.modernHeaderTitle}>
                        Painting Type
                        <Text style={styles.requiredStar}> *</Text>
                      </Text>
                      <Text style={styles.modernHeaderSubtitle}>
                        Select your preferred painting type
                      </Text>
                    </View>
                  </View>
                  {paintingTypeList && paintingTypeList.length > 0 ? (
                    paintingTypeList.map((item: any) => (
                      <View
                        key={item.lov_code}
                        style={styles.bouncyCheckboxItem}>
                        <BouncyCheckbox
                          size={22}
                          fillColor={Colors.primary_shades_bg_5}
                          unFillColor={Colors.full_white}
                          text={item.lov_value}
                          iconStyle={{borderColor: Colors.color_gray}}
                          innerIconStyle={{borderWidth: 2}}
                          textStyle={{
                            fontSize: 14,
                            fontFamily: Fonts.PoppinsRegular,
                            color: Colors.color_black,
                            textDecorationLine: 'none',
                          }}
                          isChecked={value === item.lov_code}
                          onPress={() => onChange(item.lov_code)}
                          useBuiltInState={false}
                        />
                      </View>
                    ))
                  ) : (
                    <Text style={styles.noDataText}>No data found</Text>
                  )}
                  {errors.paintingType?.message && (
                    <Text style={styles.errorText}>
                      {errors.paintingType.message}
                    </Text>
                  )}
                </View>
              )}
            />
          </View>

          {/* Type of Site Dropdown */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="typeOfSite"
              render={({field: {onChange, value}}) => (
                <CustomDropdown
                  dataList={siteTypeOptions}
                  label="Type of Site"
                  setSelectedValue={(val: DropdownItem | null) => {
                    setSelectedSiteType(val);
                    onChange(val?.lov_code || '');
                  }}
                  selectedValue={selectedSiteType}
                  requiredStar={true}
                  lovValue="lov_value"
                  placeholder="Select"
                  error={errors.typeOfSite?.message}
                />
              )}
            />
          </View>

          {/* Promo Code */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="promoCode"
              render={({field: {onChange, value}}) => (
                <View style={styles.promoContainer}>
                  <View style={styles.modernHeader}>
                    <View style={styles.headerIconContainer}>
                      <Ionicons
                        name="pricetag-outline"
                        size={18}
                        color={Colors.primary_shades_bg_5}
                      />
                    </View>
                    <View style={styles.headerTextContainer}>
                      <Text style={styles.modernHeaderTitle}>
                        Have Any Promo Code?
                      </Text>
                      <Text style={styles.modernHeaderSubtitle}>
                        Apply promo code to get exclusive offers
                      </Text>
                    </View>
                  </View>
                  <View style={styles.promoInputContainer}>
                    <View style={styles.promoInputWrapper}>
                      <CustomInputField
                        label="Promo Code"
                        placeholder="Enter Here"
                        value={value}
                        onChangeText={(text: string) => onChange(text)}
                        requiredStar={false}
                        isFloatingLabel={false}
                        readOnly={promoValidate}
                      />
                    </View>
                    <View style={styles.promoButtonWrapper}>
                      {!promoValidate ? (
                        <CustomButton
                          title="APPLY"
                          onPress={() => validatePromoCode(value)}
                          type="Flat"
                          paddingVertical={10}
                          paddingHorizontal={16}
                          fontSize={10}
                          disabled={!value.trim()}
                          bgColor={Colors.primary_shades_bg_4}
                          isAPICall={false}
                          radius={8}
                        />
                      ) : (
                        <View style={styles.promoButtonContainer}>
                          <TouchableOpacity
                            style={styles.removeIconContainer}
                            onPress={removePromoCode}
                            activeOpacity={0.7}>
                            <Ionicons
                              name="close"
                              size={24}
                              color={Colors.color_red}
                            />
                          </TouchableOpacity>
                          {cntCount === 1 && (
                            <TouchableOpacity
                              style={styles.viewIconContainer}
                              onPress={viewOffers}
                              activeOpacity={0.7}>
                              <Ionicons
                                name="gift"
                                size={24}
                                color={Colors.primary_shades_bg_5}
                              />
                            </TouchableOpacity>
                          )}
                        </View>
                      )}
                    </View>
                  </View>
                </View>
              )}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>

      {/* Action Buttons - Fixed at bottom */}
      {basicInfo?.leadSource.toLowerCase() === 'cold leads' ? (
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <View style={{width: '49%'}}>
            <CustomButton
              title="BACK"
              onPress={onBackPress}
              isAPICall={false}
              disabled={false}
              radius={0}
              fontSize={14}
              paddingVertical={12}
              paddingHorizontal={24}
              type="Flat"
              bgColor={Colors.primary_shades_bg_4}
              useGradient={true}
              gradientColors={[
                Colors.primary_shades_bg_2,
                Colors.primary_shades_bg_5,
              ]}
              iconName="arrow-left"
              iconFamily="FontAwesome"
              iconPosition="left"
            />
          </View>
          <View style={{width: '49%'}}>
            <CustomButton
              title="Submit"
              onPress={goToFinalPage}
              type="Flat"
              paddingVertical={12}
              paddingHorizontal={24}
              fontSize={14}
              disabled={false}
              bgColor={Colors.primary_shades_bg_5}
              isAPICall={false}
              radius={0}
              useGradient={true}
              gradientColors={[Colors.GreenColor, Colors.color_dark_green]}
              iconName="send-o"
              iconFamily="FontAwesome"
              iconPosition="left"
            />
          </View>
        </View>
      ) : (
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <View style={{width: '49%'}}>
            <CustomButton
              title="BACK"
              onPress={onBackPress}
              isAPICall={false}
              disabled={false}
              radius={0}
              fontSize={14}
              paddingVertical={12}
              paddingHorizontal={24}
              type="Flat"
              bgColor={Colors.primary_shades_bg_4}
              useGradient={true}
              gradientColors={[
                Colors.primary_shades_bg_2,
                Colors.primary_shades_bg_5,
              ]}
              iconName="arrow-left"
              iconFamily="FontAwesome"
              iconPosition="left"
            />
          </View>
          <View style={{width: '49%'}}>
            <CustomButton
              title="Next"
              onPress={goToFinalPage}
              type="Flat"
              paddingVertical={12}
              paddingHorizontal={24}
              fontSize={14}
              disabled={false}
              bgColor={Colors.primary_shades_bg_5}
              isAPICall={false}
              radius={0}
              useGradient={true}
              gradientColors={[Colors.GreenColor, Colors.color_dark_green]}
              iconName="arrow-right"
              iconFamily="FontAwesome"
              iconPosition="right"
            />
          </View>
        </View>
      )}

      {/* Offers Bottom Sheet */}
      <CustomBottomSheet
        isVisible={showOffersBottomSheet}
        sheetTitle="Promo Code Offers"
        onClose={closeOffersBottomSheet}>
        <KeyboardAwareScrollView
          style={styles.offersScrollView}
          showsVerticalScrollIndicator={false}>
          {offersOfPromoCode.length > 0 ? (
            offersOfPromoCode.map((offer, index) => (
              <View key={offer.SrlNo || index} style={styles.offerItem}>
                <View style={styles.offerHeader}>
                  <Text style={styles.offerName}>{offer.OfferName}</Text>
                  <Text style={styles.promoCodeBadge}>{offer.PromoCode}</Text>
                </View>
                <Text style={styles.offerDescription}>{offer.Description}</Text>
                {index < offersOfPromoCode.length - 1 && (
                  <View style={styles.offerDivider} />
                )}
              </View>
            ))
          ) : (
            <View style={styles.noOffersContainer}>
              <Text style={styles.noOffersText}>No offers available</Text>
            </View>
          )}
        </KeyboardAwareScrollView>
      </CustomBottomSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.full_white,
  },
  contentContainer: {
    padding: 16,
  },
  fieldContainer: {
    marginBottom: 8,
  },
  checkboxContainer: {
    marginBottom: 0,
  },
  modernHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary_shades_bg_5,
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginBottom: 12,
  },
  headerIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.full_white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    shadowColor: Colors.color_black,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 1,
  },
  headerTextContainer: {
    flex: 1,
  },
  modernHeaderTitle: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.color_black,
    marginBottom: 1,
  },
  modernHeaderSubtitle: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_gray,
    lineHeight: 14,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_black,
    marginBottom: 12,
  },
  bouncyCheckboxItem: {
    marginBottom: 12,
  },
  requiredStar: {
    color: Colors.color_red,
    fontSize: 14,
  },
  noDataText: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_gray,
    marginTop: 8,
  },
  promoContainer: {
    marginBottom: 0,
  },
  promoLabel: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_black,
    marginBottom: 8,
  },
  promoInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 10,
  },
  promoInputWrapper: {
    flex: 1,
  },
  promoButtonWrapper: {
    justifyContent: 'flex-end',
    paddingBottom: 12,
  },
  promoButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  removeIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.color_red + '15',
    borderRadius: 8,
    padding: 6,
    borderWidth: 1,
    borderColor: Colors.color_red + '20',
  },
  viewIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
    borderRadius: 8,
    padding: 6,
  },
  buttonContainer: {
    marginTop: 18,
    alignItems: 'center',
  },
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 8,
  },
  backButtonContainer: {
    flex: 1,
  },
  submitButtonContainer: {
    flex: 1,
  },
  errorText: {
    fontSize: 12,
    color: Colors.color_red,
    fontFamily: Fonts.PoppinsRegular,
    marginTop: 4,
  },
  offersScrollView: {
    flex: 1,
    maxHeight: 400,
  },
  offerItem: {
    paddingVertical: 16,
    paddingHorizontal: 4,
  },
  offerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  offerName: {
    fontSize: 16,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_black,
    flex: 1,
    marginRight: 8,
  },
  promoCodeBadge: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_5,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  offerDescription: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_gray,
    lineHeight: 20,
  },
  offerDivider: {
    height: 1,
    backgroundColor: Colors.color_gray + '40',
    marginTop: 16,
  },
  noOffersContainer: {
    paddingVertical: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noOffersText: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_gray,
  },
});

export default Requirements;
