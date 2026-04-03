import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Pressable,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import LottieView from 'lottie-react-native';
import { AppDispatch } from '../../../../store';
import { SalesTeamRepository } from '../../../../../infrastructure/repositories/SalesTeam/SalesTeamRepository';
import { RootState } from '../../../../store/rootReducer';
import { CommonToastModel } from '../../../../utils/ToastMessageModel';
import {
  resetSalesTeamDetails,
  setIfscValidate,
  setSalesTeamDetails,
} from '../../../../store/reducers/salesTeamDetailsSlice';
import CustomInputField from '../../../../components/AllInputs/CustomInputField';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomDropdown from '../../../../components/AllInputs/CustomDropdown';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { getFileIcon } from '../../../../utils/getFileIcon';
import CustomImageViewer from '../../../../components/CustomImageViewer';
import CustomImageFilePicker from '../../../../components/CustomImageFilePicker';
import { SalesTeamAccountTypeData } from '../../../../../domain/entities/SalesTeam/SalesTeamDetailsData';
import {
  IBankInfo,
  initialBankInfo,
} from '../../../../store/types/saleTeamDetails.interface';
import { BankInformationSchema } from '../../../../../domain/schemas/SalesTeamDetails/BankInformation.schema';
// import {BankInformationSchema} from '../../../../../../../domain/schemas/SalesTeamDetails/BankInformation.schema';

interface Props {
  accountType: SalesTeamAccountTypeData[];
  navigation: any;
  route: any;
  onPressBackHome: any;
}

