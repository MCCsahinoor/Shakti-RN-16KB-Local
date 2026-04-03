import {Text, View} from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomStepper, {StepperPage} from '../../../components/CustomStepper';
import {useDispatch, useSelector} from 'react-redux';
import {useCallback, useEffect, useState} from 'react';
import BasicInformation from './Stages/BasicInformation';
import BankInformation from './Stages/BankInformation';
import {RootState} from '../../../store/rootReducer';
import IDInformation from './Stages/IDInformation';
import {AppDispatch} from '../../../store';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {SalesTeamRepository} from '../../../../infrastructure/repositories/SalesTeam/SalesTeamRepository';
import {GetSalesTeamDetailsListUseCase} from '../../../../domain/useCases/SalesTeam/SalesTeamDetailsList.UseCase';
import {ScrollView} from 'react-native-gesture-handler';
import {
  SalesTeamAccountTypeData,
  SalesTeamIdProofList,
} from '../../../../domain/entities/SalesTeam/SalesTeamDetailsData';
import {
  resetSalesTeamDetails,
  setSalesTeamDetails,
} from '../../../store/reducers/salesTeamDetailsSlice';
import {useFocusEffect} from '@react-navigation/native';
import React from 'react';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import {setSubDealerKyc} from '../../../store/reducers/subDealerKycSlice';

interface Props {
  accountType: SalesTeamAccountTypeData[];
  navigation: any;
}

const SalesDetailsTeamList: React.FC<any> = ({navigation, route}: any) => {
  const {dst_id} = route.params ?? '';
  const dispatch = useDispatch<AppDispatch>();
  const authRepository = new AuthRepository();
  const [salesTeam, setSalesTeam] = useState<any>([]);
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const salesTeamRepository = new SalesTeamRepository();
  const SalesTeamUseCase = new GetSalesTeamDetailsListUseCase(
    salesTeamRepository,
  );
  const allSalesTeamDetails = useSelector(
    (state: RootState) => state.salesTeamDetails,
  );

  const [idProofList, setIdProofList] = useState<SalesTeamIdProofList[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isSalesTeamLoading, setIsSalesTeamLoading] = useState(false);
  const [salesTeamFormData, setSalesTeamFormData] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      fetchSalesTeamDetailsList(dst_id);

      return () => {
        dispatch(resetSalesTeamDetails());
      };
    }, []),
  );

  const fetchSalesTeamDetailsList = async (dstId: string) => {
    try {
      setIsLoading(true);

      const params = {
        DstId: dstId || '',
      };
      const SalesTeamDetailsData = await SalesTeamUseCase.execute(params);

      setSalesTeamFormData(SalesTeamDetailsData);

      if (SalesTeamDetailsData) {
        const {SalesTeamBasicInformation, SalesTeamIdProofListData} =
          SalesTeamDetailsData;
        if (SalesTeamBasicInformation && SalesTeamBasicInformation.length > 0) {
          const salesTeamData = SalesTeamBasicInformation[0];
          const basicInfo = {
            person: salesTeamData.dst_staff_name || '',
            mobileNumber: salesTeamData.dstMobile || '',
            dob: salesTeamData.dstDob || '',
          };
          const bankInfo = {
            ifscCode: salesTeamData.dst_ifsc_code || '',
            bankName: salesTeamData.dstBankName || '',
            branchName: salesTeamData.dstBranchName || '',
            accountNo: salesTeamData.dstAccNo || '',
            confirmAccountNo: salesTeamData.dstAccNo || '',
            accountType: salesTeamData.dstAccType || '',
            image: salesTeamData.dstAccImgPath || '',
          };

          const idProofInfo =
            SalesTeamIdProofListData?.map((item: any) => ({
              docId: item.doc_id || '',
              docDesc: item.doc_desc || '',
              docNumber: item.std_doc_unique_no || '',
              image: item.doc_path || '',
              file: null,
            })) || [];

          dispatch(
            setSalesTeamDetails({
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
      setIsLoading(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    console.log('Component mounted on parent', allSalesTeamDetails);

    return () => {
      console.log('Component is being destroyed (unmounted)', salesTeam);
    };
  }, []);

  const renderTabContent = () => {
    if (!salesTeamFormData) return null;
    switch (allSalesTeamDetails.selectedTab) {
      case 'basicInformation':
        return <BasicInformation />;
      case 'bankInformation':
        return <BankInformation accountTypeData={salesTeamFormData || []} />;
      case 'idProof':
        return (
          <IDInformation
            idProofData={salesTeamFormData.SalesTeamIdProofListData || []}
            navigation={navigation}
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
    <>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Sales Team Details'}
        borderRadius={10}
        customComponents={
          <CustomStepper
            pageName={StepperPage.SalesTeamDetails}
            stepData={allSalesTeamDetails}
          />
        }
      />

      <View style={{flex: 1}}>
        {isLoading || isSalesTeamLoading ? renderLoader() : renderTabContent()}
      </View>
    </>
  );
};

export default SalesDetailsTeamList;
