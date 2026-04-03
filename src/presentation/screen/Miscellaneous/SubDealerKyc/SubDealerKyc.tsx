import {useCallback, useState} from 'react';
import {SubDealerKycRepository} from '../../../../infrastructure/repositories/SubDealerKyc/subDealerKycRepository';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {useDispatch, useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import {Text, View} from 'react-native';
import {RootState} from '../../../store/rootReducer';
import CustomStepper, {StepperPage} from '../../../components/CustomStepper';
import {GetKycFormUseCase} from '../../../../domain/useCases/SubDealerKyc/KycForm.UseCase';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import {Colors} from '../../../theme/theme';
import {
  resetSubDealerKyc,
  setSubDealerKyc,
} from '../../../store/reducers/subDealerKycSlice';
import {AppDispatch} from '../../../store';
import React from 'react';
import {StateListUseCase} from '../../../../domain/useCases/SubDealerKyc/StateListUseCase';
import SubDealerBasicInformation from './Stages/BasicInformation';
import SubDealerBankInformation from './Stages/BankInformation';
import SubDealerIDInformation from './Stages/IDInformation';

const SubDealerKyc: React.FC<any> = ({navigation, route}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [kycFormData, setKycFormData] = useState<any>(null);
  const [stateList, setStateList] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubDealerLoading, setIsSubDealerLoading] = useState(false);
  const allSubDealerKycDetails = useSelector(
    (state: RootState) => state.subDealerKycDetails,
  );
  const subDealerKycRepository = new SubDealerKycRepository();
  const stateListUseCase = new StateListUseCase(subDealerKycRepository);
  const KycFormDetailsUseCase = new GetKycFormUseCase(subDealerKycRepository);
  const getUserDetailsUseCase = new GetUserDetailsUseCase(new AuthRepository());

  useFocusEffect(
    useCallback(() => {
      fetchStateList();
      fetchKycDetails();
      return () => {
        dispatch(resetSubDealerKyc());
      };
    }, []),
  );

  const fetchStateList = async () => {
    try {
      setIsSubDealerLoading(true);
      const SubDealerKycData = await stateListUseCase.execute();
      setStateList(SubDealerKycData.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsSubDealerLoading(false);
    }
  };

  const fetchKycDetails = async () => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const KycDetailsData = await KycFormDetailsUseCase.execute({
        UserId: userDetails.userId,
      });
      setKycFormData(KycDetailsData);

      // Dispatch all KYC data after fetching from API
      if (KycDetailsData) {
        const {KycFormUserData, KycFormIdProofData} = KycDetailsData;

        if (KycFormUserData && KycFormUserData.length > 0) {
          const kycData = KycFormUserData[0];
          console.log('this is kycData', kycData);

          // Prepare basic info
          const basicInfo = {
            shopName: kycData.dealer_name || '',
            shopAddress1: kycData.shop_address || '',
            shopAddress2: kycData.shop_address2 || '',
            city: kycData.shop_city || '',
            state: kycData.shop_state_code || '',
            pin: kycData.shop_pin || '',
            ownerName: kycData.owner_name || '',
            mobileNo: kycData.owner_mobile || '',
            alternateMobileNo: kycData.alternate_mobile || '',
            emailId: kycData.email_id || '',
            whatsappMobileNo: kycData.whatsapp_mobile || '',
            KycStatus: kycData.kyc_status || 'submitted',
            submitYN: kycData.submit_yn || '',
          };

          // Prepare bank info
          const bankInfo = {
            ifscCode: kycData.ifsc_code || '',
            bankName: kycData.bank_name || '',
            branchName: kycData.branch_name || '',
            accountNo: kycData.ac_no || '',
            confirmAccountNo: kycData.ac_no || '', // Set same as account no initially
            image: kycData.ac_img || '',
          };

          // Prepare ID proof info from KycFormIdProofData
          const idProofInfo =
            KycFormIdProofData?.map((item: any) => ({
              docId: item.doc_id || '',
              docDesc: item.doc_desc || '',
              docNumber: item.doc_unique_no || '',
              image: item.doc_path || '',
              file: null,
              aadharAvailable:
                item.doc_id === 'aadhar' ? kycData.aadhaar_yn === 'Y' : false,
              panAvailable:
                item.doc_id === 'pan' ? kycData.pan_yn === 'Y' : false,
            })) || [];

          console.log('Prepared idProofInfo:', idProofInfo);
          console.log('KycFormIdProofData:', KycFormIdProofData);
          console.log('kycData.aadhaar_yn:', kycData.aadhaar_yn);
          console.log('kycData.pan_yn:', kycData.pan_yn);

          // Dispatch all data at once
          dispatch(
            setSubDealerKyc({
              selectedTab: 'basicInformation',
              validatedTabs: [],
              ifscValidate: false,
              basicInfo,
              bankInfo,
              idProofInfo,
            }),
          );
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderTabContent = () => {
    if (!kycFormData) return null;
    switch (allSubDealerKycDetails.selectedTab) {
      case 'basicInformation':
        return <SubDealerBasicInformation stateTypeData={stateList || []} />;
      case 'bankInformation':
        return <SubDealerBankInformation />;
      case 'idProof':
        return <SubDealerIDInformation navigation={navigation} />;
      default:
        return null;
    }
  };

  const renderLoader = () => (
    <View style={{marginHorizontal: 14, marginTop: 10}}>
      <CustomShimmerEffect
        count={9}
        height={50}
        width="100%"
        borderRadius={10}
      />
    </View>
  );

  return (
    <>
      <CustomPageHeader
        headerTitle={'Sub Dealer KYC'}
        navigation={navigation}
        height={100}
        customComponents={
          <>
            <CustomStepper
              pageName={StepperPage.SubDealerKyc}
              stepData={allSubDealerKycDetails}
            />
            {kycFormData?.KycFormUserData?.[0]?.kyc_status && (
              <Text
                style={{
                  marginTop: 0,
                  marginBottom: 12,
                  textAlign: 'center',
                  fontSize: 16,
                  fontWeight: '600',
                  color: Colors.secondary_tint_bg_5,
                }}>
                KYC Status:{' '}
                <Text
                  style={{
                    color: Colors.full_white,
                    textTransform: 'capitalize',
                  }}>
                  {kycFormData.KycFormUserData[0].kyc_status || '-'}
                </Text>
              </Text>
            )}
            {['REJECTED', 'MISMATCH'].includes(
              kycFormData?.KycFormUserData?.[0]?.kyc_status?.toUpperCase?.() ||
                '',
            ) && (
              <View style={{marginHorizontal: 14, marginBottom: 12}}>
                <Text
                  style={{
                    marginBottom: 6,
                    fontSize: 12,
                    fontWeight: '600',
                    color: Colors.secondary_tint_bg_5,
                  }}>
                  Rejected Reason:
                </Text>
                <View
                  style={{
                    borderWidth: 1,
                    borderColor: Colors.secondary_tint_bg_5,
                    padding: 8,
                    borderRadius: 8,
                    minHeight: 60,
                    backgroundColor: 'transparent',
                  }}>
                  <Text style={{color: Colors.full_white}}>
                    {kycFormData?.KycFormUserData?.[0]?.review_remarks?.toString() ||
                      '-'}
                  </Text>
                </View>
              </View>
            )}
          </>
        }
      />
      <View style={{flex: 1}}>
        {isLoading || isSubDealerLoading ? renderLoader() : renderTabContent()}
      </View>
    </>
  );
};

export default SubDealerKyc;