const BankInformation: React.FC<any> = ({ accountTypeData }) => {
  const dispatch = useDispatch<AppDispatch>();
  const salesTeamRepository = new SalesTeamRepository();
  const [ifsc, setIfsc] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [isValidated, setIsValidated] = useState(false);
  const [isTypeLoading, setIsTypeLoading] = useState(false);

  const [image, setImage] = useState<string | null>(null);
  const [isImagePickerVisible, setIsImagePickerVisible] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showImageViewer, setShowImageViewer] = useState(false);
  const [accountType, setaccountType] = useState<SalesTeamAccountTypeData[]>(
    [],
  );
  const [file, setFile] = useState<{
    name: string;
    uri: string;
    type: string;
    size?: number;
    fileBase64?: string;
  } | null>(null);

  const allSalesTeamDetails = useSelector(
    (state: RootState) => state.salesTeamDetails,
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<IBankInfo>({
    resolver: yupResolver(BankInformationSchema),
    mode: 'onChange',
    defaultValues: initialBankInfo,
  });

  const handleValidate = async () => {
    try {
      setIsValidating(true);
      setIsValidated(false);
      const response = await salesTeamRepository.getIFSCValidation(ifsc);
      if (response) {
        setValue('bankName', response.BANK, {
          shouldValidate: true,
          shouldDirty: true,
        });
        setValue('branchName', response.BRANCH, {
          shouldValidate: true,
          shouldDirty: true,
        });
        setTimeout(() => {
          setIsValidated(true);
        }, 100);
      } else {
        CommonToastModel('error', 'Invalid IFSC Code', 3000);
        setIsValidated(false);
      }
    } catch (err) {
      CommonToastModel('error', 'Invalid IFSC Code', 3000);
      setIsValidated(false);
    } finally {
      setIsValidating(false);
    }
  };

  const handleImageSelected = React.useCallback((img: string | null) => {
    setImage(img);
    setFile(null);
    setValue('image', img || '', { shouldValidate: true });
  }, []);

  const handleFileSelected = React.useCallback((f: any) => {
    setFile(f);
    setImage(null);
    setValue('image', f?.uri || '', { shouldValidate: true });
  }, []);

  const onSubmit = (data: IBankInfo) => {
    dispatch(
      setSalesTeamDetails({
        ...allSalesTeamDetails,
        bankInfo: data,

        selectedTab: 'idProof',
      }),
    );
  };

  const preViewData = (url: string) => {
    setPreviewUrl(url);
    setShowImageViewer(true);
  };

  const onBackPress = () => {
    dispatch(
      setSalesTeamDetails({
        ...allSalesTeamDetails,
        selectedTab: 'basicInformation',
      }),
    );
  };

  useEffect(() => {
    if (allSalesTeamDetails && allSalesTeamDetails.bankInfo) {
      const bankInfoData: any = allSalesTeamDetails.bankInfo;

      if (bankInfoData) {
        setValue('ifscCode', bankInfoData?.ifscCode || '');
        setIfsc(bankInfoData?.ifscCode || '');
        setValue('bankName', bankInfoData?.bankName || '');
        setValue('branchName', bankInfoData?.branchName || '');
        setValue('accountNo', bankInfoData?.accountNo || '');
        setValue('confirmAccountNo', bankInfoData?.confirmAccountNo || '');
        setValue('image', bankInfoData?.image || '');
        setImage(bankInfoData?.image || null);

        setValue('accountType', bankInfoData?.accountType || '');
        if (bankInfoData?.accountType) {
          const selected = accountTypeData?.SalesTeamAccountTypeData?.find(
            (item: any) => item.lov_code === bankInfoData.accountType,
          );
          if (selected) {
            setaccountType(selected);
          }
        }
      }
    }
  }, [allSalesTeamDetails.bankInfo, accountTypeData]);

  return (
    <>
      <View
        style={{
          flex: 1,
        }}>
        <ScrollView
          style={{ padding: 15 }}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={true}>
          <View>
            <View style={{ flex: 2, marginRight: 8 }}>
              <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 2, marginRight: 8 }}>
                  <Controller
                    control={control}
                    name="ifscCode"
                    render={({ field: { onChange } }) => (
                      <CustomInputField
                        label="IFSC Code"
                        requiredStar={true}
                        value={ifsc}
                        onChangeText={(text: string) => {
                          setIfsc(text);
                          onChange(text);
                        }}
                        multiline={false}
                        error={errors.ifscCode?.message}
                        isFloatingLabel={false}
                      />
                    )}
                  />
                </View>

                <View style={{}}>
                  {isValidating ? (
                    <LottieView
                      autoPlay
                      style={{ width: 60, height: 40 }}
                      source={require('../../../../assets/lotty/contentLoader.json')}
                    />
                  ) : isValidated ? (
                    <LottieView
                      source={require('../../../../assets/lotty/greenTick.json')}
                      autoPlay
                      loop={false}
                      style={{ width: 60, height: 50 }}
                    />
                  ) : (
                    <CustomButton
                      title="VALIDATE"
                      onPress={handleValidate}
                      isAPICall={false}
                      disabled={!ifsc}
                      radius={8}
                      fontSize={11}
                      paddingVertical={10}
                      paddingHorizontal={6}
                      type="Flat"
                      bgColor={Colors.primary_shades_bg_4}
                    />
                  )}
                </View>
              </View>
            </View>

            <Controller
              control={control}
              name="bankName"
              render={({ field: { onChange, value } }) => (
                <CustomInputField
                  label="Bank Name"
                  requiredStar={true}
                  value={value}
                  readOnly={true}
                  onChangeText={onChange}
                  multiline={false}
                  error={errors.bankName?.message}
                  isFloatingLabel={false}
                />
              )}
            />

            <Controller
              control={control}
              name="branchName"
              render={({ field: { onChange, value } }) => (
                <CustomInputField
                  label="Branch Name"
                  requiredStar={true}
                  readOnly={true}
                  value={value}
                  onChangeText={onChange}
                  multiline={false}
                  error={errors.branchName?.message}
                  isFloatingLabel={false}
                />
              )}
            />

            <Controller
              control={control}
              name="accountNo"
              render={({ field: { onChange, value } }) => (
                <CustomInputField
                  label="Account No"
                  requiredStar={true}
                  value={value}
                  onChangeText={onChange}
                  multiline={false}
                  error={errors.accountNo?.message}
                  isFloatingLabel={false}
                  keyboardType="phone-pad"
                />
              )}
            />

            <Controller
              control={control}
              name="confirmAccountNo"
              render={({ field: { onChange, value } }) => (
                <CustomInputField
                  label="Confirm Account Number"
                  requiredStar={true}
                  value={value}
                  onChangeText={onChange}
                  multiline={false}
                  error={errors.confirmAccountNo?.message}
                  isFloatingLabel={false}
                  keyboardType="phone-pad"
                />
              )}
            />

            <Controller
              control={control}
              name="accountType"
              render={({ field: { onChange, value } }) => (
                <CustomDropdown
                  label="Account Type"
                  dataList={accountTypeData?.SalesTeamAccountTypeData}
                  selectedValue={accountTypeData?.SalesTeamAccountTypeData?.find(
                    (option: any) => option.lov_code === value,
                  )}
                  setSelectedValue={(selectedItem: any) => {
                    setaccountType(selectedItem);
                    onChange(selectedItem.lov_code);
                  }}
                  lovValue="lov_value"
                  requiredStar={true}
                  showLoaderContent={isTypeLoading}
                  error={errors.accountType?.message}
                  readOnly={isTypeLoading}
                />
              )}
            />

            <View style={{ marginTop: 18 }}>
              {!image && (
                <View style={styles.uploadSection}>
                  <Pressable onPress={() => setIsImagePickerVisible(true)}>
                    <View
                      style={styles.premiumUploadButton}
                      accessibilityLabel="Upload"
                      accessibilityRole="button">
                      <LinearGradient
                        colors={[Colors.color_purple, Colors.primary_shades_bg]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                      >
                        <View style={styles.premiumUploadGradient}>
                          <FontAwesome
                            name="cloud-upload"
                            size={16}
                            color={Colors.full_white}
                          />
                          <Text style={styles.premiumUploadText}>Upload</Text>
                        </View>
                      </LinearGradient>
                    </View>
                  </Pressable>
                  <View style={{ flex: 1, flexDirection: 'column' }}>
                    <Text style={styles.sectionTitle}>
                      Upload your cancelled cheque or passbook front page image
                    </Text>
                  </View>

                  <View style={{ flex: 1, flexDirection: 'column' }}>
                    <Text style={styles.imagesectionTitle}>
                      Image should be in JPEG or PNG format & size should not be
                      larger then 3MB
                    </Text>
                  </View>

                  {errors.image?.message && (
                    <Text
                      style={{
                        textAlign: 'center',
                        fontSize: 9,
                        color: Colors.color_red,
                        fontFamily: Fonts.PoppinsMedium,
                        marginTop: 3,
                        marginLeft: 5,
                      }}>
                      {errors.image.message}
                    </Text>
                  )}
                </View>
              )}
            </View>

            {image && (
              <View style={styles.imageCard}>
                <View style={styles.imageHeader}>
                  <Text style={{ ...styles.sectionTitle, marginTop: 0 }}>
                    {' '}
                    Selected Cheque book / Passbook{' '}
                  </Text>
                </View>
                <View style={styles.imageContainer}>
                  <Image
                    source={{ uri: image }}
                    style={styles.image}
                    resizeMode="cover"
                  />
                  <TouchableOpacity
                    style={styles.cornerIconTopRight}
                    onPress={() => setImage(null)}
                    activeOpacity={0.7}
                    accessibilityLabel="Remove image"
                    accessibilityRole="button">
                    <FontAwesome
                      name="times"
                      size={16}
                      color={Colors.RedColor}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.cornerIconBottomLeft}
                    onPress={() => preViewData(image)}
                    activeOpacity={0.7}
                    accessibilityLabel="Preview image"
                    accessibilityRole="button">
                    <FontAwesome
                      name="eye"
                      size={16}
                      color={Colors.primary_shades_bg}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        </ScrollView>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ width: '49%' }}>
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
          <View style={{ width: '49%' }}>
            <CustomButton
              title="NEXT"
              onPress={handleSubmit(onSubmit)}
              isAPICall={false}
              disabled={false}
              radius={0}
              fontSize={14}
              paddingVertical={12}
              paddingHorizontal={24}
              type="Flat"
              bgColor={Colors.primary_shades_bg_4}
              useGradient={true}
              gradientColors={[Colors.GreenColor, Colors.color_dark_green]}
              iconName="arrow-right"
              iconFamily="FontAwesome"
              iconPosition="right"
            />
          </View>
        </View>

        {showImageViewer && (
          <CustomImageViewer
            imagesList={[]}
            singleImage={{ url: previewUrl || '', title: 'Photo' }}
            sendDataToParent={setShowImageViewer}
          />
        )}

        <CustomImageFilePicker
          onImageSelected={handleImageSelected}
          onFileSelected={handleFileSelected}
          showCamera={true}
          showGallery={true}
          showFile={false}
          allowPdf={true}
          allowWord={true}
          allowExcel={true}
          isBottomSheetVisible={isImagePickerVisible}
          onBottomSheetClose={() => setIsImagePickerVisible(false)}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  uploadSection: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
    display: 'flex',

    justifyContent: 'space-between',
    alignItems: 'center',
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.primary_tints_bg_1,
    marginBottom: 4,
    marginTop: 10,
    fontFamily: Fonts.RobotoMedium,
    textAlign: 'center',
  },

  nextsectionTitle: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.primary_tints_bg_1,
    marginLeft: 60,
    marginBottom: 4,
    fontFamily: Fonts.RobotoMedium,
    textAlign: 'center',
  },

  imagesectionTitle: {
    fontSize: 10,
    fontWeight: '400',
    color: Colors.color_gray,
    marginBottom: 4,
    marginTop: 10,
    fontFamily: Fonts.RobotoMedium,
    textAlign: 'center',
  },
  nextimagesectionTitle: {
    fontSize: 10,
    fontWeight: '200',
    color: Colors.color_gray,

    marginLeft: 80,
    marginBottom: 4,
    marginTop: -5,

    fontFamily: 'Roboto-Bold',
  },

  premiumUploadButton: {
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.13,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 10,
  },

  premiumUploadGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 28,
    borderRadius: 18,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  premiumUploadText: {
    marginLeft: 5,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.full_white,
    fontFamily: 'Roboto-Medium',
    letterSpacing: 0.2,
  },

  fileCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    shadowColor: Colors.color_dark_gray,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  fileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fileIconContainer: {
    backgroundColor: Colors.color_bg,
    borderRadius: 8,
    padding: 6,
  },
  fileInfo: {
    flex: 1,
    marginLeft: 10,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.color_black,
  },
  fileType: {
    fontSize: 11,
    color: Colors.color_dark_gray,
  },
  removeButton: {
    padding: 3,
    borderRadius: 8,
    backgroundColor: Colors.color_bg,
  },

  cornerIconBottomLeft: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 14,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },

  imageContainer: {
    alignSelf: 'center',
    position: 'relative',
    width: '100%',
    height: 120,
    backgroundColor: Colors.color_bg,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    shadowColor: Colors.color_dark_gray,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  imageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  imageTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.color_black,
    margin: 'auto',
  },

  cornerIconTopRight: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 14,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.RedColor,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },

  image: {
    width: '100%',
    height: 120,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
    objectFit: 'cover',
  },
});

export default BankInformation;
