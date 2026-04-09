import { Alert, AppState, Image, Linking, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import SectionHeader from '../../../../components/Header/SectionHeader';
import CustomToggle from '../../../../components/CustomToggler';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomBottomSheet from '../../../../components/CustomBottomSheet';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Controller, useForm } from 'react-hook-form';
import CustomInputField from '../../../../components/AllInputs/CustomInputField';
import CustomImageFilePicker from '../../../../components/CustomImageFilePicker';
import CustomImageViewer from '../../../../components/CustomImageViewer';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../../../store';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RootState } from '../../../../store/rootReducer';
import { setCashWsSubDealerKyc } from '../../../../store/reducers/cashWsSubDealerKycSlice';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../../store/reducers/alertSlice';
import LinearGradient from 'react-native-linear-gradient';
import CustomOtpInput from '../../../../components/AllInputs/CustomOtpInput';
import { CommonToastModel } from '../../../../utils/ToastMessageModel';
import {
  ICashWsIDFormData,
  InitialCashWsIDFormData,
} from '../../../../store/types/cashWsSubDealer.interface';
import { yupResolver } from '@hookform/resolvers/yup';
import { IdProofInformationSchema } from '../../../../../domain/schemas/SubDealerKyc/IdProofInformation.schema';
import { GetPanCardValidateUseCase } from '../../../../../domain/useCases/SubDealerKyc/PanCardValidate.UseCase';
import { SubDealerKycRepository } from '../../../../../infrastructure/repositories/SubDealerKyc/subDealerKycRepository';
import LottieView from 'lottie-react-native';
import { authStyles } from '../../../Auth/auth.css';
import { GetOtpValidateUseCase } from '../../../../../domain/useCases/SubDealerKyc/OtpValidation.UseCase';
import { GetAadharCardValidateUseCase } from '../../../../../domain/useCases/SubDealerKyc/AadharCardValidate.UseCase';
import CustomSubmitModal from '../../../../components/CustomSubmitModal';
import IDProofCard from '../Component/IDProofCard';
import { CashWsSubDealerKycRepository } from '../../../../../infrastructure/repositories/CashWs/cashWsSubDealerKycRepository';
import { GetCashWsAadharCardValidateUseCase } from '../../../../../domain/useCases/CashWsSubDealerKyc/CashWsAadharValidate.UseCase';
import { GetCashWsOtpValidateUseCase } from '../../../../../domain/useCases/CashWsSubDealerKyc/CashWsOtpValidation.UseCase';
import {
  I_CashWs_FormDataItem,
  I_CashWs_KycSubmitPayload,
} from '../../../../../domain/repositories/ICashWsSubDealerRepository';
import { AuthRepository } from '../../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';

import RNBlobUtil from 'react-native-blob-util';
import { CashWsSubDealerKycSubmitUseCase } from '../../../../../domain/useCases/CashWsSubDealerKyc/CashWsKycSubmit.UseCase';
import { COMMON_APP_ROUTE_NAME } from '../../../../routes/CommonAppRoutes';
import { GetCashWsKycFormRejectUseCase } from '../../../../../domain/useCases/CashWsSubDealerKyc/CashWsRejectKycForm.UseCase';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useUserDetails } from '../../../../hooks/userDetailsHooks';
import { buildDigilockerUrl } from '../../../../utils/digiLocker/digilockerUrl';
import LocalStorageHelper from '../../../../../infrastructure/adopter/localStorage/LocalStorageHelper';
import { GetAadharCardDetailsUseCase } from '../../../../../domain/useCases/SubDealerKyc/AadharDetails.UseCase';
import { digilockerAadharDetailsProps } from '../../../../../domain/entities/SubDealerKyc/digilockerAadharDetails';
import { IDInformationStyle } from '../Component/IDInformation.style';

