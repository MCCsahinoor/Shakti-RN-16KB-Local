import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useDispatch, useSelector} from 'react-redux';
import {
  Controller,
  useForm,
  type Resolver,
  type SubmitHandler,
} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {XpLeadAddressDetailsSchema} from '../../../../domain/schemas/XpLeadEntry/AddressDetails.schema';
import {
  IAddressFormData,
  InitialAddressFormData,
} from '../../../store/types/xpLeadEntry.interface';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {Colors, Fonts} from '../../../theme/theme';
import {
  setAddressDetails,
  addValidatedTab,
  setLeadEntry,
} from '../../../store/reducers/xpLeadEntrySlice';
import {RootState} from '../../../store/rootReducer';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

interface AddressDetailsProps {
  onNext?: () => void;
}

interface PaintingCategory {
  lov_code: string;
  lov_value: string;
  isChecked: boolean;
}

const XpLeadAddressDetails: React.FC<AddressDetailsProps> = ({onNext}) => {
  const schemaResolver = yupResolver(
    XpLeadAddressDetailsSchema,
  ) as unknown as Resolver<IAddressFormData>;

  const {
    control,
    handleSubmit,
    formState: {errors},
    setValue,
  } = useForm<IAddressFormData>({
    resolver: schemaResolver,
    mode: 'onTouched',
    defaultValues: InitialAddressFormData,
  });

  const dispatch = useDispatch();
  const xpLeadEntryDetails = useSelector(
    (state: RootState) => state.XpLeadEntryDetails,
  );

  // Get LOV data from Redux store
  const {lovData} = useSelector((state: RootState) => state.XpLeadEntryDetails);

  const [paintingCategoryList, setPaintingCategoryList] = useState<
    PaintingCategory[]
  >([]);

  // Initialize painting category list from Redux
  useEffect(() => {
    if (lovData.paintingCategoryList.length > 0) {
      const lookingForValues = xpLeadEntryDetails?.addressDetails?.lookingFor
        ? xpLeadEntryDetails.addressDetails.lookingFor
            .split(',')
            .map((v: string) => v.trim())
        : [];

      const updatedPaintingCategoryList = lovData.paintingCategoryList.map(
        (item: any) => ({
          lov_code: item.lov_code,
          lov_value: item.lov_value,
          isChecked: lookingForValues.includes(item.lov_code),
        }),
      );

      setPaintingCategoryList(updatedPaintingCategoryList);
    } else {
      setPaintingCategoryList([]);
    }
  }, [
    lovData.paintingCategoryList,
    xpLeadEntryDetails.addressDetails.lookingFor,
  ]);

  const updatePaintList = (item: PaintingCategory) => {
    setPaintingCategoryList(prev => {
      const updated = prev.map(category =>
        category.lov_code === item.lov_code
          ? {...category, isChecked: !category.isChecked}
          : category,
      );

      // Update the lookingFor field in react-hook-form
      const selectedCategories = updated
        .filter(category => category.isChecked)
        .map(category => category.lov_code)
        .join(',');

      setValue('lookingFor', selectedCategories, {shouldValidate: true});

      return updated;
    });
  };
  const onBackPress = () => {
    dispatch(
      setLeadEntry({
        ...xpLeadEntryDetails,
        selectedTab: 'BasicInformation',
      }),
    );
  };

  const onSubmit: SubmitHandler<IAddressFormData> = data => {
    // Dispatch to Redux store
    dispatch(setAddressDetails(data));
    dispatch(addValidatedTab('addressDetails'));
    CommonToastModel('success', 'Address details saved successfully', 2000);
    onNext?.();
  };

  // Populate form with store data on mount
  useEffect(() => {
    if (xpLeadEntryDetails?.addressDetails) {
      const addressData: any = xpLeadEntryDetails.addressDetails;
      Object.keys(addressData).forEach(key => {
        if (addressData[key] !== undefined) {
          setValue(key as keyof IAddressFormData, addressData[key], {
            shouldValidate: false,
          });
        }
      });

      // Update painting category list based on lookingFor
      const lookingForValues = xpLeadEntryDetails.addressDetails.lookingFor
        ? xpLeadEntryDetails.addressDetails.lookingFor
            .split(',')
            .map((v: string) => v.trim())
        : [];

      setPaintingCategoryList(prev =>
        prev.map(category => ({
          ...category,
          isChecked: lookingForValues.includes(category.lov_code),
        })),
      );
    }
  }, [xpLeadEntryDetails.addressDetails, setValue]);

  return (
    <View style={{flex: 1}}>
      <KeyboardAwareScrollView
        enableOnAndroid
        extraScrollHeight={80}
        resetScrollToCoords={{x: 0, y: 0}}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1, paddingBottom: 50}}
        style={{backgroundColor: Colors.full_white}}>
        <View style={{padding: 16}}>
          {/* Flat No/House No/Apartment Name */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="residentialAddress"
              render={({field: {onChange, value}}) => (
                <CustomInputField
                  label="Flat No/House No/Apartment Name"
                  placeholder="Enter here"
                  value={value}
                  onChangeText={(text: string) => onChange(text)}
                  requiredStar={true}
                  isFloatingLabel={false}
                  error={errors.residentialAddress?.message}
                />
              )}
            />
          </View>

          {/* Area,Colony,Street,Sector,Village */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="streetAddress"
              render={({field: {onChange, value}}) => (
                <CustomInputField
                  label="Area,Colony,Street,Sector,Village"
                  placeholder="Enter here"
                  value={value}
                  onChangeText={(text: string) => onChange(text)}
                  requiredStar={true}
                  isFloatingLabel={false}
                  error={errors.streetAddress?.message}
                />
              )}
            />
          </View>

          {/* Landmark */}
          <View style={styles.fieldContainer}>
            <Controller
              control={control}
              name="landmark"
              render={({field: {onChange, value}}) => (
                <CustomInputField
                  label="Landmark"
                  placeholder="Eg. Near Apollo Hospital"
                  value={value}
                  onChangeText={(text: string) => onChange(text)}
                  requiredStar={true}
                  isFloatingLabel={false}
                  error={errors.landmark?.message}
                />
              )}
            />
          </View>

          {/* What Are You Looking For? */}
          <View style={styles.lookingForContainer}>
            <Controller
              control={control}
              name="lookingFor"
              render={({field: {value}}) => (
                <>
                  <View style={styles.modernHeader}>
                    <View style={styles.headerIconContainer}>
                      <Ionicons
                        name="brush-outline"
                        size={18}
                        color={Colors.primary_shades_bg_5}
                      />
                    </View>
                    <View style={styles.headerTextContainer}>
                      <Text style={styles.modernHeaderTitle}>
                        What Are You Looking For?
                        <Text style={styles.requiredStar}> *</Text>
                      </Text>
                      <Text style={styles.modernHeaderSubtitle}>
                        Select one or more options
                      </Text>
                    </View>
                  </View>

                  <View style={styles.flexCardBox}>
                    {paintingCategoryList.map((item, index) => (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.cardBox,
                          item.isChecked && styles.activeCardBox,
                        ]}
                        activeOpacity={0.7}
                        onPress={() => updatePaintList(item)}>
                        {/* Selected Indicator */}
                        {item.isChecked && (
                          <View style={styles.selectedBadge}>
                            <Icon
                              name="check-circle"
                              size={20}
                              color={Colors.GreenColor}
                            />
                          </View>
                        )}

                        <View
                          style={[
                            styles.iconContainer,
                            item.isChecked && styles.activeIconContainer,
                          ]}>
                          {item.lov_value === 'Painting' && (
                            <Image
                              source={require('../../../assets/images/paint-brush.png')}
                              style={styles.categoryIcon}
                              resizeMode="contain"
                            />
                          )}
                          {item.lov_value === 'Water Proofing' && (
                            <Image
                              source={require('../../../assets/images/waterproof.png')}
                              style={styles.categoryIcon}
                              resizeMode="contain"
                            />
                          )}
                        </View>
                        <Text
                          style={[
                            styles.categoryText,
                            item.isChecked && styles.activeCategoryText,
                          ]}>
                          {item.lov_code}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  {errors.lookingFor?.message && (
                    <Text style={styles.errorText}>
                      {errors.lookingFor.message}
                    </Text>
                  )}
                </>
              )}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
      {/* Action Buttons */}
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
            onPress={handleSubmit(onSubmit)}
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
    </View>
  );
};

const styles = StyleSheet.create({
  fieldContainer: {
    marginBottom: 8,
  },
  lookingForContainer: {
    marginBottom: 8,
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
  requiredStar: {
    color: Colors.color_red,
    fontSize: 13,
  },
  flexCardBox: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  cardBox: {
    width: '48%',
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 14,
    paddingTop: 16,
    paddingBottom: 14,
    marginBottom: 4,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    position: 'relative',
  },
  activeCardBox: {
    backgroundColor: '#F0FDF4',
    borderColor: Colors.GreenColor,
    borderWidth: 2,
    shadowColor: Colors.GreenColor,
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  selectedBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    zIndex: 1,
  },
  iconContainer: {
    marginBottom: 8,
    height: 50,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 25,
    padding: 8,
  },
  activeIconContainer: {
    backgroundColor: '#DCFCE7',
  },
  categoryIcon: {
    width: 34,
    height: 34,
  },
  categoryText: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.color_black,
    textAlign: 'center',
    lineHeight: 18,
  },
  activeCategoryText: {
    color: Colors.GreenColor,
  },
  errorText: {
    fontSize: 12,
    color: Colors.color_red,
    fontFamily: Fonts.PoppinsRegular,
    marginTop: 4,
  },
});

export default XpLeadAddressDetails;
