import CustomInputField from '../../../../components/AllInputs/CustomInputField';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import { Colors } from '../../../../theme/theme';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../../../store';
import { RootState } from '../../../../store/rootReducer';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { setSalesTeamDetails } from '../../../../store/reducers/salesTeamDetailsSlice';
import { Alert, AppState, Image, Linking, Text, TouchableOpacity, View } from 'react-native';
import CustomBottomSheet from '../../../../components/CustomBottomSheet';
import { ScrollView } from 'react-native-gesture-handler';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import LinearGradient from 'react-native-linear-gradient';
import { getFileIcon } from '../../../../utils/getFileIcon';
import CustomImageViewer from '../../../../components/CustomImageViewer';
import CustomImageFilePicker from '../../../../components/CustomImageFilePicker';
import React from 'react';
import { AuthRepository } from '../../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { SalesTeamRepository } from '../../../../../infrastructure/repositories/SalesTeam/SalesTeamRepository';
import { GetSalesTeamDetailsFormUseCase } from '../../../../../domain/useCases/SalesTeam/SalesTeamDetailsForm.UseCase';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../../store/reducers/alertSlice';
import { CommonToastModel } from '../../../../utils/ToastMessageModel';
import moment from 'moment';
import { COMMON_APP_ROUTE_NAME } from '../../../../routes/CommonAppRoutes';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { validationSchemas } from '../../../../../domain/schemas/SalesTeamDetails/IDInformation.schema';
import SectionHeader from '../../../../components/Header/SectionHeader';
import LocalStorageHelper from '../../../../../infrastructure/adopter/localStorage/LocalStorageHelper';
import { buildDigilockerUrl } from '../../../../utils/digiLocker/digilockerUrl';
import { useUserDetails } from '../../../../hooks/userDetailsHooks';
import { GetAadharCardDetailsUseCase } from '../../../../../domain/useCases/SubDealerKyc/AadharDetails.UseCase';
import { SubDealerKycRepository } from '../../../../../infrastructure/repositories/SubDealerKyc/subDealerKycRepository';
import { digilockerAadharDetailsProps } from '../../../../../domain/entities/SubDealerKyc/digilockerAadharDetails';
import { IDInformationStyle } from '../Components/IDInformationStyle';