const SubDealerKycIdInformation: React.FC<any> = ({
  navigation,
  kycStatus,
  dealerCode,
}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [image, setImage] = useState<string | null>(null);
  const [file, setFile] = useState<any>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showImageViewer, setShowImageViewer] = useState(false);
  const [isImagePickerVisible, setIsImagePickerVisible] = useState(false);
  const [activeChip, setActiveChip] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [currentId, setCurrentId] = useState<string>('');
  const [submittedChips, setSubmittedChips] = useState<string[]>([]);
  const [documentImages, setDocumentImages] = useState<{ [key: string]: string }>(
    {},
  );
  const { userDetails, fetchUserDetails } = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const pendingDigiLockerCheckRef = useRef(false);

  const [aadharCardLoading, setAadharCardLoading] = useState(false);


  const [aadharVerificationDetails, setAadharVerificationDetails] =
    useState<digilockerAadharDetailsProps | null>(null);

  const [aadharFetched, setAadharFetched] = useState(false);


  const [formValues, setFormValues] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [aadharAvailable, setAadharAvailable] = useState(false);
  const [panAvailable, setPanAvailable] = useState(false);
  const [validating, setValidating] = useState(false);
  const [validatedCards, setValidatedCards] = useState<string[]>([]);
  const [otp, setOtp] = useState('');
  const [aadharObjStr, setAadharObjStr] = useState<string | null>(null);
  const [aadharProfileData, setAadharProfileData] = useState<{
    profile_image?: string;
    full_name?: string;
    dob?: string;
  }>({});
  const [showValidateBtn, setShowValidateBtn] = useState<{
    [key: string]: boolean;
  }>({});
  const [showOtp, setShowOtp] = useState<{ [key: string]: boolean }>({});
  const [showVerifyWithoutOtpBtn, setShowVerifyWithoutOtpBtn] = useState<{
    [key: string]: boolean;
  }>({});
  const [panshow, setPanshow] = useState<{ [key: string]: boolean }>({});
  const [canValidatePan, setCanValidatePan] = useState<{ [key: string]: string }>(
    {},
  );
  const [panFullName, setPanFullName] = useState<{ [key: string]: string }>({});
  const [counter, setCounter] = useState<{ [key: string]: number }>({});
  const [timer, setTimer] = useState<{ [key: string]: NodeJS.Timeout | null }>(
    {},
  );
  const [documentFiles, setDocumentFiles] = useState<{ [key: string]: any }>({});
  const [showUploadRequired, setShowUploadRequired] = useState<{
    [key: string]: boolean;
  }>({});
  const [documentBinaryFiles, setDocumentBinaryFiles] = useState<{
    [key: string]: any;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const subDealerKycRepository = new SubDealerKycRepository();
  const cashWsSubDealerKycRepository = new CashWsSubDealerKycRepository();
  const panValidateUseCase = new GetPanCardValidateUseCase(
    subDealerKycRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const DIGILOCKER_PENDING_KEY = 'digilocker_pending_aadhar';


  const allCashWsSubDealerKycDetails = useSelector(
    (state: RootState) => state.cashWssubDealerKycDetails,
  );


  const aadharDetailsUseCase = new GetAadharCardDetailsUseCase(subDealerKycRepository);


  const aadharValidateUseCase = new GetCashWsAadharCardValidateUseCase(
    cashWsSubDealerKycRepository,
  );
  const otpValidateUseCase = new GetCashWsOtpValidateUseCase(
    cashWsSubDealerKycRepository,
  );

  const cashWsSubDealerKycSubmitUseCase = new CashWsSubDealerKycSubmitUseCase(
    cashWsSubDealerKycRepository,
  );

  const subDealerKycRejectUseCase = new GetCashWsKycFormRejectUseCase(
    cashWsSubDealerKycRepository,
  );
  const schema = useMemo(
    () =>
      IdProofInformationSchema[currentId] || IdProofInformationSchema['aadhar'],
    [currentId],
  );

  const {
    control,
    formState: { errors },
    setValue,
    getValues,
    reset,
    clearErrors,
    trigger,
  } = useForm<ICashWsIDFormData>({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: InitialCashWsIDFormData,
  });

  useEffect(() => {
    if (currentId) {
      clearErrors();
      const fieldName = getFormFieldName(currentId);
      const currentValue = formValues[currentId] || '';
      reset({
        aadharCard: '',
        voterCard: '',
        panCard: '',
        passport: '',
        drivingLicense: '',
        [fieldName]: currentValue,
      });
    }
  }, [currentId, clearErrors, reset, formValues, trigger]);

  useEffect(() => {
    const idProofInfoData =
      allCashWsSubDealerKycDetails?.idProofInfo as unknown as {
        docId: string;
        docNumber: string;
        image?: string;
        file?: any;
      }[];
    if (Array.isArray(idProofInfoData)) {
      const values: { [key: string]: string } = {};
      const images: { [key: string]: string } = {};
      const files: { [key: string]: any } = {};
      const selected: string[] = [];
      idProofInfoData.forEach(item => {
        const { docId, docNumber, image, file } = item;
        values[docId] = docNumber;
        if (image) images[docId] = image;
        if (file) files[docId] = file;
        selected.push(docId);
      });
      setFormValues(values);
      setDocumentImages(images);
      setDocumentFiles(files);
      setSelectedItems(selected);
      setSubmittedChips(selected);
    }
  }, [allCashWsSubDealerKycDetails?.idProofInfo]);

  const getRenderButtonProps = (card: any) => {
    const isSubmitted = submittedChips.includes(card.docId);
    const hasDetails =
      formValues[card.docId] ||
      documentImages[card.docId] ||
      documentFiles[card.docId];
    const isAvailable = true;

    if (isSubmitted && hasDetails) {
      return {
        text: '',
        icon: (
          <FontAwesome
            name="edit"
            size={22}
            color={Colors.primary_shades_bg_5}
            style={{ opacity: 0.8, marginTop: 4 }}
          />
        ),
      };
    }
    if (!isAvailable) {
      return {
        text: '',
        icon: (
          <View style={IDInformationStyle.disabledButton}>
            {/* <MaterialDesignIcons
              name="lock-outline"
              size={32}
              color={Colors.color_dark_gray}
            /> */}
          </View>
        ),
      };
    }

    const buttonConfigs: Record<string, { text: string; icon: any }> = {
      aadhar: {
        text: 'VALIDATE',
        icon: require('../../../../assets/images/id-card.png'),
      },
      pan: {
        text: 'VALIDATE',
        icon: require('../../../../assets/images/pancard.png'),
      },
      voter_card: {
        text: 'ADD',
        icon: require('../../../../assets/images/voter.png'),
      },
      passport: {
        text: 'ADD',
        icon: require('../../../../assets/images/security.png'),
      },
      driving_license: {
        text: 'ADD',
        icon: require('../../../../assets/images/driving-license.png'),
      },
    };

    const config = buttonConfigs[card.docId] || buttonConfigs.driving_license;
    return {
      text: config.text,
      icon: (
        <Image
          source={config.icon}
          style={{
            width: 60,
            height: 60,
            justifyContent: 'center',
            opacity: 0.15,
          }}
        />
      ),
    };
  };

  const getFormFieldName = (docId: string): keyof ICashWsIDFormData => {
    const fieldMap: Record<string, keyof ICashWsIDFormData> = {
      aadhar: 'aadharCard',
      pan: 'panCard',
      voter_card: 'voterCard',
      passport: 'passport',
      driving_license: 'drivingLicense',
    };
    return fieldMap[docId] || 'aadharCard';
  };

  const getDocumentLabel = (chipValue: string | null): string => {
    if (!chipValue) return 'Document';

    const labelMap: Record<string, string> = {
      aadhar: 'Aadhar',
      pan: 'PAN',
      voter_card: 'Voter ID',
      passport: 'Passport',
      driving_license: 'Driving License',
    };
    return labelMap[chipValue] || 'Document';
  };

  const toggleSelection = (docId: string) => {
    const selectedDoc = allCashWsSubDealerKycDetails?.idProofInfo?.find(
      (item: any) => item.docId === docId,
    );
    if (!selectedDoc) return;

    const fieldName = getFormFieldName(docId);
    setCurrentId(docId);
    setActiveChip(docId);

    const savedValue = formValues[docId] ?? selectedDoc.docNumber ?? '';
    const savedImage = documentImages[docId] ?? selectedDoc.image ?? '';
    const savedFile = documentFiles[docId] ?? null;

    setValue(fieldName, savedValue, { shouldValidate: false });
    setImage(savedImage);
    setFile(savedFile);
    clearErrors(fieldName);
    setTimeout(() => {
      trigger(fieldName);
    }, 100);


    if (docId === 'aadhar') {
      // ✅ If Aadhaar already fetched, open bottomsheet directly
      const aadharVal =
        formValues?.aadhar ||
        getValues('aadharCard') ||
        selectedDoc?.docNumber ||
        '';

      const hasAadharFromApi = aadharFetched && String(aadharVal).trim().length > 0;

      if (hasAadharFromApi) {
        setCurrentId('aadhar');
        setActiveChip('aadhar');
        setValue('aadharCard', String(aadharVal), { shouldValidate: true });
        setIsVisible(true);
        return;
      }

      // ✅ else old flow: show alert and open DigiLocker
      showAadhaarVerificationAlerts();
      return;
    }
    else if (docId === 'pan') {
      setCanValidatePan(prev => ({ ...prev, [docId]: 'Yes' }));
    }

    setIsVisible(true);
  };

  const handleDocument = (docId: string) => {
    const fieldName = getFormFieldName(docId);
    const currentValue = getValues(fieldName);

    const updatedFormValues = { ...formValues, [docId]: currentValue };
    const updatedImages = {
      ...documentImages,
      ...(image ? { [docId]: image } : {}),
    };

    const updatedFiles = { ...documentFiles, ...(file ? { [docId]: file } : {}) };
    const updatedBinaryFiles = {
      ...documentBinaryFiles,
      ...(documentBinaryFiles[docId]
        ? { [docId]: documentBinaryFiles[docId] }
        : {}),
    };

    const updatedSubmitted = submittedChips.includes(docId)
      ? submittedChips
      : [...submittedChips, docId];
    const updatedSelected = selectedItems.includes(docId)
      ? selectedItems
      : [...selectedItems, docId];
    const updatedIdProofInfo =
      allCashWsSubDealerKycDetails?.idProofInfo?.map((existingItem: any) => {
        const isSelected = updatedSelected.includes(existingItem.docId);
        if (isSelected) {
          return {
            ...existingItem,
            docNumber: updatedFormValues[existingItem.docId] || '',
            image: updatedImages[existingItem.docId] || '',
            file: updatedFiles[existingItem.docId] || null,
            binaryFile: updatedBinaryFiles[existingItem.docId] || null,
          };
        } else {
          return existingItem;
        }
      }) || [];

    setFormValues(updatedFormValues);
    setDocumentImages(updatedImages);
    setDocumentFiles(updatedFiles);
    setDocumentBinaryFiles(updatedBinaryFiles);
    setSubmittedChips(updatedSubmitted);
    setSelectedItems(updatedSelected);
    dispatch(
      setCashWsSubDealerKyc({
        ...allCashWsSubDealerKycDetails,
        idProofInfo: updatedIdProofInfo,
      }),
    );
    setIsVisible(false);
    setImage(null);
    setFile(null);
    CommonToastModel(
      'success',
      `${getDocumentLabel(docId)} details saved successfully`,
      3000,
    );
  };

  const handleImageSelected = useCallback(
    (img: string | null) => {
      setImage(img);
      setFile(null);
      setDocumentFiles(prev => ({
        ...prev,
        [currentId]: {
          uri: img,
          name: `document_${currentId}.jpg`,
          type: 'image/jpeg',
        },
      }));
      setShowUploadRequired(prev => ({ ...prev, [currentId]: false }));
    },
    [currentId],
  );

  const handleImageRemove = () => {
    setImage(null);
    setFile(null);
    setDocumentImages(prev => ({
      ...prev,
      [currentId]: '',
    }));
    setDocumentFiles(prev => ({
      ...prev,
      [currentId]: null,
    }));
    setShowUploadRequired(prev => ({
      ...prev,
      [currentId]: false,
    }));
    const updatedIdProofInfo =
      allCashWsSubDealerKycDetails?.idProofInfo?.map((item: any) => {
        if (item.docId === currentId) {
          return {
            ...item,
            image: '',
            file: null,
          };
        }
        return item;
      }) || [];

    dispatch(
      setCashWsSubDealerKyc({
        ...allCashWsSubDealerKycDetails,
        idProofInfo: updatedIdProofInfo,
      }),
    );
  };

  const preViewData = (url: string) => {
    setPreviewUrl(url);
    setShowImageViewer(true);
  };

  const onBackPress = () => {
    dispatch(
      setCashWsSubDealerKyc({
        ...allCashWsSubDealerKycDetails,
        selectedTab: 'bankInformation',
      }),
    );
  };

  const handleReject = () => {
    if (!validateFormData()) {
      return;
    }
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'KYC Rejection',
        subHeaderText: 'Are you sure  to Reject the KYC details?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => onReject(),
        onSkip: () => dispatch(hideAlert()),
      }) as any,
    );
  };

  const onReject = async () => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const KycRejectData = await subDealerKycRejectUseCase.execute({
        UserId: userDetails.userId,
        status: 'REJECTED',
      });

      console.log('this is reject data', KycRejectData);
      const rejectsg = KycRejectData.Msg || '';
      if (KycRejectData.ValidUserYN == 'Y' && KycRejectData.NoOfRecord > 0) {
        CommonToastModel('success', rejectsg, 3000);
      }
    } catch (error) {
      CommonToastModel(
        'error',
        'Something went wrong. Please try again.',
        3000,
      );
      console.log('error', error);
    } finally {
      setValidating(false);
    }
  };

  const handleSubmitPress = () => {
    if (!validateFormData()) {
      return;
    }
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'KYC Submission',
        subHeaderText: 'Are you sure you want to submit the KYC details?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => onFinalSubmit(),
        onSkip: () => dispatch(hideAlert()),
      }) as any,
    );
  };

  const validateFormData = () => {
    const basicInfo = allCashWsSubDealerKycDetails?.basicInfo;
    const bankInfo = allCashWsSubDealerKycDetails?.bankInfo;
    const idProofInfo = allCashWsSubDealerKycDetails?.idProofInfo;

    // Basic Information Validation
    if (!basicInfo?.shopAddress1 || basicInfo.shopAddress1.trim() === '') {
      CommonToastModel('error', 'Shop Address is Mandatory.', 3000);
      return false;
    }
    if (!basicInfo?.city || basicInfo.city.trim() === '') {
      CommonToastModel('error', 'City is Mandatory.', 3000);
      return false;
    }
    if (!basicInfo?.state || basicInfo.state.trim() === '') {
      CommonToastModel('error', 'State selection is Mandatory.', 3000);
      return false;
    }
    if (!basicInfo?.pin || basicInfo.pin.trim() === '') {
      CommonToastModel('error', 'Pincode is Mandatory.', 3000);
      return false;
    } else {
      const pinRegex = /^[1-9][0-9]{5}$/;
      if (!pinRegex.test(basicInfo.pin)) {
        CommonToastModel('error', 'Invalid Pincode.', 3000);
        return false;
      }
    }
    if (!basicInfo?.ownerName || basicInfo.ownerName.trim() === '') {
      CommonToastModel('error', 'Owner Name is Mandatory.', 3000);
      return false;
    }
    if (!basicInfo?.mobileNo || basicInfo.mobileNo.trim() === '') {
      CommonToastModel('error', 'Mobile No. is Mandatory.', 3000);
      return false;
    } else {
      const mobileRegex = /^[6789]\d{9}$/;
      if (!mobileRegex.test(basicInfo.mobileNo)) {
        CommonToastModel('error', 'Invalid Mobile No.', 3000);
        return false;
      }
    }
    if (
      basicInfo?.alternateMobileNo &&
      basicInfo.alternateMobileNo.trim() !== ''
    ) {
      const mobileRegex = /^[6789]\d{9}$/;
      if (!mobileRegex.test(basicInfo.alternateMobileNo)) {
        CommonToastModel('error', 'Invalid Alternate Mobile No.', 3000);
        return false;
      }
    }
    if (
      basicInfo?.whatsappMobileNo &&
      basicInfo.whatsappMobileNo.trim() !== ''
    ) {
      const mobileRegex = /^[6789]\d{9}$/;
      if (!mobileRegex.test(basicInfo.whatsappMobileNo)) {
        CommonToastModel('error', 'Invalid WhatsApp Mobile No.', 3000);
        return false;
      }
    }

    // Bank Information Validation
    if (!bankInfo?.image || bankInfo.image === '') {
      CommonToastModel(
        'error',
        'Cancelled Cheque / Passbook front page Image is Mandatory.',
        3000,
      );
      return false;
    }
    if (!bankInfo?.ifscCode || bankInfo.ifscCode.trim() === '') {
      CommonToastModel('error', 'IFSC code is Mandatory.', 3000);
      return false;
    }
    if (!bankInfo?.bankName || bankInfo.bankName.trim() === '') {
      CommonToastModel('error', 'Bank Name is Mandatory.', 3000);
      return false;
    }
    if (!bankInfo?.branchName || bankInfo.branchName.trim() === '') {
      CommonToastModel('error', 'Branch Name is Mandatory.', 3000);
      return false;
    }
    if (!bankInfo?.accountNo || bankInfo.accountNo.trim() === '') {
      CommonToastModel('error', 'Acc/No. is Mandatory.', 3000);
      return false;
    }
    if (
      !bankInfo?.confirmAccountNo ||
      bankInfo.confirmAccountNo.trim() === ''
    ) {
      CommonToastModel('error', 'Confirm Acc/No. is Mandatory.', 3000);
      return false;
    }
    if (bankInfo.accountNo !== bankInfo.confirmAccountNo) {
      CommonToastModel('error', 'Mismatch in Acc/Nos.', 3000);
      return false;
    }

    // ID Proof Validation
    if (
      !idProofInfo ||
      !Array.isArray(idProofInfo) ||
      idProofInfo.length === 0
    ) {
      CommonToastModel('error', 'Atleast one ID Proof is Mandatory.', 3000);
      return false;
    }

    // Check if at least one document has been uploaded
    const hasUploadedDoc = idProofInfo.some(
      (doc: any) => doc.image && doc.image !== '',
    );
    if (!hasUploadedDoc) {
      CommonToastModel('error', 'Atleast one ID Proof is Mandatory.', 3000);
      return false;
    }

    return true;
  };

  const createFormData = (
    payload: I_CashWs_KycSubmitPayload,
  ): I_CashWs_FormDataItem[] => {
    const formData: I_CashWs_FormDataItem[] = [];

    Object.entries(payload).forEach(([key, value]) => {
      if (key === 'ac_img_file' || key.startsWith('doc_details[')) return;
      formData.push({ name: key, data: String(value) });
    });

    if (payload.ac_img_file) {
      const acImgFile = payload.ac_img_file;
      if (acImgFile && typeof acImgFile === 'object' && acImgFile.data) {
        formData.push({
          name: 'ac_img_file',
          filename: acImgFile.filename || acImgFile.name || 'ac_img.jpg',
          type: acImgFile.type || 'image/jpeg',
          data: RNBlobUtil.wrap(acImgFile.data),
        });
      }
    }

    const docDetailsMap = new Map();
    Object.entries(payload).forEach(([key, value]) => {
      if (key.startsWith('doc_details[')) {
        const match = key.match(/^doc_details\[(\d+)\]\[(.+)\]$/);
        if (match) {
          const index = match[1];
          const field = match[2];
          if (!docDetailsMap.has(index)) {
            docDetailsMap.set(index, {});
          }
          docDetailsMap.get(index)[field] = value;
        }
      }
    });
    docDetailsMap.forEach((doc, index) => {
      if (doc.doc_id) {
        formData.push({
          name: `doc_details[${index}][doc_id]`,
          data: String(doc.doc_id),
        });
      }
      if (doc.doc_unique_no) {
        formData.push({
          name: `doc_details[${index}][doc_unique_no]`,
          data: String(doc.doc_unique_no),
        });
      }
      if (doc.otp_yn) {
        formData.push({
          name: `doc_details[${index}][otp_yn]`,
          data: String(doc.otp_yn),
        });
      }
      if (doc.doc_file && doc.doc_file !== null) {
        if (typeof doc.doc_file === 'object' && doc.doc_file.data) {
          formData.push({
            name: `doc_details[${index}][doc_file]`,
            filename:
              doc.doc_file.filename || doc.doc_file.name || `doc_${index}.jpg`,
            type: doc.doc_file.type || 'image/jpeg',
            data: RNBlobUtil.wrap(doc.doc_file.data),
          });
        }
      }
    });
    return formData;
  };

  const panValidation = async () => {
    try {
      setValidating(true);
      const currentValue = getValues(getFormFieldName(currentId));
      const payload = { panNo: currentValue.trim().toUpperCase() };
      const response = await panValidateUseCase.execute(payload);
      if (response && response.status_code === 200) {
        setValidatedCards(prev => [...prev, currentId]);
        setPanshow(prev => ({ ...prev, [currentId]: true }));
        setCanValidatePan(prev => ({ ...prev, [currentId]: 'No' }));
        setPanFullName(prev => ({
          ...prev,
          [currentId]: response.panDetails?.full_name || '',
        }));

        CommonToastModel(
          'success',
          response.message_code || 'PAN validated successfully',
          3000,
        );
      } else if (response && response.status_code === 422) {
        setPanshow(prev => ({ ...prev, [currentId]: false }));
        setPanFullName(prev => ({ ...prev, [currentId]: '' }));
        setValidatedCards(prev => prev.filter(id => id !== currentId));

        CommonToastModel(
          'error',
          response.message || 'PAN validation failed',
          3000,
        );
      }
    } catch (error) {
      CommonToastModel(
        'error',
        'Something went wrong. Please try again.',
        3000,
      );
      console.log('error', error);
    } finally {
      setValidating(false);
    }
  };

  const validateAadharNumber = async () => {
    try {
      setValidating(true);

      const currentValue = getValues(getFormFieldName(currentId));
      const payload = { aadhaar_no: currentValue };

      const response = await aadharValidateUseCase.execute(payload);

      if (response.NoOfRecord == 1) {
        setValidatedCards(prev => [...prev, currentId]);
        setAadharObjStr(response.ObjStr);
        if (response.ObjStr === 'N') {
          // OTP not required - show verify without OTP button
          setShowOtp(prev => ({ ...prev, [currentId]: false }));
          setShowVerifyWithoutOtpBtn(prev => ({ ...prev, [currentId]: true }));
          setShowValidateBtn(prev => ({ ...prev, [currentId]: false }));
        } else {
          // OTP required - show OTP section
          setShowOtp(prev => ({ ...prev, [currentId]: true }));
          setShowValidateBtn(prev => ({ ...prev, [currentId]: false }));
          setShowVerifyWithoutOtpBtn(prev => ({ ...prev, [currentId]: false }));
          startCounter(currentId);
        }
      }
    } catch (error) {
      CommonToastModel(
        'error',
        'Something went wrong. Please try again.',
        3000,
      );
      console.log('error', error);
    } finally {
      setValidating(false);
    }
  };

  const handleOtpSubmit = async () => {
    try {
      setIsLoading(true);
      if (!otp) {
        CommonToastModel('error', 'Please enter valid OTP', 3000);
        return;
      }
      const payload: any = { client_id: aadharObjStr, otp: otp };
      const response = await otpValidateUseCase.execute(payload);
      if (response && response.NoOfRecord > 0) {
        setCounter(prev => ({ ...prev, [currentId]: 0 }));
        setShowOtp(prev => ({ ...prev, [currentId]: false }));

        setAadharProfileData({
          profile_image: response.aadharData?.profile_image || '',
          full_name: response.aadharData?.full_name || '',
          dob: response.aadharData?.dob || '',
        });

        CommonToastModel('success', 'OTP validated successfully', 3000);
      } else {
        setShowValidateBtn(prev => ({ ...prev, [currentId]: true }));
        setShowVerifyWithoutOtpBtn(prev => ({ ...prev, [currentId]: true }));

        CommonToastModel('error', 'OTP validation failed', 3000);
      }
    } catch (error) {
      CommonToastModel(
        'error',
        'Something went wrong. Please try again.',
        3000,
      );
      console.log('error', error);
    } finally {
      setIsLoading(false);
    }
  };

  const startCounter = (docId: string) => {
    setCounter(prev => ({ ...prev, [docId]: 90 }));

    const newTimer = setInterval(() => {
      setCounter(prev => {
        const newCount = (prev[docId] || 0) - 1;
        if (newCount <= 0) {
          setShowVerifyWithoutOtpBtn(prev => ({ ...prev, [docId]: true }));
          if (timer[docId]) {
            clearInterval(timer[docId]!);
          }
          return { ...prev, [docId]: 0 };
        }
        return { ...prev, [docId]: newCount };
      });
    }, 1000);

    setTimer(prev => ({ ...prev, [docId]: newTimer }));
  };

  const onModalSubmit = () => {
    setShowUploadRequired(prev => ({ ...prev, [currentId]: false }));
    const currentValue = getValues(getFormFieldName(currentId));
    if (!currentValue || currentValue.trim() === '') {
      CommonToastModel('error', 'Please Enter Doc Number!', 3000);
      return;
    }
    if (!image && !file) {
      setShowUploadRequired(prev => ({ ...prev, [currentId]: true }));
      return;
    }
    if (currentId === 'pan') {
      if (!validatedCards.includes(currentId)) {
        CommonToastModel('error', 'Please validate PAN before saving.', 3000);
        return;
      }
      if (!panshow[currentId]) {
        CommonToastModel(
          'error',
          'PAN validation failed. Please try again.',
          3000,
        );
        return;
      }
      const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
      if (!panRegex.test(currentValue.trim().toUpperCase())) {
        CommonToastModel(
          'error',
          'Please enter a valid PAN number format.',
          3000,
        );
        return;
      }
    }
    // if (currentId === 'aadhar') {
    //   if (!validatedCards.includes(currentId)) {
    //     CommonToastModel(
    //       'error',
    //       'Please validate Aadhar before saving.',
    //       3000,
    //     );
    //     return;
    //   }

    //   const aadharRegex = /^[0-9]{12}$/;
    //   if (!aadharRegex.test(currentValue.trim())) {
    //     CommonToastModel('error', 'Please enter a valid Aadhar number.', 3000);
    //     return;
    //   }
    // }
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Submit KYC Document',
        subHeaderText: 'Are you sure to Submit this document?',
        confirmActionButtonText: 'YES',
        skipButtonText: 'NO',
        allowSkip: true,
        iconName: 'question',
        onConfirm: () => {
          dispatch(hideAlert());
          handleDocument(currentId);
        },
        onSkip: () => dispatch(hideAlert()),
      }) as any,
    );
  };



  const onFinalSubmit = async () => {
    try {
      setIsSubmitting(true);
      const userDetails = getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsSubmitting(false);
        return;
      }

      const docDetails = (allCashWsSubDealerKycDetails?.idProofInfo || []).map(
        (doc: any) => ({
          doc_id: doc.docId || '',
          doc_unique_no: doc.docNumber || '',
          doc_file: doc.binaryFile || null,
          otp_yn: doc.otpYN || '',
        }),
      );

      const payload: I_CashWs_KycSubmitPayload = {
        acc_code: dealerCode,
        shop_name: allCashWsSubDealerKycDetails?.basicInfo?.shopName || '',
        shop_address:
          allCashWsSubDealerKycDetails?.basicInfo?.shopAddress1 || '',
        owner_name: allCashWsSubDealerKycDetails?.basicInfo?.ownerName || '',
        owner_mobile: allCashWsSubDealerKycDetails?.basicInfo?.mobileNo || '',
        alternate_mobile:
          allCashWsSubDealerKycDetails?.basicInfo?.alternateMobileNo || '',
        email_id: allCashWsSubDealerKycDetails?.basicInfo?.emailId || '',
        whatsapp_mobile:
          allCashWsSubDealerKycDetails?.basicInfo?.whatsappMobileNo || '',
        bank_name: allCashWsSubDealerKycDetails?.bankInfo?.bankName || '',
        branch_name: allCashWsSubDealerKycDetails?.bankInfo?.branchName || '',
        ifsc_code: allCashWsSubDealerKycDetails?.bankInfo?.ifscCode || '',
        ac_type: allCashWsSubDealerKycDetails?.bankInfo?.accountType || '',
        ac_no: allCashWsSubDealerKycDetails?.bankInfo?.accountNo || '',
        ac_img_file: allCashWsSubDealerKycDetails?.bankInfo?.binaryFile || null,

        shop_address2:
          allCashWsSubDealerKycDetails?.basicInfo?.shopAddress2 || '',
        shop_city: allCashWsSubDealerKycDetails?.basicInfo?.city || '',
        shop_pin: allCashWsSubDealerKycDetails?.basicInfo?.pin || '',
        shop_state_code: allCashWsSubDealerKycDetails?.basicInfo?.state || '',
        aadhaar_yn: aadharAvailable ? 'Y' : 'N',
        pan_yn: panAvailable ? 'Y' : 'N',
        kyc_status:
          allCashWsSubDealerKycDetails?.basicInfo?.KycStatus || 'submitted',
        dealer_type: userDetails.userGroupCode || '',
        aadhar_unique_id: aadharVerificationDetails?.aadhar_unique_id || '',
        aadhar_no: aadharVerificationDetails?.aadhar_no || '',
      };
      docDetails.forEach((doc: any, index: any) => {
        (Object.keys(doc) as (keyof typeof doc)[]).forEach((key: any) => {
          payload[`doc_details[${index}][${key}]`] = doc[key];
        });
      });
      const formData = createFormData(payload);
      console.log('formData: cash ws sub dealer kyc', formData);

      const response = await cashWsSubDealerKycSubmitUseCase.execute(formData);
      console.log('this is submit response', response);
      if (response && response.ValidUserYN === 'Y') {
        if (response.NoOfRecord !== 0) {
          CommonToastModel(
            'success',
            response.Msg || 'KYC submitted successfully',
            3000,
          );
          navigation.navigate('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.CashWsSubDealerKYC,
          });
        } else {
          CommonToastModel(
            'error',
            response.Msg || 'KYC submission failed',
            3000,
          );
        }
      } else {
        CommonToastModel('error', response.Msg || 'Invalid User', 3000);
      }
    } catch (error) {
      CommonToastModel(
        'error',
        'Something went wrong. Please try again.',
        3000,
      );
      console.log('error', error);
    } finally {
      dispatch(hideAlert());
      setIsSubmitting(false);
    }
  };

  const documentLabel = getDocumentLabel(activeChip);

  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);






  const openDigilocker = async () => {
    let digilockerUrl = '';
    let raw: any = null;

    try {
      const result = await buildDigilockerUrl(userDetailsData);
      digilockerUrl = result?.digilockerUrl;
      raw = result?.raw;

      console.log('opening digilocker 3');
      console.log('DigiLocker RAW payload:', raw);
      console.log('DigiLocker URL:', digilockerUrl);
    } catch (e: any) {
      console.log('buildDigilockerUrl ERROR:', e?.message ?? e, e);
      Alert.alert('Error', 'Failed to generate DigiLocker URL');
      return;
    }

    try {

      LocalStorageHelper.set(DIGILOCKER_PENDING_KEY, true);
      await Linking.openURL(digilockerUrl);
    } catch (err) {
      console.log('Linking error:', err);
      Alert.alert('Error', 'Failed to open DigiLocker');
      LocalStorageHelper.remove(DIGILOCKER_PENDING_KEY);
    }
  };

  const showAadhaarVerificationAlerts = () => {
    Alert.alert(
      'Aadhaar Card Document\nVerification',
      'Please do not close the app. You will be redirected to DigiLocker for secure Aadhaar verification.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'OK',
          onPress: () => {
            Alert.alert(
              'Verify ID Proofs',
              'Aadhaar Card Document\nVerification\n\nPlease do not close the app. We are redirecting you to DigiLocker.',
              [
                { text: 'CANCEL', style: 'cancel' },
                {
                  text: 'PROCEED',
                  onPress: openDigilocker,
                },
              ],
              { cancelable: false },
            );
          },
        },
      ],
      { cancelable: false },
    );
  };




  const getAadharKYCDetails = useCallback(async () => {
    try {
      if (!userDetails?.userGroupCode) {
        CommonToastModel('error', 'User details not ready', 3000);
        return;
      }

      // setIsLoading(true);
      setAadharCardLoading(true);

      const payload: any = {
        DlrType: userDetails.userGroupCode
      };
      const response = await aadharDetailsUseCase.execute(payload);
      console.log('this is response aadhar Deaaasd', response);
      setIsVisible(true);

      const details = response?.aadharDetails?.Table?.[0];

      console.log('this is aadhar details', details)

      console.log('1111a', response?.aadharDetails?.Table?.[0].
        aadhar_unique_id
      )

      console.log('11112', response?.aadharDetails?.Table?.[0].aadhar_no
      )


      if (response && response.NoOfRecord > 0) {

        setAadharVerificationDetails(details);
        setAadharFetched(true);
        setCurrentId('aadhar');
        setActiveChip('aadhar');

        setValue('aadharCard', details.aadhar_no, { shouldValidate: false });
        setFormValues(prev => ({ ...prev, aadhar: details.aadhar_no }));


        // }

        CommonToastModel('success', 'Aadhar details fetched successfully', 3000);
      } else {
        CommonToastModel('error', 'Aadhar details not found', 3000);
      }
    } catch (error) {
      CommonToastModel('error', 'Something went wrong. Please try again.', 3000);
    } finally {
      setIsLoading(false);
    }
  }, [aadharDetailsUseCase, userDetails?.userGroupCode, setValue]);

  const consumeDigilockerPending = useCallback(async () => {
    const pending = LocalStorageHelper.get<boolean>(
      DIGILOCKER_PENDING_KEY,
      'boolean',
    );

    if (!pending) return;

    if (!userDetails?.userGroupCode) {
      console.log('Digilocker pending but userDetails not ready yet...');
      return;
    }
    LocalStorageHelper.remove(DIGILOCKER_PENDING_KEY);
    setAadharCardLoading(true);

    try {
      await getAadharKYCDetails();
    } finally {

      setAadharCardLoading(false);
    }
  }, [userDetails?.userGroupCode, getAadharKYCDetails]);

  useEffect(() => {
    // ✅ ADDED: when userDetails becomes available, try consuming pending again
    if (userDetails?.userGroupCode) {
      consumeDigilockerPending();
    }
  }, [userDetails?.userGroupCode]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', state => {
      if (state === 'active') {
        consumeDigilockerPending();
      }
    });
    return () => sub.remove();
  }, [consumeDigilockerPending]);


  return (
    <View style={{ flex: 1 }}>
      <View style={{ marginTop: -25 }}>
        <SectionHeader
          title={'Select And Verify Your Id Proof '}
          subtitle={'(Atleast 1 Document is Mandatory)'}
        />
      </View>
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}>
        <View style={{ padding: 10 }}>
          <View>
            {allCashWsSubDealerKycDetails?.idProofInfo?.map((card: any) => {
              const isAvailable = true;

              const submitted = submittedChips.includes(card.docId);
              const cardNumber = formValues[card.docId];
              const cardImage = documentImages[card.docId];
              const cardFile = documentFiles[card.docId];
              const hasDetails = cardNumber || cardImage || cardFile;
              const label = card.docDesc;
              const { text: buttonText, icon } = getRenderButtonProps(card);
              let statusIcon = null;
              if (
                kycStatus === 'APPROVED' &&
                card.image != undefined &&
                card.image != null &&
                card.image != ''
              ) {
                statusIcon = (
                  <Icon name="check-circle" size={20} color="green" />
                );
              } else if (
                (kycStatus === 'REJECTED' || kycStatus === '') &&
                card.image != undefined &&
                card.image != null &&
                card.image != ''
              ) {
                statusIcon = <Icon name="times-circle" size={20} color="red" />;
              } else if (
                kycStatus === 'KYC NOT SUBMITTED' &&
                card.image != undefined &&
                card.image != null &&
                card.image != ''
              ) {
                statusIcon = <Icon name="circle" size={12} color="orange" />;
              }
              return (
                <IDProofCard
                  key={card.docId}
                  card={card}
                  isAvailable={isAvailable}
                  submitted={submitted}
                  cardNumber={cardNumber}
                  cardImage={cardImage}
                  cardFile={cardFile}
                  hasDetails={hasDetails}
                  label={label}
                  buttonText={buttonText}
                  icon={icon}
                  statusIcon={statusIcon}
                  onPress={() => toggleSelection(card.docId)}
                  isLoading={card.docId === 'aadhar' && aadharCardLoading}
                />
              );
            })}
          </View>
        </View>
      </ScrollView>
      <View style={IDInformationStyle.buttonRow}>
        <View
          style={{
            width:
              kycStatus != null &&
                kycStatus !== 'REJECTED' &&
                kycStatus !== 'APPROVED'
                ? '33.33%'
                : '100%',
          }}
        >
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
        {kycStatus != null &&
          kycStatus !== 'REJECTED' &&
          kycStatus !== 'APPROVED' && (
            <>
              <View style={{ width: '33.33%' }}>
                <CustomButton
                  title="REJECT"
                  onPress={handleReject}
                  isAPICall={false}
                  disabled={false}
                  radius={0}
                  fontSize={14}
                  paddingVertical={12}
                  paddingHorizontal={24}
                  type="Flat"
                  bgColor={Colors.primary_shades_bg_4}
                  useGradient={true}
                  gradientColors={[Colors.RedColor, Colors.color_dark_red]}
                  iconName="send-o"
                  iconFamily="FontAwesome"
                  iconPosition="right"
                />
              </View>

              <View style={{ width: '33.33%' }}>
                <CustomButton
                  title="SUBMIT"
                  onPress={handleSubmitPress}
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
                  iconName="send-o"
                  iconFamily="FontAwesome"
                  iconPosition="right"
                />
              </View>
            </>
          )}
      </View>



      {/* <View style={IDInformationStyle.buttonRow}>
        <View style={{ width: '100%' }}>
          <CustomButton
            title="SUBMIT"
            onPress={handleSubmitPress}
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
            iconName="send-o"
            iconFamily="FontAwesome"
            iconPosition="right"
          />
        </View>
      </View> */}

      <CustomBottomSheet
        sheetTitle={`Verify ${documentLabel} Details`}
        hideCloseButton={true}
        isVisible={isVisible}
        onClose={() => setIsVisible(false)}>
        <KeyboardAwareScrollView
          enableOnAndroid={true}
          extraScrollHeight={0}
          resetScrollToCoords={{ x: 0, y: 0 }}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1 }}>
          <View>
            <Controller
              control={control}
              name={getFormFieldName(currentId)}
              render={({ field: { onChange, value } }) => (
                <View style={IDInformationStyle.inputContainer}>
                  <View style={IDInformationStyle.inputRow}>
                    <View style={{ flex: 1, marginRight: 8 }}>
                      <CustomInputField
                        label={`${documentLabel}`}
                        requiredStar={true}
                        value={value}
                        onChangeText={(text: any) => {
                          onChange(text);
                          setValidatedCards(prev =>
                            prev.filter(cardId => cardId !== currentId),
                          );

                          if (text && text.trim()) {
                            setTimeout(() => {
                              trigger(getFormFieldName(currentId));
                            }, 100);
                          }
                        }}
                        multiline={false}
                        error={errors[getFormFieldName(currentId)]?.message}
                        isFloatingLabel={false}
                      />
                    </View>

                    {(currentId === 'aadhar' || currentId === 'pan') && (
                      <View style={{ marginBottom: 8 }}>
                        {validating ? (
                          <LottieView
                            source={require('../../../../assets/lotty/contentLoader.json')}
                            autoPlay
                            loop
                            style={{ width: 40, height: 40 }}
                          />
                        ) : validatedCards.includes(currentId) ? (
                          <LottieView
                            source={require('../../../../assets/lotty/greenTick.json')}
                            autoPlay
                            loop
                            style={{ width: 40, height: 40 }}
                          />
                        ) : null}
                      </View>
                    )}
                  </View>
                </View>
              )}
            />

            <View>
              {!image && !file ? (
                <View style={IDInformationStyle.uploadSection}>
                  <TouchableOpacity
                    onPress={() => setIsImagePickerVisible(true)}
                    style={IDInformationStyle.premiumUploadButton}>
                    <LinearGradient
                      colors={[Colors.color_purple, Colors.primary_shades_bg]}
                      style={IDInformationStyle.premiumUploadGradient}>
                      <View style={{
                        paddingVertical: 5, paddingHorizontal: 10, flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <FontAwesome
                          name="cloud-upload"
                          size={14}
                          color={Colors.full_white}
                        />
                        <Text style={IDInformationStyle.premiumUploadText}>
                          Upload
                        </Text>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>

                  {/* Upload Required Message - Show only when save button is clicked and no image */}
                  {showUploadRequired[currentId] && (
                    <Text style={IDInformationStyle.validationErrorText}>
                      Please upload a document
                    </Text>
                  )}
                  <Text
                    style={[
                      IDInformationStyle.imagesectionTitle,
                      { textAlign: 'center' },
                    ]}>
                    Image Should Be in JPEG Or PNG Format & Size Should Not Be
                    Larger Than 3MB
                  </Text>
                </View>
              ) : (
                <View style={IDInformationStyle.imageCard}>
                  <Text style={IDInformationStyle.imageTitle}>
                    Uploaded Document
                  </Text>
                  <View style={IDInformationStyle.imageContainer}>
                    <Image
                      source={{ uri: image || '' }}
                      style={IDInformationStyle.image}
                      resizeMode="cover"
                    />
                    <TouchableOpacity
                      style={IDInformationStyle.cornerIconTopRight}
                      onPress={handleImageRemove}>
                      <FontAwesome
                        name="times"
                        size={14}
                        color={Colors.RedColor}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={IDInformationStyle.cornerIconBottomLeft}
                      onPress={() => image && preViewData(image)}>
                      <FontAwesome
                        name="eye"
                        size={14}
                        color={Colors.primary_shades_bg}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>

            {/* OTP Section - Only show for Aadhar when OTP is required */}
            {currentId === 'aadhar' && showOtp[currentId] && (
              <View style={IDInformationStyle.otpSection}>
                <Text style={authStyles.otpHeader}>Validate Your OTP</Text>
                <Text style={authStyles.otpSubMainHeader}></Text>

                <CustomOtpInput
                  length={6}
                  onComplete={otp => setOtp(otp)}
                  disabled={false}
                />

                {/* Timer Display */}
                {counter[currentId] > 0 && (
                  <Text
                    style={{
                      ...authStyles.otpSubHeader,
                      marginVertical: 10,
                      marginBottom: 15,
                      textAlign: 'center',
                      color: Colors.color_red,
                      fontWeight: 'bold',
                    }}>
                    Enter OTP within {counter[currentId]} seconds
                  </Text>
                )}
                {/* OTP Verification Button */}
                {counter[currentId] > 0 && (
                  <CustomButton
                    title={'Verify OTP'}
                    onPress={handleOtpSubmit}
                    type={'Flat'}
                    paddingVertical={12}
                    paddingHorizontal={8}
                    fontSize={13}
                    isAPICall={isLoading}
                    disabled={isLoading}
                    bgColor={Colors.primary_shades_bg_5}
                    fontFamily={Fonts.RobotoBold}
                    radius={6}
                    useGradient={true}
                    gradientColors={[
                      Colors.primary_shades_bg_2,
                      Colors.primary_shades_bg_5,
                    ]}
                    iconName="send-o"
                    iconFamily="FontAwesome"
                    iconPosition="left"
                  />
                )}



              </View>
            )}

            {/* Aadhar Profile Display - Show after OTP validation */}
            {currentId === 'aadhar' &&
              aadharProfileData?.full_name &&
              aadharProfileData?.profile_image && (
                <View style={IDInformationStyle.profileContainer}>
                  <View style={IDInformationStyle.profileHeader}>
                    <Text style={IDInformationStyle.profileTitle}>
                      Aadhar Profile
                    </Text>
                    <View style={IDInformationStyle.profileStatus}>
                      <FontAwesome
                        name="check-circle"
                        size={16}
                        color={Colors.full_white}
                      />
                      <Text style={IDInformationStyle.profileStatusText}>
                        Verified
                      </Text>
                    </View>
                  </View>
                  <View style={IDInformationStyle.profileRow}>
                    <View style={IDInformationStyle.profileImageContainer}>
                      <Image
                        source={{ uri: aadharProfileData?.profile_image }}
                        style={IDInformationStyle.profileImage}
                      />
                    </View>
                    <View style={IDInformationStyle.profileInfo}>
                      <View style={IDInformationStyle.profileNameContainer}>
                        <FontAwesome
                          name="user"
                          size={14}
                          color={Colors.primary_shades_bg_5}
                          style={IDInformationStyle.profileIcon}
                        />
                        <Text style={IDInformationStyle.profileName}>
                          {aadharProfileData?.full_name}
                        </Text>
                      </View>
                      <View style={IDInformationStyle.profileDobContainer}>
                        <FontAwesome
                          name="calendar"
                          size={14}
                          color={Colors.GreenColor}
                          style={IDInformationStyle.profileIcon}
                        />
                        <Text style={IDInformationStyle.profileDobLabel}>
                          DOB:
                        </Text>
                        <Text style={IDInformationStyle.profileDobValue}>
                          {aadharProfileData?.dob}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              )}

            {/* Validation Buttons Section */}
            <View style={IDInformationStyle.validationButtonsContainer}>
              {/* Aadhar Validation Buttons */}
              {currentId === 'aadhar' && (
                <>
                  {showValidateBtn[currentId] && (
                    <View style={{ marginBottom: 8 }}>
                      <CustomButton
                        title="Validate Aadhar"
                        onPress={validateAadharNumber}
                        isAPICall={validating}
                        disabled={
                          validating ||
                          !!errors[getFormFieldName(currentId)]?.message ||
                          !getValues(getFormFieldName(currentId))?.trim() ||
                          getValues(getFormFieldName(currentId))?.trim()
                            .length !== 12
                        }
                        radius={6}
                        fontSize={13}
                        paddingVertical={10}
                        paddingHorizontal={20}
                        type="Flat"
                        bgColor={Colors.primary_shades_bg_4}
                      />
                    </View>
                  )}

                </>
              )}

              {/* PAN Validation Buttons */}
              {currentId === 'pan' && (
                <>
                  {canValidatePan[currentId] === 'Yes' && (
                    <View style={{ marginBottom: 8 }}>
                      <CustomButton
                        title="Validate PAN"
                        onPress={panValidation}
                        isAPICall={validating}
                        disabled={
                          validating ||
                          !!errors[getFormFieldName(currentId)]?.message ||
                          !getValues(getFormFieldName(currentId))?.trim() ||
                          !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(
                            getValues(getFormFieldName(currentId))
                              ?.trim()
                              .toUpperCase(),
                          )
                        }
                        radius={6}
                        fontSize={13}
                        paddingVertical={10}
                        paddingHorizontal={20}
                        type="Flat"
                        bgColor={Colors.primary_shades_bg_4}
                      />
                    </View>
                  )}

                  {panshow[currentId] && (
                    <View style={IDInformationStyle.panValidationResult}>
                      <Text style={IDInformationStyle.panSuccessText}>
                        ✓ PAN validated successfully.
                      </Text>
                      <Text style={IDInformationStyle.panValidationText}>
                        {panFullName[currentId]} is registered with this PAN
                      </Text>
                    </View>
                  )}
                </>
              )}

              {/* Action Buttons - Always visible under validation section */}
              <View style={IDInformationStyle.actionButtonsContainer}>
                <View style={IDInformationStyle.actionButtonRow}>
                  <View style={{ flex: 1, marginRight: 6 }}>
                    <CustomButton
                      title="Cancel"
                      onPress={() => setIsVisible(false)}
                      isAPICall={false}
                      disabled={false}
                      radius={6}
                      fontSize={13}
                      paddingVertical={10}
                      paddingHorizontal={20}
                      type="Stroked"
                      bgColor={Colors.primary_shades_bg_3}
                    />
                  </View>
                  <View style={{ flex: 1, marginLeft: 6 }}>
                    <CustomButton
                      title="Save"
                      onPress={onModalSubmit}
                      isAPICall={false}
                      disabled={
                        (currentId === 'pan' &&
                          !validatedCards.includes(currentId)) ||
                        (currentId === 'pan' && !panshow[currentId]) ||
                        !getValues(getFormFieldName(currentId))?.trim()
                      }
                      radius={6}
                      fontSize={13}
                      paddingVertical={10}
                      paddingHorizontal={20}
                      type="Flat"
                      bgColor={Colors.primary_shades_bg_4}
                    />
                  </View>
                </View>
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
              onFileSelected={() => { }}
              onRawImageSelected={fileObj => {
                setDocumentBinaryFiles(prev => ({
                  ...prev,
                  [currentId]: fileObj,
                }));
              }}
              showCamera
              showGallery
              allowPdf
              allowWord
              allowExcel
              isBottomSheetVisible={isImagePickerVisible}
              onBottomSheetClose={() => setIsImagePickerVisible(false)}
            />
          </View>
        </KeyboardAwareScrollView>
      </CustomBottomSheet>
      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title="KYC Submission"
        subtitle="Please wait while we process your KYC submission request"
      />
    </View>
  );
};

export default SubDealerKycIdInformation;
