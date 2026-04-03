import { Controller, useForm } from 'react-hook-form';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import CustomInputField from '../../../../components/AllInputs/CustomInputField';
import LottieView from 'lottie-react-native';
import { useEffect, useState } from 'react';
import { SalesTeamRepository } from '../../../../../infrastructure/repositories/SalesTeam/SalesTeamRepository';
import { CommonToastModel } from '../../../../utils/ToastMessageModel';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  ICashWsBankFormData,
  ICashWsBankFormField,
  InitialCashWsBankFormData,
} from '../../../../store/types/cashWsSubDealer.interface';
import { BankInformationSchema } from '../../../../../domain/schemas/SubDealerKyc/BankInformation.schema';
import { Colors, Fonts } from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import CustomImageViewer from '../../../../components/CustomImageViewer';
import CustomImageFilePicker from '../../../../components/CustomImageFilePicker';
import { setCashWsSubDealerKyc } from '../../../../store/reducers/cashWsSubDealerKycSlice';
import { AppDispatch } from '../../../../store';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../store/rootReducer';
import React from 'react';

const SubDealerKycBankInformation: React.FC<any> = ({ stateTypeData }: any) => {
  const [isValidating, setIsValidating] = useState(false);
  const [isValidated, setIsValidated] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [binaryFile, setBinaryFile] = useState<any>(null);
  const [ifsc, setIfsc] = useState('');
  const [isImagePickerVisible, setIsImagePickerVisible] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showImageViewer, setShowImageViewer] = useState(false);

  const subDealerKycRepository = new SalesTeamRepository();
  const dispatch = useDispatch<AppDispatch>();
  const allCashWsSubDealerKycDetails = useSelector(
    (state: RootState) => state.cashWssubDealerKycDetails,
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<ICashWsBankFormData>({
    resolver: yupResolver(BankInformationSchema),
    mode: 'onChange',
    defaultValues: InitialCashWsBankFormData,
  });

  const handleValidate = async () => {
    try {
      setIsValidating(true);
      setIsValidated(false);
      const response = await subDealerKycRepository.getIFSCValidation(ifsc);

      if (response && typeof response === 'object' && response !== null) {
        setValue('bankName', response.BANK || '', {
          shouldValidate: true,
          shouldDirty: true,
        });
        setValue('branchName', response.BRANCH || '', {
          shouldValidate: true,
          shouldDirty: true,
        });
        setValue('ifscCode', response.IFSC || ifsc, {
          shouldValidate: true,
          shouldDirty: true,
        });
        setTimeout(() => setIsValidated(true), 100);
      } else {
        CommonToastModel(
          'error',
          'Invalid IFSC Code or Problem to transfer data from server',
          3000,
        );
        setIsValidated(false);
      }
    } catch (err) {
      console.log('IFSC validation error:', err);
      CommonToastModel(
        'error',
        'Something went wrong. Please try again.',
        3000,
      );
      setIsValidated(false);
    } finally {
      setIsValidating(false);
    }
  };

  const onSubmit = (data: ICashWsBankFormData) => {
    dispatch(
      setCashWsSubDealerKyc({
        ...allCashWsSubDealerKycDetails,
        bankInfo: {
          ...data,
          binaryFile: binaryFile,
        },
        selectedTab: 'idProof',
      }),
    );
  };

  const onBackPress = () => {
    dispatch(
      setCashWsSubDealerKyc({
        ...allCashWsSubDealerKycDetails,
        selectedTab: 'basicInformation',
      }),
    );
  };

  const handleImageSelected = React.useCallback((img: string | null) => {
    setImage(img);
    setValue('image', img || '', { shouldValidate: true });
  }, []);

  const handleRemoveImage = () => {
    setImage(null);
    setBinaryFile(null);
    setValue('image', '', { shouldValidate: true, shouldDirty: true });
    dispatch(
      setCashWsSubDealerKyc({
        ...allCashWsSubDealerKycDetails,
        bankInfo: {
          ...(allCashWsSubDealerKycDetails.bankInfo || {}),
          image: '',
          binaryFile: null,
        },
      }),
    );
  };

  const preViewData = (url: string) => {
    setPreviewUrl(url);
    setShowImageViewer(true);
  };

  useEffect(() => {
    if (allCashWsSubDealerKycDetails?.bankInfo) {
      const bankInfoData: any = allCashWsSubDealerKycDetails.bankInfo;
      if (bankInfoData) {
        setValue('ifscCode', bankInfoData?.ifscCode || '');
        setIfsc(bankInfoData?.ifscCode || '');
        setValue('bankName', bankInfoData?.bankName || '');
        setValue('branchName', bankInfoData?.branchName || '');
        setValue('accountNo', bankInfoData?.accountNo || '');
        setValue('confirmAccountNo', bankInfoData?.confirmAccountNo || '');
        setValue('image', bankInfoData?.image || '');
        setImage(bankInfoData?.image || null);
        setBinaryFile(bankInfoData?.binaryFile || null);
      }
    }
  }, [allCashWsSubDealerKycDetails.bankInfo, setValue]);

  const formFields: ICashWsBankFormField[] = [
    { name: 'bankName', label: 'Bank Name', required: true, readOnly: true },
    { name: 'branchName', label: 'Branch Name', required: true, readOnly: true },
    {
      name: 'accountNo',
      label: 'Account No',
      required: true,
      keyboardType: 'phone-pad',
    },
    {
      name: 'confirmAccountNo',
      label: 'Confirm Account Number',
      required: true,
      keyboardType: 'phone-pad',
    },
  ];
  return (
    <View style={{ flex: 1, flexDirection: 'column' }}>
      <KeyboardAwareScrollView
        enableOnAndroid
        extraScrollHeight={80}
        resetScrollToCoords={{ x: 0, y: 0 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, padding: 15, paddingBottom: 50 }}>
        <View
          style={{
            flexDirection: 'row',
            marginBottom: 10,
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View style={{ flex: 8, marginRight: 8 }}>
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
                    // Reset validation when IFSC changes
                    if (isValidated) {
                      setIsValidated(false);
                      setValue('bankName', '', { shouldValidate: true });
                      setValue('branchName', '', { shouldValidate: true });
                    }
                  }}
                  multiline={false}
                  error={errors.ifscCode?.message}
                  isFloatingLabel={false}
                  maxLength={11}
                />
              )}
            />
          </View>
          <View style={{ flex: 2, paddingBottom: 5 }}>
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
                disabled={!ifsc || ifsc.length !== 11}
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

        {formFields.map(field => (
          <Controller
            key={field.name}
            control={control}
            name={field.name as keyof ICashWsBankFormData}
            render={({ field: { onChange, value } }) => (
              <CustomInputField
                label={field.label}
                requiredStar={field.required}
                value={value}
                readOnly={field.readOnly}
                onChangeText={onChange}
                multiline={false}
                error={errors[field.name as keyof ICashWsBankFormData]?.message}
                isFloatingLabel={false}
                keyboardType={field.keyboardType}
              />
            )}
          />
        ))}

        <View style={{ marginTop: 18 }}>
          {!image ? (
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
                    style={styles.premiumUploadGradient}>
                    <View style={{
                      paddingVertical: 5, paddingHorizontal: 10, flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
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
                <Text style={styles.imagesectionTitle}>
                  Image should be in JPEG or PNG format & size should not be
                  larger then 3MB
                </Text>
                {errors.image?.message && (
                  <Text style={styles.errorText}>{errors.image.message}</Text>
                )}
              </View>
            </View>
          ) : (
            <View style={styles.imageCard}>
              <View style={styles.imageHeader}>
                <Text style={{ ...styles.sectionTitle, marginTop: 0 }}>
                  Selected Cheque book / Passbook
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
                  onPress={handleRemoveImage}
                  activeOpacity={0.7}
                  accessibilityLabel="Remove image"
                  accessibilityRole="button">
                  <FontAwesome name="times" size={16} color={Colors.RedColor} />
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
      </KeyboardAwareScrollView>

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
        onRawImageSelected={(fileObj: any) => {
          setBinaryFile(fileObj);
        }}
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
  imagesectionTitle: {
    fontSize: 10,
    fontWeight: '400',
    color: Colors.color_gray,
    marginBottom: 4,
    marginTop: 10,
    fontFamily: Fonts.RobotoMedium,
    textAlign: 'center',
  },
  errorText: {
    textAlign: 'center',
    fontSize: 9,
    color: Colors.color_red,
    fontFamily: Fonts.PoppinsMedium,
    marginTop: 3,
    marginLeft: 5,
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
    minHeight: 28,
    borderRadius: 18,
  },
  premiumUploadText: {
    marginLeft: 5,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.full_white,
    fontFamily: 'Roboto-Medium',
    letterSpacing: 0.2,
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

export default SubDealerKycBankInformation;