interface FormData {
  aadharCard: string;
  voterCard: string;
  panCard: string;
  passport: string;
  drivingLicense: string;
}
const IDInformation: React.FC<any> = ({ idProofData }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const allSalesTeamDetails = useSelector(
    (state: RootState) => state.salesTeamDetails,
  );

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
  const [formValues, setFormValues] = useState<{ [key: string]: string }>({});
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const salesTeamFormRepository = new SalesTeamRepository();
  const SalesTeamDetilsFormUseCase = new GetSalesTeamDetailsFormUseCase(
    salesTeamFormRepository,
  );
  const DIGILOCKER_PENDING_KEY = 'digilocker_pending_aadhar';

  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation<any>();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const { userDetails, fetchUserDetails } = useUserDetails();
  const [aadharCardLoading, setAadharCardLoading] = useState(false);
  const subDealerKycRepository = new SubDealerKycRepository();
  const aadharDetailsUseCase = new GetAadharCardDetailsUseCase(subDealerKycRepository);
  const [aadharVerificationDetails, setAadharVerificationDetails] =
    useState<digilockerAadharDetailsProps | null>(null);
  const aadharRawRef = useRef<string>('');
  const [aadharFetched, setAadharFetched] = useState(false);


  const getFormFieldName = (docId: string): keyof FormData => {
    switch (docId) {
      case 'aadhar':
        return 'aadharCard';
      case 'pan':
        return 'panCard';
      case 'voter_card':
        return 'voterCard';
      case 'passport':
        return 'passport';
      case 'driving_license':
        return 'drivingLicense';
      default:
        return 'aadharCard';
    }
  };

  const schema = useMemo(
    () => validationSchemas[currentId] || validationSchemas['aadhar'],
    [currentId],
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: {
      aadharCard: '',
      voterCard: '',
      panCard: '',
      passport: '',
      drivingLicense: '',
    },
  });

  const toggleSelection = (docId: string) => {
    const selectedDoc = idProofData.find((item: any) => item.doc_id === docId);
    if (!selectedDoc) return;

    const fieldName = getFormFieldName(docId);
    setCurrentId(docId);
    setActiveChip(docId);

    const savedValue = formValues[docId] ?? selectedDoc.std_doc_unique_no ?? '';
    const savedImage = documentImages[docId] ?? selectedDoc.doc_path ?? '';
    const savedFile = documentFiles[docId] ?? null;

    setValue(fieldName, savedValue);
    setImage(savedImage);
    setFile(savedFile);
    if (docId === 'aadhar') {
      const aadharVal =
        formValues?.aadhar || getValues('aadharCard') || savedValue || '';
      const hasAadharValue = String(aadharVal).trim().length > 0;
      const alreadySubmitted = submittedChips.includes(docId);

      if (aadharFetched || alreadySubmitted || hasAadharValue) {
        setCurrentId('aadhar');
        setActiveChip('aadhar');
        if (hasAadharValue) {
          setValue('aadharCard', String(aadharVal), { shouldValidate: true });
        }
        setIsVisible(true);
        return;
      }

      showAadhaarVerificationAlerts();
      return;
    }

    setIsVisible(true);
  };

  const onModalSubmit = () => {
    handleSubmit(() => {
      handleDocument(currentId);
    })();
  };



  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  const handleDocument = (docId: string) => {
    const fieldName = getFormFieldName(docId);
    const currentValue = getValues(fieldName);

    const updatedFormValues = {
      ...formValues,
      [docId]: currentValue,
    };

    const updatedImages = {
      ...documentImages,
      ...(image ? { [docId]: image } : {}),
    };

    const updatedFiles = {
      ...documentFiles,
      ...(file ? { [docId]: file } : {}),
    };

    const updatedSubmitted = submittedChips.includes(docId)
      ? submittedChips
      : [...submittedChips, docId];

    const updatedSelected = selectedItems.includes(docId)
      ? selectedItems
      : [...selectedItems, docId];

    const updatedIdProofInfo = updatedSelected.map(id => ({
      docId: id,
      docNumber: updatedFormValues[id] || '',
      image: updatedImages[id] || '',
      file: updatedFiles[id] || null,
    }));

    setFormValues(updatedFormValues);
    setDocumentImages(updatedImages);
    setDocumentFiles(updatedFiles);
    setSubmittedChips(updatedSubmitted);
    setSelectedItems(updatedSelected);

    dispatch(
      setSalesTeamDetails({
        ...allSalesTeamDetails,
        idProofInfo: updatedIdProofInfo,
      }),
    );
    if (docId === 'aadhar') {
      setAadharFetched(true);
    }
    setIsVisible(false);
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
    },
    [currentId],
  );

  const handleFileSelected = useCallback(
    (f: any) => {
      setFile(f);
      setImage(null);

      setDocumentFiles(prev => ({
        ...prev,
        [currentId]: f,
      }));
    },
    [currentId],
  );

  const getDocumentLabel = (chipValue: string | null) => {
    switch (chipValue) {
      case 'aadhar':
        return 'Aadhar';
      case 'pan':
        return 'PAN';
      case 'voter_card':
        return 'Voter ID';
      case 'passport':
        return 'Passport';
      case 'driving_license':
        return 'Driving License';
      default:
        return 'Document';
    }
  };

  const preViewData = (url: string) => {
    setPreviewUrl(url);
    setShowImageViewer(true);
  };

  const onBackPress = () => {
    if (currentId) {
      handleDocument(currentId);
    }

    dispatch(
      setSalesTeamDetails({
        ...allSalesTeamDetails,
        selectedTab: 'bankInformation',
      }),
    );
  };
  useEffect(() => {
    const initialFormValues: any = [...allSalesTeamDetails.idProofInfo];
    setFormValues(initialFormValues);
  }, []);
  // const documentLabel = getDocumentLabel(activeChip);

  const documentLabel = getDocumentLabel(activeChip || currentId);


  useFocusEffect(
    useCallback(() => {
      const idProofInfoData = allSalesTeamDetails?.idProofInfo;

      if (Array.isArray(idProofInfoData)) {
        const values: { [key: string]: string } = {};
        const images: { [key: string]: string } = {};
        const files: { [key: string]: any } = {};
        const selected: string[] = [];

        idProofInfoData.forEach(item => {
          const { docId, docNumber, image, file } = item;
          if (docId) {
            values[docId] = docNumber;
            if (image) images[docId] = image;
            if (file) files[docId] = file;
            selected.push(docId);
          }
        });

        setFormValues(values);
        setDocumentImages(images);
        setDocumentFiles(files);
        setSelectedItems(selected);
        setSubmittedChips(selected);
      }
    }, [allSalesTeamDetails.idProofInfo]),
  );

  const handleSubmitPress = () => {
    const updatedIdProofInfo = selectedItems.map(id => ({
      docId: id,
      docNumber: formValues[id] || '',
      image: documentImages[id] || '',
      file: documentFiles[id] || null,
    }));

    const validIdProofs = updatedIdProofInfo.filter(
      item => item.docNumber && item.image,
    );

    if (validIdProofs.length === 0) {
      CommonToastModel(
        'error',
        'Please add at least one ID proof before submitting.',
        3000,
      );
      return;
    }
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: ' Sales Team Details',
        subHeaderText: 'Are you sure you want to submit the form?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          onFinalSubmit();
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };
  const onFinalSubmit = () => {
    const JsonData = {
      dst_id: allSalesTeamDetails?.basicInfo?.dstId || '',
      dst_staff_name: allSalesTeamDetails?.basicInfo?.person || '',
      dst_mobile: allSalesTeamDetails?.basicInfo?.mobileNumber || '',

      dst_dob: moment(allSalesTeamDetails?.basicInfo?.dob).format('DD-MM-YYYY'),

      dst_bank_name: allSalesTeamDetails?.bankInfo?.bankName || '',
      dst_branch_name: allSalesTeamDetails?.bankInfo?.branchName || '',
      dst_ifsc_code: allSalesTeamDetails?.bankInfo?.ifscCode || '',
      dst_acc_type: allSalesTeamDetails?.bankInfo?.accountType || '',
      dst_acc_no: allSalesTeamDetails?.bankInfo?.accountNo || '',
      dst_acc_img_path: allSalesTeamDetails?.bankInfo?.image || '',
    };

    const updatedIdProofInfo = selectedItems.map(id => ({
      docId: id,
      docNumber: formValues[id] || '',
      image: documentImages[id] || '',
      file: documentFiles[id] || null,
    }));

    dispatch(
      setSalesTeamDetails({
        ...allSalesTeamDetails,
        idProofInfo: [...updatedIdProofInfo],
      }),
    );

    const IdProofInfo = {
      JsonDocs: allSalesTeamDetails?.idProofInfo?.map((item: any) => ({
        std_hdr_id: JsonData.dst_id || '',
        std_doc_id: item.docId,
        std_doc_unique_no: item.docNumber,
        std_doc_path: item.image,
      })),
    };

    finalFormSubmission(JsonData, IdProofInfo);
  };

  const finalFormSubmission = async (JsonData: any, IdProofInfo: any) => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;

      const payload: any = {
        JsonData: JSON.stringify(JsonData),
        JsonDocs: JSON.stringify(IdProofInfo.JsonDocs),
        aadhar_unique_id: aadharVerificationDetails?.aadhar_unique_id || '',
        aadhar_no: aadharVerificationDetails?.aadhar_no || '',
        dealer_type: userDetails.userGroupCode || '',
      };

      const salesTeamDetailsFormData = await SalesTeamDetilsFormUseCase.execute(
        payload,
      );

      const isvalidUser = salesTeamDetailsFormData?.isValideUser === 'Y';

      if (isvalidUser && salesTeamDetailsFormData.NoOfRecord > 0) {
        const sucessesMessage = salesTeamDetailsFormData?.Msg;
        CommonToastModel('success', sucessesMessage, 3000);
        await new Promise((resolve: any) => setTimeout(resolve, 3000));

        navigation.navigate('DrawerStack', {
          screen: COMMON_APP_ROUTE_NAME.SalesTeamList,
        });
      } else {
        CommonToastModel('error', salesTeamDetailsFormData.Msg, 3000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  };



  // const getAadharKYCDetails = useCallback(async () => {
  //   try {
  //     const resolvedUserDetails =
  //       userDetailsData ?? userDetails ?? getUserDetailsUseCase.execute();

  //     setIsLoading(true);

  //     const payload: any = {
  //       DlrType: resolvedUserDetails?.userGroupCode ?? 'SubDealer',
  //     };
  //     const response = await aadharDetailsUseCase.execute(payload);
  //     console.log('this is response aadhar Deaaasd', response);
  //     setIsVisible(true);

  //     if (response && response.NoOfRecord > 0) {
  //       const details = response?.aadharDetails?.[0];
  //       console.log('this is aadhar details', details);

  //       // const rawAadhar = details?.aadhar_no ?? details?.aadharNo ?? '';
  //       const rawAadhar = response?.aadharDetails?.Table?.[0].aadhar_no;
  //       console.log('this is rawAadhar', rawAadhar);

  //       const rawUniqueId = response?.aadharDetails?.Table?.[0].aadhar_unique_id;
  //       console.log('this is rawAadhar Unique No', rawUniqueId);

  //       const normalizedDetails: digilockerAadharDetailsProps = {
  //         validation_yn: details?.validation_yn ?? details?.validationYn ?? '',
  //         aadhar_no: rawAadhar,
  //         aadhar_unique_id: rawUniqueId,
  //         full_name: details?.full_name ?? details?.fullName ?? '',
  //         dob: details?.dob ?? details?.dateOfBirth ?? '',
  //         gender: details?.gender ?? details?.genderValue ?? '',
  //         mobile_number: details?.mobile_number ?? details?.mobileNumber ?? '',
  //       };

  //       setAadharVerificationDetails(normalizedDetails);

  //       // if (rawAadhar) {
  //       //   const trimmedAadhar = String(rawAadhar).trim();
  //       //   aadharRawRef.current = trimmedAadhar;
  //       //   setAadharFetched(true);
  //       //   setCurrentId('aadhar');
  //       //   setActiveChip('aadhar');
  //       //   setValue('aadharCard', trimmedAadhar, { shouldValidate: false });
  //       //   // setFormValues(prev => ({ ...prev, aadhar: trimmedAadhar }));
  //       //   setFormValues(prev => ({ ...prev, ['aadhar']: trimmedAadhar }));

  //       //   setSelectedItems(prev =>
  //       //     prev.includes('aadhar') ? prev : [...prev, 'aadhar'],
  //       //   );
  //       //   setSubmittedChips(prev =>
  //       //     prev.includes('aadhar') ? prev : [...prev, 'aadhar'],
  //       //   );


  //       //   setIsVisible(true);
  //       // }


  //       if (rawAadhar) {
  //         const trimmedAadhar = String(rawAadhar).trim();

  //         aadharRawRef.current = trimmedAadhar;

  //         setAadharFetched(true);
  //         setCurrentId('aadhar');
  //         setActiveChip('aadhar');

  //         // ✅ MOST IMPORTANT: force RHF update
  //         setValue('aadharCard', trimmedAadhar, {
  //           shouldValidate: false,
  //           shouldDirty: true,
  //           shouldTouch: true,
  //         });

  //         // ✅ optional but recommended: force render + validation refresh
  //         // setTimeout(() => {
  //         //   trigger('aadharCard');
  //         // }, 50);

  //         setFormValues(prev => ({ ...prev, aadhar: trimmedAadhar }));

  //         setSelectedItems(prev => (prev.includes('aadhar') ? prev : [...prev, 'aadhar']));
  //         setSubmittedChips(prev => (prev.includes('aadhar') ? prev : [...prev, 'aadhar']));

  //         setIsVisible(true);
  //       }




  //       CommonToastModel('success', 'Aadhar details fetched successfully', 3000);
  //     } else {
  //       CommonToastModel('error', 'Aadhar details not found', 3000);
  //     }
  //   } catch (error) {
  //     CommonToastModel('error', 'Something went wrong. Please try again.', 3000);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // }, [aadharDetailsUseCase, getUserDetailsUseCase, setValue, userDetails, userDetailsData]);



  const getAadharKYCDetails = useCallback(async () => {
    try {
      const resolvedUserDetails =
        userDetailsData ?? userDetails ?? getUserDetailsUseCase.execute();

      setIsLoading(true);

      const payload: any = {
        DlrType: resolvedUserDetails?.userGroupCode ?? 'SubDealer',
      };

      const response = await aadharDetailsUseCase.execute(payload);

      const rawAadhar = response?.aadharDetails?.Table?.[0]?.aadhar_no;
      const rawUniqueId = response?.aadharDetails?.Table?.[0]?.aadhar_unique_id;

      if (response && response.NoOfRecord > 0 && rawAadhar) {
        const trimmedAadhar = String(rawAadhar).trim();

        // ✅ store details
        setAadharVerificationDetails({
          validation_yn: response?.aadharDetails?.Table?.[0]?.validation_yn ?? '',
          aadhar_no: trimmedAadhar,
          aadhar_unique_id: rawUniqueId ?? '',
          full_name: response?.aadharDetails?.Table?.[0]?.full_name ?? '',
          dob: response?.aadharDetails?.Table?.[0]?.dob ?? '',
          gender: response?.aadharDetails?.Table?.[0]?.gender ?? '',
          mobile_number: response?.aadharDetails?.Table?.[0]?.mobile_number ?? '',
        });

        // ✅ set chip + open sheet
        setCurrentId('aadhar');
        setActiveChip('aadhar');

        // ✅ bind to RHF input
        setValue('aadharCard', trimmedAadhar, {
          shouldDirty: true,
          shouldTouch: true,
          shouldValidate: false,
        });

        // ✅ mark fetched so Aadhaar input becomes read-only if you want
        setAadharFetched(true);

        // ✅ open bottom sheet FIRST
        setIsVisible(true);

        // ❌ REMOVE THESE (THIS IS THE MAIN BUG)
        // setFormValues(prev => ({ ...prev, aadhar: trimmedAadhar }));
        // setSelectedItems(prev => prev.includes('aadhar') ? prev : [...prev, 'aadhar']);
        // setSubmittedChips(prev => prev.includes('aadhar') ? prev : [...prev, 'aadhar']);

        CommonToastModel('success', 'Aadhar details fetched successfully', 3000);
      } else {
        CommonToastModel('error', 'Aadhar details not found', 3000);
      }
    } catch (error) {
      CommonToastModel('error', 'Something went wrong. Please try again.', 3000);
    } finally {
      setIsLoading(false);
    }
  }, [aadharDetailsUseCase, getUserDetailsUseCase, setValue, userDetails, userDetailsData]);





  const consumeDigilockerPending = useCallback(async () => {
    const pending = LocalStorageHelper.get<boolean>(
      DIGILOCKER_PENDING_KEY,
      'boolean',
    );

    if (!pending) return;

    if (!userDetails?.userGroupCode && !userDetailsData) {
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
    <View
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        flexDirection: 'column',
        flex: 1,
      }}>
      <View style={{ marginTop: -25 }}>
        <SectionHeader
          title={'Select And Verify Your Id Proof '}
          subtitle={'(Atleast 1 Document is Mandatory)'}
        />
      </View>
      <ScrollView style={{ padding: 10 }}>
        <View style={IDInformationStyle.chipGroup}>
          {idProofData?.map((item: any) => {
            const isSubmitted = formValues[item.doc_id];

            return (
              <TouchableOpacity
                key={item.doc_id}
                onPress={() => toggleSelection(item.doc_id)}
                style={[
                  IDInformationStyle.chip,
                  isSubmitted && IDInformationStyle.submittedChip,
                ]}
                activeOpacity={0.8}>
                <Text
                  style={[
                    IDInformationStyle.chipText,

                    isSubmitted && IDInformationStyle.submittedChipText,
                  ]}>
                  {item.doc_desc}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <CustomBottomSheet
          sheetTitle={`Verify ${documentLabel} Details`}
          hideCloseButton={true}
          isVisible={isVisible}
          onClose={() => setIsVisible(false)}>
          <View style={{ marginBottom: 38 }}>
            <Controller
              key={currentId}
              control={control}
              name={getFormFieldName(currentId)}
              render={({ field: { onChange, value } }) => (
                <View
                  style={{ flex: 1 }}
                  pointerEvents={
                    currentId === 'aadhar' && aadharFetched ? 'none' : 'auto'
                  }>
                  <CustomInputField
                    label={`${documentLabel}`}
                    requiredStar={true}
                    value={value}
                    onChangeText={onChange}
                    multiline={false}
                    error={errors[getFormFieldName(currentId)]?.message}
                    isFloatingLabel={false}
                  />
                </View>

              )}
            />

            <View>
              {!image && !file && (
                <View style={IDInformationStyle.uploadSection}>
                  <TouchableOpacity
                    onPress={() => setIsImagePickerVisible(true)}
                    style={IDInformationStyle.premiumUploadButton}>
                    <LinearGradient
                      colors={[Colors.color_purple, Colors.primary_shades_bg]}
                    >
                      <View style={IDInformationStyle.premiumUploadGradient}>
                        <FontAwesome
                          name="cloud-upload"
                          size={16}
                          color={Colors.full_white}
                        />
                        <Text style={IDInformationStyle.premiumUploadText}>
                          Upload
                        </Text>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>

                  <Text
                    style={{
                      ...IDInformationStyle.imagesectionTitle,
                      textAlign: 'center',
                    }}>
                    Image Should Be in JPEG Or PNG Format & Size Should Not Be
                    Larger Than 3MB
                  </Text>
                </View>
              )}
              {file && (
                <View style={IDInformationStyle.fileCard}>
                  <View style={IDInformationStyle.fileHeader}>
                    <FontAwesome
                      name={getFileIcon(file.type).name}
                      size={24}
                      color={getFileIcon(file.type).color}
                    />
                    <Text style={IDInformationStyle.fileName}>{file.name}</Text>
                    <TouchableOpacity onPress={() => setFile(null)}>
                      <FontAwesome
                        name="times"
                        size={16}
                        color={Colors.RedColor}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              )}
              {image && (
                <View style={IDInformationStyle.imageCard}>
                  <Text style={IDInformationStyle.imageTitle}>
                    Uploaded document
                  </Text>
                  <View style={IDInformationStyle.imageContainer}>
                    <Image
                      source={{ uri: image }}
                      style={IDInformationStyle.image}
                      resizeMode="cover"
                    />
                    <TouchableOpacity
                      style={IDInformationStyle.cornerIconTopRight}
                      onPress={() => setImage(null)}>
                      <FontAwesome
                        name="times"
                        size={16}
                        color={Colors.RedColor}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={IDInformationStyle.cornerIconBottomLeft}
                      onPress={() => preViewData(image)}>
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
              showCamera
              showGallery
              allowPdf
              allowWord
              allowExcel
              isBottomSheetVisible={isImagePickerVisible}
              onBottomSheetClose={() => setIsImagePickerVisible(false)}
            />

            <CustomButton
              title="SAVE"
              onPress={onModalSubmit}
              isAPICall={false}
              disabled={false}
              radius={8}
              fontSize={14}
              paddingVertical={12}
              paddingHorizontal={24}
              type="Flat"
              bgColor={Colors.primary_shades_bg_4}
            />
          </View>
        </CustomBottomSheet>
        <View style={{ maxHeight: 330 }}>
          <ScrollView>
            {selectedItems.map(docId => {
              const img = documentImages[docId];
              const f = documentFiles[docId];
              const docNumber = formValues[docId];
              const label = getDocumentLabel(docId);
              const fileName =
                f?.name ??
                (img?.startsWith('http')
                  ? img.split('/').pop()
                  : 'Uploaded Document');

              const hiddenPart = '.......';
              const hiddenText =
                fileName.substring(0, 6) + hiddenPart + fileName.substring(29);

              return (
                docNumber && (
                  <View key={docId} style={IDInformationStyle.submittedCard}>
                    <View style={IDInformationStyle.submittedCardContent}>
                      {img ? (
                        <Image
                          source={{ uri: img }}
                          style={IDInformationStyle.submittedCardImage}
                        />
                      ) : f ? (
                        <FontAwesome
                          name={getFileIcon(f.type).name}
                          size={48}
                          color={getFileIcon(f.type).color}
                        />
                      ) : null}

                      <View
                        style={IDInformationStyle.submittedCardTextContainer}>
                        <Text style={IDInformationStyle.documentLabel}>
                          {label} Details
                        </Text>
                        <Text style={IDInformationStyle.documentNumber}>
                          {docNumber}
                        </Text>

                        <Text
                          numberOfLines={1}
                          ellipsizeMode="middle"
                          style={IDInformationStyle.documentFilename}>
                          {hiddenText}
                        </Text>
                      </View>

                      {/* Remove Button */}
                      <TouchableOpacity
                        onPress={() => {
                          setDocumentImages(prev => {
                            const updated = { ...prev };
                            delete updated[docId];
                            return updated;
                          });
                          setDocumentFiles(prev => {
                            const updated = { ...prev };
                            delete updated[docId];
                            return updated;
                          });
                          setFormValues(prev => {
                            const updated = { ...prev };
                            delete updated[docId];
                            return updated;
                          });
                          setSelectedItems(prev =>
                            prev.filter(id => id !== docId),
                          );
                          setSubmittedChips(prev =>
                            prev.filter(id => id !== docId),
                          );
                        }}
                        style={IDInformationStyle.removeButton}>
                        <FontAwesome
                          name="times-circle"
                          size={20}
                          color={Colors.RedColor}
                        />
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={{
                          position: 'absolute',
                          bottom: 4,
                          left: 4,
                          backgroundColor: 'rgba(255,255,255,0.85)',
                          borderRadius: 10,
                          width: 20,
                          height: 20,
                          justifyContent: 'center',
                          alignItems: 'center',
                          borderWidth: 0.5,
                          borderColor: Colors.primary_shades_bg,
                          shadowOpacity: 0.12,
                        }}
                        onPress={() => preViewData(img)}>
                        <FontAwesome
                          name="eye"
                          size={10}
                          color={Colors.primary_shades_bg}
                        />
                      </TouchableOpacity>

                      {showImageViewer && (
                        <CustomImageViewer
                          imagesList={[]}
                          singleImage={{ url: previewUrl || '', title: 'Photo' }}
                          sendDataToParent={setShowImageViewer}
                        />
                      )}
                    </View>
                  </View>
                )
              );
            })}
          </ScrollView>
        </View>
      </ScrollView>

      <View style={IDInformationStyle.buttonRow}>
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
      </View>
    </View>
  );
};

export default IDInformation;
