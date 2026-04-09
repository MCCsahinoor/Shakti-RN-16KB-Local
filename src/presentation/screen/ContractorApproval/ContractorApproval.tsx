import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

import CustomFilters, { IFilterItem } from '../../components/CustomFilters';
import CustomSwitchBox from '../../components/AllInputs/CustomSwitchBox';
import CustomPageHeader from '../../components/Header/CustomPageHeader';
import CustomButton from '../../components/AllInputs/CustomButtons';
import NoDataFound from '../../components/NoDataFound';
import PainterApprovalList from './components/painterApproval';
import PainterAcceptList from './components/painterAccept';
import PainterRejectList from './components/painterReject';
import PainterApprovalShimmerCard from './components/PainterApprovalShimmerCard';
import PainterApprovalHeaderShimmer from './components/PainterApprovalHeaderShimmer';
import PainterAcceptRejectShimmerCard from './components/PainterAcceptRejectShimmerCard';

import { RootState } from '../../store/rootReducer';
import { AppDispatch } from '../../store';
import { toggleFilter } from '../../store/reducers/filterSlice';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../store/reducers/alertSlice';
import { AuthRepository } from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { ContratorApprovalRepository } from '../../../infrastructure/repositories/Painters/ContrctorApproval/contrctorApprovalRepository';
import { GetContrctorApprovalUseCase } from '../../../domain/useCases/ContrctorApproval/contractorApproval.UseCase';
import { GetContrctorSubmitUseCase } from '../../../domain/useCases/ContrctorApproval/contractorSubmit.UseCase';
import { Colors, Fonts } from '../../theme/theme';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import { BulkInsertUpdateDealerPainterUseCase } from '../../../domain/useCases/ContrctorApproval/bulkinsertUpdateDealerPainter.Usecase';
import CustomSubmitModal from '../../components/CustomSubmitModal';

