
import {
  Alert,
  AppState,
  Image,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import { AppDispatch } from '../../../../store';
import { useDispatch, useSelector } from 'react-redux';
import { setSubDealerKyc } from '../../../../store/reducers/subDealerKycSlice';
import { RootState } from '../../../../store/rootReducer';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AuthRepository } from '../../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { CommonToastModel } from '../../../../utils/ToastMessageModel';
import CustomBottomSheet from '../../../../components/CustomBottomSheet';
import CustomInputField from '../../../../components/AllInputs/CustomInputField';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialDesignIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomImageViewer from '../../../../components/CustomImageViewer';
import CustomImageFilePicker from '../../../../components/CustomImageFilePicker';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../../store/reducers/alertSlice';
import IDProofCard from '../Components/IDProofCard';
import LottieView from 'lottie-react-native';
import CustomToggle from '../../../../components/CustomToggler';
import SectionHeader from '../../../../components/Header/SectionHeader';
import { SubDealerKycRepository } from '../../../../../infrastructure/repositories/SubDealerKyc/subDealerKycRepository';
import { SubDealerKycSubmitUseCase } from '../../../../../domain/useCases/SubDealerKyc/SubDealerKycSubmit.useCase';
import { GetAadharCardValidateUseCase } from '../../../../../domain/useCases/SubDealerKyc/AadharCardValidate.UseCase';
import {
  I_FormDataItem,
  I_KycSubmitPayload,
} from '../../../../../domain/repositories/ISubDealerKycRepository';
import CustomOtpInput from '../../../../components/AllInputs/CustomOtpInput';
import { authStyles } from '../../../Auth/auth.css';
import { GetOtpValidateUseCase } from '../../../../../domain/useCases/SubDealerKyc/OtpValidation.UseCase';
import { GetPanCardValidateUseCase } from '../../../../../domain/useCases/SubDealerKyc/PanCardValidate.UseCase';
import React from 'react';
import { COMMON_APP_ROUTE_NAME } from '../../../../routes/CommonAppRoutes';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { IDInformationStyle } from '../Components/IDInformation.style';
import { IdProofInformationSchema } from '../../../../../domain/schemas/SubDealerKyc/IdProofInformation.schema';
import RNBlobUtil from 'react-native-blob-util';
import CustomSubmitModal from '../../../../components/CustomSubmitModal';
import {
  IIDFormData,
  InitialIDFormData,
} from '../../../../store/types/subDealer.interface';
import { useUserDetails } from '../../../../hooks/userDetailsHooks';
import { buildDigilockerUrl } from '../../../../utils/digiLocker/digilockerUrl';
import { GetAadharCardDetailsUseCase } from '../../../../../domain/useCases/SubDealerKyc/AadharDetails.UseCase';
import { digilockerAadharDetailsProps } from '../../../../../domain/entities/SubDealerKyc/digilockerAadharDetails';
import LocalStorageHelper from '../../../../../infrastructure/adopter/localStorage/LocalStorageHelper';

