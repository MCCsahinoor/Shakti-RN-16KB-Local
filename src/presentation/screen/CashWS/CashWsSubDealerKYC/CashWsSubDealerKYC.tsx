import React, {useCallback, useState} from 'react';
import {View, Text, StyleSheet, TextStyle} from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomStepper, {StepperPage} from '../../../components/CustomStepper';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../store/rootReducer';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import SubDealerKycBasicInformation from './Stages/BasicInformation';
import SubDealerKycBankInformation from './Stages/BankInformation';
import SubDealerKycIdInformation from './Stages/IDInformation';
import {SubDealerKycRepository} from '../../../../infrastructure/repositories/SubDealerKyc/subDealerKycRepository';
import {StateListUseCase} from '../../../../domain/useCases/SubDealerKyc/StateListUseCase';
import {useFocusEffect} from '@react-navigation/native';
import {
  resetCashWsSubDealerKyc,
  setCashWsSubDealerKyc,
} from '../../../store/reducers/cashWsSubDealerKycSlice';
import {AppDispatch} from '../../../store';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {CashWsSubDealerKycRepository} from '../../../../infrastructure/repositories/CashWs/cashWsSubDealerKycRepository';
import {GetCashWsKycFormUseCase} from '../../../../domain/useCases/CashWsSubDealerKyc/KycDetails.UseCase';
import {Colors, Fonts} from '../../../theme/theme';

const CashWsSubDealerKYC: React.FC = ({navigation}: any) => {
  const allCashWsSubDealerKycDetails = useSelector(
    (state: RootState) => state.cashWssubDealerKycDetails,
  );

  const [isLoading, setIsLoading] = useState(true);
  const [isSubDealerLoading, setIsSubDealerLoading] = useState(false);
  const [kycFormData, setKycFormData] = useState<any>(null);
  const [stateList, setStateList] = useState<any>([]);
  const subDealerKycRepository = new SubDealerKycRepository();
  const stateListUseCase = new StateListUseCase(subDealerKycRepository);
  const dispatch = useDispatch<AppDispatch>();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(new AuthRepository());

  const cashWsSubDealerKycRepository = new CashWsSubDealerKycRepository();

  const KycFormDetailsUseCase = new GetCashWsKycFormUseCase(
    cashWsSubDealerKycRepository,
  );

  useFocusEffect(
    useCallback(() => {
      fetchStateList();
      fetchKycDetails();
      return () => {
        dispatch(resetCashWsSubDealerKyc());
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

      if (KycDetailsData) {
        const {KycFormUserData, KycFormIdProofData} = KycDetailsData;

        if (KycFormUserData && KycFormUserData.length > 0) {
          const kycData = KycFormUserData[0];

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
          };

          const bankInfo = {
            ifscCode: kycData.ifsc_code || '',
            bankName: kycData.bank_name || '',
            branchName: kycData.branch_name || '',
            accountNo: kycData.ac_no || '',
            confirmAccountNo: kycData.ac_no || '',
            image: kycData.ac_img || '',
          };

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

          dispatch(
            setCashWsSubDealerKyc({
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
    // if (!kycFormData) return null;
    switch (allCashWsSubDealerKycDetails.selectedTab) {
      case 'basicInformation':
        return <SubDealerKycBasicInformation stateTypeData={stateList || []} />;
      case 'bankInformation':
        return <SubDealerKycBankInformation />;
      case 'idProof':
        return (
          <SubDealerKycIdInformation
            navigation={navigation}
            kycStatus={kycFormData?.KycFormUserData?.[0].kyc_status}
            dealerCode={kycFormData?.KycFormUserData?.[0].dealer_code}
          />
        );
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
    <View style={{flex: 1}}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Sub Dealer KYC'}
        borderRadius={10}
        onlyCashWs={false}
        customComponents={
          <>
            <CustomStepper
              pageName={StepperPage.SubDealerKyc}
              stepData={allCashWsSubDealerKycDetails}
            />

            <Text style={styles.kyc}>
              KYC Status:{' '}
              <Text style={styles.status}>
                {kycFormData?.KycFormUserData?.[0].kyc_status === ''
                  ? 'Not_Submitted'
                  : kycFormData?.KycFormUserData?.[0].kyc_status.toUpperCase()}
              </Text>
            </Text>
          </>
        }
      />

      <View style={{flex: 1}}>
        {isLoading || isSubDealerLoading ? renderLoader() : renderTabContent()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  status: {
    color: Colors.full_white,
    textTransform: 'capitalize',
    fontSize: 15,
  },

  kyc: {
    marginTop: 0,
    marginBottom: 12,
    textAlign: 'center',
    fontSize: 16,
    fontFamily: Fonts.PoppinsSemiBold,
    fontWeight: '600',
    color: Colors.secondary_tint_bg_5,
  },
});

export default CashWsSubDealerKYC;