const ContractorApproval = ({ navigation, route }: any) => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('all');
  const [isApiCall, setIsApiCall] = useState(false);
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch<AppDispatch>();
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const contractorApprovalRepository = new ContratorApprovalRepository();
  const ApprovalContratorUseCase = new GetContrctorApprovalUseCase(
    contractorApprovalRepository,
  );
  const contractorSubmitUseCase = new GetContrctorSubmitUseCase(
    contractorApprovalRepository,
  );
  const bulkInsertUpdateDealerPainterUseCase =
    new BulkInsertUpdateDealerPainterUseCase(contractorApprovalRepository);
  const [painterDetailsData, setpainterDetailsData] = useState<any>(null);
  const [selectAllChecked, setSelectAllChecked] = useState(false);
  const [selectedContractors, setSelectedContractors] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'Y' | 'N'>('Y');
  useFocusEffect(
    useCallback(() => {
      setIsLoading(true);
      fetchContractorApproval();
      return () => {
        setIsApiCall(false);
        setpainterDetailsData(null);
        setSelectAllChecked(false);
        setSelectedContractors([]);
      };
    }, []),
  );

  const filterItems: IFilterItem[] = useMemo(
    () => [
      {
        id: 'status',
        width: 'full',
        component: (
          <CustomSwitchBox
            defaultTrue={false}
            onPress={(value: string) => {
              setIsLoading(true);
              setSelectedType(value);
              setSelectAllChecked(false);
              setSelectedContractors([]);
              fetchContractorApproval();
            }}
            boxheight={40}
            fontSize={13}
            disabled={false}
            options={[
              { title: 'ALL', value: 'all' },
              { title: 'ACCEPT', value: 'accept' },
              { title: 'REJECT', value: 'reject' },
            ]}
            selectedValue={selectedType}
          />
        ),
      },
    ],
    [selectedType],
  );

  const getCurrentTabContractors = () => {
    if (!painterDetailsData) {
      return [];
    }
    if (selectedType === 'all') {
      return painterDetailsData?.PendingData || [];
    }
    if (selectedType === 'accept') {
      return painterDetailsData?.ApprovedData || [];
    }
    if (selectedType === 'reject') {
      return painterDetailsData?.RejectData || [];
    }
    return [];
  };

  const hasRecordsForCurrentTab = (): boolean => {
    const current = getCurrentTabContractors();
    return current.length > 0;
  };

  const hasSelectedContractors = selectedContractors.length > 0;

  const handleSelectAllChange = (checked: boolean) => {
    const current = getCurrentTabContractors();
    setSelectAllChecked(checked);
    if (checked) {
      setSelectedContractors(current);
    } else {
      setSelectedContractors([]);
    }
  };

  const handleToggleContractor = (contractor: any) => {
    setSelectedContractors(prev => {
      const exists = prev.some(c => c.PainterCode === contractor.PainterCode);
      let updated: any[];
      if (exists) {
        updated = prev.filter(c => c.PainterCode !== contractor.PainterCode);
      } else {
        updated = [...prev, contractor];
      }

      const current = getCurrentTabContractors();
      const currentCodes = current.map((c: any) => c.PainterCode as string);
      const allSelected =
        currentCodes.length > 0 &&
        currentCodes.every((code: string) =>
          updated.some(c => c.PainterCode === code),
        );
      setSelectAllChecked(allSelected);

      return updated;
    });
  };

  const bulkApproveRejectCall = async (status: 'Y' | 'N') => {
    if (!hasSelectedContractors) {
      CommonToastModel(
        'error',
        `No contractors selected to ${status === 'Y' ? 'approve' : 'reject'}`,
        3000,
      );
      return;
    }

    const actionText = status === 'Y' ? 'approve' : 'reject';
    const count = selectedContractors.length;

    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: `Contractor ${status === 'Y' ? 'Approval' : 'Rejection'}`,
        subHeaderText: `Are you sure to ${actionText} ${count} contractor(s)?`,
        confirmActionButtonText: `Yes, ${actionText} all!`,
        skipButtonText: 'Cancel',
        allowSkip: true,
        iconName: status === 'Y' ? 'alert' : 'warning',
        onConfirm: async () => {
          dispatch(hideAlert());
          await executeBulkApproveReject(status);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const executeBulkApproveReject = async (status: 'Y' | 'N') => {
    try {
      setStatus(status);
      setIsSubmitting(true); 
      // Build array of all contractors to update
      const contractorData = selectedContractors.map(contractor => ({
        DlrCode: contractor.DlrCode,
        PainterCode: contractor.PainterCode,
        ApprovedYN: status,
        pType: painterDetailsData?.PendingData[0]?.p_type,
      }));

      // Make single bulk API call
      const response = await bulkInsertUpdateDealerPainterUseCase.execute(
        contractorData,
      );

      if (response.ValidUserYN === 'Y' && response.NoOfRecord > 0) {
        CommonToastModel('success', response.Msg, 3000);
        setSelectAllChecked(false);
        setSelectedContractors([]);
        await fetchContractorApproval();
      } else {
        CommonToastModel('error', response.Msg, 3000);
      }
    } catch (error) {
      console.log(error);
      CommonToastModel(
        'error',
        'Something went wrong while updating contractors',
        3000,
      );
    } finally {
      setIsSubmitting(false);
      dispatch(hideAlert());
    }
  };

  const fetchContractorApproval = async () => {
    try {
      // Clear data first to ensure loader shows
      setpainterDetailsData(null);
      setIsLoading(true);

      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const response = await ApprovalContratorUseCase.execute();

      // Deep clone to ensure all nested arrays get new references
      if (response) {
        setpainterDetailsData({
          PendingData: response.PendingData ? [...response.PendingData] : [],
          ApprovedData: response.ApprovedData ? [...response.ApprovedData] : [],
          RejectData: response.RejectData ? [...response.RejectData] : [],
          _timestamp: Date.now(), // Add timestamp to force re-renders
        });
      } else {
        setpainterDetailsData(null);
      }
    } catch (error) {
      console.log(error);
      setpainterDetailsData(null);
    } finally {
      setIsLoading(false);
    }
  }; 



  return (
    <View style={{ flex: 1 }}>
      <CustomPageHeader
        headerTitle={'Contractor Approval'}
        navigation={navigation}
        height={100}
      />

      <CustomFilters
        filterItems={filterItems}
        showLocalSearch={false}
        disableLocalSearch={true}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />

      {isLoading ? (
        <View style={{ padding: 10 }}>
          <PainterApprovalHeaderShimmer />

          {selectedType === 'all' &&
            [...Array(5)].map((_, index) => (
              <PainterApprovalShimmerCard key={index} />
            ))}
          {selectedType === 'accept' &&
            [...Array(5)].map((_, index) => (
              <PainterAcceptRejectShimmerCard key={index} />
            ))}
          {selectedType === 'reject' &&
            [...Array(5)].map((_, index) => (
              <PainterAcceptRejectShimmerCard key={index} />
            ))}
        </View>
      ) : (
        <React.Fragment>
          {selectedType === 'all' &&
            (painterDetailsData?.PendingData &&
              painterDetailsData.PendingData.length > 0 ? (
              <PainterApprovalList
                key={`pending-${painterDetailsData._timestamp || 'default'}`}
                item={painterDetailsData.PendingData}
                refetch={fetchContractorApproval}
                selectedContractors={selectedContractors}
                onToggleSelect={handleToggleContractor}
                selectAllChecked={selectAllChecked}
                onSelectAllChange={handleSelectAllChange}
                hasSelectedContractors={hasSelectedContractors}
                bulkApproveRejectCall={bulkApproveRejectCall}
                isApiCall={isApiCall}
                PType={painterDetailsData?.PendingData[0]?.p_type}
              />
            ) : (
              <NoDataFound isApiCall={true} />
            ))}

          {selectedType === 'accept' &&
            (painterDetailsData?.ApprovedData &&
              painterDetailsData.ApprovedData.length > 0 ? (
              <PainterAcceptList
                key={`approved-${painterDetailsData._timestamp || 'default'}`}
                item={painterDetailsData.ApprovedData}
                refetch={fetchContractorApproval}
                selectedContractors={selectedContractors}
                onToggleSelect={handleToggleContractor}
                selectAllChecked={selectAllChecked}
                onSelectAllChange={handleSelectAllChange}
                hasSelectedContractors={hasSelectedContractors}
                bulkApproveRejectCall={bulkApproveRejectCall}
                isApiCall={isApiCall}
                PType={painterDetailsData?.PendingData[0]?.p_type}
              />
            ) : (
              <NoDataFound isApiCall={true} />
            ))}

          {selectedType === 'reject' &&
            (painterDetailsData?.RejectData &&
              painterDetailsData.RejectData.length > 0 ? (
              <PainterRejectList
                key={`rejected-${painterDetailsData._timestamp || 'default'}`}
                item={painterDetailsData.RejectData}
                refetch={fetchContractorApproval}
                selectedContractors={selectedContractors}
                onToggleSelect={handleToggleContractor}
                selectAllChecked={selectAllChecked}
                onSelectAllChange={handleSelectAllChange}
                hasSelectedContractors={hasSelectedContractors}
                bulkApproveRejectCall={bulkApproveRejectCall}
                isApiCall={isApiCall}
              />
            ) : (
              <NoDataFound isApiCall={true} />
            ))}
        </React.Fragment>
      )}

      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title={`Contractor ${status === 'Y' ? 'Approval' : 'Rejection'}`}
        subtitle={`Please wait while we process your contractor ${status === 'Y' ? 'approval' : 'rejection'
          } request`}
      />
    </View>
  );
};

export default ContractorApproval;