const SubDealerIDInformation: React.FC<any> = ({ navigation }: any) => {
  const DIGILOCKER_PENDING_KEY = 'digilocker_pending_aadhar';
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
  const [documentFiles, setDocumentFiles] = useState<{ [key: string]: any }>({});
  const [documentBinaryFiles, setDocumentBinaryFiles] = useState<{
    [key: string]: any;
  }>({});
  const [formValues, setFormValues] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [aadharAvailable, setAadharAvailable] = useState(false);
  const [panAvailable, setPanAvailable] = useState(false);
  const [validating, setValidating] = useState(false);
  const [validatedCards, setValidatedCards] = useState<string[]>([]);
  const aadharRawRef = useRef<string>(''); // keeps actual Aadhaar


  const [panshow, setPanshow] = useState<{ [key: string]: boolean }>({});
  const [canValidatePan, setCanValidatePan] = useState<{ [key: string]: string }>(
    {},
  );
  const [panFullName, setPanFullName] = useState<{ [key: string]: string }>({});
  const [aadharVerificationDetails, setAadharVerificationDetails] =
    useState<digilockerAadharDetailsProps | null>(null);

  const [aadharCardLoading, setAadharCardLoading] = useState(false);



  const [showUploadRequired, setShowUploadRequired] = useState<{
    [key: string]: boolean;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const subDealerKycRepository = new SubDealerKycRepository();
  const subDealerKycSubmitUseCase = new SubDealerKycSubmitUseCase(
    subDealerKycRepository,
  );

  const aadharDetailsUseCase = new GetAadharCardDetailsUseCase(subDealerKycRepository);

  const panValidateUseCase = new GetPanCardValidateUseCase(
    subDealerKycRepository,
  );
  const allSubDealerKycDetails = useSelector(
    (state: RootState) => state.subDealerKycDetails,
  );
  // const appStateRef = useRef(AppState.currentState);
  const { userDetails, fetchUserDetails } = useUserDetails();
  const [aadharFetched, setAadharFetched] = useState(false);
  // const FORCE_DIGILOCKER_TEST = true;

  const [userDetailsData, setUserDetailsData] = useState<any>(null);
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
  } = useForm<IIDFormData>({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: InitialIDFormData,
  });

  useEffect(() => {
    const aadharItem = allSubDealerKycDetails?.idProofInfo?.find(
      (item: any) => item.docId === 'aadhar',
    );
    const panItem = allSubDealerKycDetails?.idProofInfo?.find(
      (item: any) => item.docId === 'pan',
    );
    setAadharAvailable(aadharItem?.aadharAvailable || false);
    setPanAvailable(panItem?.panAvailable || false);
  }, [allSubDealerKycDetails?.idProofInfo]);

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
    const idProofInfoData = allSubDealerKycDetails?.idProofInfo as unknown as {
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
  }, [allSubDealerKycDetails?.idProofInfo]);

  const handleAadharToggle = (value: boolean) => {
    setAadharAvailable(value);
    const updatedIdProofInfo =
      allSubDealerKycDetails?.idProofInfo?.map((item: any) => {
        if (item.docId === 'aadhar') {
          return { ...item, aadharAvailable: value };
        }
        return item;
      }) || [];
    dispatch(
      setSubDealerKyc({
        ...allSubDealerKycDetails,
        idProofInfo: updatedIdProofInfo,
      }),
    );
  };

  const handlePanToggle = (value: boolean) => {
    setPanAvailable(value);
    const updatedIdProofInfo =
      allSubDealerKycDetails?.idProofInfo?.map((item: any) => {
        if (item.docId === 'pan') {
          return { ...item, panAvailable: value };
        }
        return item;
      }) || [];
    dispatch(
      setSubDealerKyc({
        ...allSubDealerKycDetails,
        idProofInfo: updatedIdProofInfo,
      }),
    );
  };

  const getRenderButtonProps = (card: any) => {
    const isSubmitted = submittedChips.includes(card.docId);
    const hasDetails =
      formValues[card.docId] ||
      documentImages[card.docId] ||
      documentFiles[card.docId];
    const isAvailable =
      card.docDesc === 'Aadhar Card'
        ? aadharAvailable
        : card.docDesc === 'PAN Card'
          ? panAvailable
          : true;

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
            <MaterialDesignIcons
              name="lock-outline"
              size={32}
              color={Colors.color_dark_gray}
            />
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

  const getFormFieldName = (docId: string): keyof IIDFormData => {
    const fieldMap: Record<string, keyof IIDFormData> = {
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
    const selectedDoc = allSubDealerKycDetails?.idProofInfo?.find(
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
      allSubDealerKycDetails?.idProofInfo?.map((existingItem: any) => {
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
      setSubDealerKyc({
        ...allSubDealerKycDetails,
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
      allSubDealerKycDetails?.idProofInfo?.map((item: any) => {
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
      setSubDealerKyc({
        ...allSubDealerKycDetails,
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
      setSubDealerKyc({
        ...allSubDealerKycDetails,
        selectedTab: 'bankInformation',
      }),
    );
  };






  useEffect(() => {
    const userDetails = getUserDetailsUseCase.execute();
    // setUserDetails(userDetails);
    console.log('this is user details', userDetails);
  }, []);

  const getAadharKYCDetails = useCallback(async () => {
    try {
      if (!userDetails?.userGroupCode) {
        CommonToastModel('error', 'User details not ready', 3000);
        return;
      }

      setIsLoading(true);

      const payload: any = { DlrType: userDetails.userGroupCode };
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

        // setAadharVerificationDetails(details);

        setAadharVerificationDetails(details);

        if (details?.aadhar_no) {
          const rawAadhar = String(details.aadhar_no).trim();

          aadharRawRef.current = rawAadhar; // ✅ store actual Aadhaar

          setAadharFetched(true);
          setCurrentId('aadhar');
          setActiveChip('aadhar');

          // UI can still show masked or raw, your choice:
          setValue('aadharCard', rawAadhar, { shouldValidate: false });

          // IMPORTANT: if you want to use formValues map, use docId key "aadhar"
          setFormValues(prev => ({ ...prev, aadhar: rawAadhar }));
        }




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
    const basicInfo = allSubDealerKycDetails?.basicInfo;
    const bankInfo = allSubDealerKycDetails?.bankInfo;
    const idProofInfo = allSubDealerKycDetails?.idProofInfo;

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

    // Aadhar validation if available
    if (aadharAvailable) {
      const aadharDoc = idProofInfo.find((doc: any) => doc.docId === 'aadhar');
      if (
        !aadharDoc ||
        !aadharDoc.docNumber ||
        aadharDoc.docNumber.trim() === ''
      ) {
        CommonToastModel('error', 'Aadhaar ID Proof is Mandatory.', 3000);
        return false;
      }
    }

    // PAN validation if available
    if (panAvailable) {
      const panDoc = idProofInfo.find((doc: any) => doc.docId === 'pan');
      if (!panDoc || !panDoc.docNumber || panDoc.docNumber.trim() === '') {
        CommonToastModel('error', 'PAN ID Proof is Mandatory.', 3000);
        return false;
      }
    }

    return true;
  };

  const createFormData = (payload: I_KycSubmitPayload): I_FormDataItem[] => {
    const formData: I_FormDataItem[] = [];
    // 1. Add regular form fields (excluding ac_img_file and doc_details)
    Object.entries(payload).forEach(([key, value]) => {
      if (key === 'ac_img_file' || key.startsWith('doc_details[')) return;
      formData.push({ name: key, data: String(value) });
    });
    // 2. Add account image file
    if (payload.ac_img_file) {
      const acImgFile = payload.ac_img_file;
      if (acImgFile && typeof acImgFile === 'object' && acImgFile.data) {
        // If it's a file object with data, send as file
        formData.push({
          name: 'ac_img_file',
          filename: acImgFile.filename || acImgFile.name || 'ac_img.jpg',
          type: acImgFile.type || 'image/jpeg',
          data: RNBlobUtil.wrap(acImgFile.data),
        });
      }
    }
    // 3. Add doc_details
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
          // If it's a file object with data, send as file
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

  const onFinalSubmit = async () => {
    try {
      setIsSubmitting(true);
      const userDetails = getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsSubmitting(false);
        return;
      }
      const docDetails = (allSubDealerKycDetails?.idProofInfo || []).map(
        (doc: any) => ({
          doc_id: doc.docId || '',
          doc_unique_no: doc.docNumber || '',
          doc_file: doc.binaryFile || null,
          otp_yn: doc.otpYN || '',
        }),
      );

      const payload: I_KycSubmitPayload = {
        acc_code: userDetails.default_dlr_code,
        shop_name: allSubDealerKycDetails?.basicInfo?.shopName || '',
        shop_address: allSubDealerKycDetails?.basicInfo?.shopAddress1 || '',
        owner_name: allSubDealerKycDetails?.basicInfo?.ownerName || '',
        owner_mobile: allSubDealerKycDetails?.basicInfo?.mobileNo || '',
        alternate_mobile:
          allSubDealerKycDetails?.basicInfo?.alternateMobileNo || '',
        email_id: allSubDealerKycDetails?.basicInfo?.emailId || '',
        whatsapp_mobile:
          allSubDealerKycDetails?.basicInfo?.whatsappMobileNo || '',
        bank_name: allSubDealerKycDetails?.bankInfo?.bankName || '',
        branch_name: allSubDealerKycDetails?.bankInfo?.branchName || '',
        ifsc_code: allSubDealerKycDetails?.bankInfo?.ifscCode || '',
        ac_type: allSubDealerKycDetails?.bankInfo?.accountType || '',
        ac_no: allSubDealerKycDetails?.bankInfo?.accountNo || '',
        ac_img_file: allSubDealerKycDetails?.bankInfo?.binaryFile || null,
        shop_address2: allSubDealerKycDetails?.basicInfo?.shopAddress2 || '',
        shop_city: allSubDealerKycDetails?.basicInfo?.city || '',
        shop_pin: allSubDealerKycDetails?.basicInfo?.pin || '',
        shop_state_code: allSubDealerKycDetails?.basicInfo?.state || '',
        aadhaar_yn: aadharAvailable ? 'Y' : 'N',
        pan_yn: panAvailable ? 'Y' : 'N',
        kyc_status: allSubDealerKycDetails?.basicInfo?.KycStatus || '',
        aadhar_unique_id: aadharVerificationDetails?.aadhar_unique_id || '',
        aadhar_no: aadharVerificationDetails?.aadhar_no || '',
        dealer_type: userDetails.userGroupCode || '',
      };
      docDetails.forEach((doc: any, index: any) => {
        (Object.keys(doc) as (keyof typeof doc)[]).forEach((key: any) => {
          payload[`doc_details[${index}][${key}]`] = doc[key];
        });
      });
      const formData = createFormData(payload);
      console.log('formData: ', formData);
      // return;
      const response = await subDealerKycSubmitUseCase.execute(formData);
      if (response && response.ValidUserYN === 'Y') {
        if (response.NoOfRecord !== 0) {
          CommonToastModel(
            'success',
            response.Msg || 'KYC submitted successfully',
            3000,
          );
          navigation.navigate('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.KycStatus,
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
  // alert msg for digi locker opening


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
          <View style={{ flexDirection: 'column', paddingBottom: 5 }}>
            <CustomToggle
              label="Aadhar Card Available"
              value={aadharAvailable}
              onToggle={handleAadharToggle}
            />
            <CustomToggle
              label="Pan Card Available"
              value={panAvailable}
              onToggle={handlePanToggle}
            />
          </View>

          <View>
            {allSubDealerKycDetails?.idProofInfo?.map((card: any) => {
              const isAvailable =
                card.docDesc === 'Aadhar Card'
                  ? aadharAvailable
                  : card.docDesc === 'PAN Card'
                    ? panAvailable
                    : true;
              const submitted = submittedChips.includes(card.docId);
              const cardNumber = formValues[card.docId];
              const cardImage = documentImages[card.docId];
              const cardFile = documentFiles[card.docId];
              const hasDetails = cardNumber || cardImage || cardFile;
              const label = card.docDesc;
              const { text: buttonText, icon } = getRenderButtonProps(card);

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
                  onPress={() => toggleSelection(card.docId)}
                  // isLoading={isAadhar && aadharCardLoading}
                  isLoading={card.docId === 'aadhar' && aadharCardLoading}

                />
              );
            })}
          </View>
        </View>
      </ScrollView>
      <View style={IDInformationStyle.buttonRow}>
        <View
          style={allSubDealerKycDetails?.basicInfo?.submitYN === 'Y'
            ? { width: '49%' }
            : { width: '100%' }}>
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
        {allSubDealerKycDetails?.basicInfo?.submitYN === 'Y' && (
          <View style={{ width: '49%' }}>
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
        )}
      </View>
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
                      <View pointerEvents={currentId === 'aadhar' && aadharFetched ? 'none' : 'auto'}>
                        <CustomInputField
                          label={`${documentLabel}`}
                          requiredStar={true}
                          value={value}
                          onChangeText={(text: any) => {
                            onChange(text);
                            setValidatedCards(prev =>
                              prev.filter(cardId => cardId !== currentId),
                            );

                            // Trigger validation after text change to clear any existing errors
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
                    </View>

                    {currentId === 'pan' && (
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
                      <View style={IDInformationStyle.premiumUploadIcon}>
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


            {/* Validation Buttons Section */}
            <View style={IDInformationStyle.validationButtonsContainer}>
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

export default SubDealerIDInformation;