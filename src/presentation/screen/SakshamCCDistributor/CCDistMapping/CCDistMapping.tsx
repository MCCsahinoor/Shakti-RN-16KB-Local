import { View, StyleSheet, Alert } from 'react-native';
import { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { IMappingGetListParams } from '../../../../domain/repositories/ICCDistDespatchHistoryRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { MappingGetListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/MappingGetListUseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { CCDistDespatchHistoryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistDespatchHistoryRepository';
import { CCDistMappingListItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistMappingListResponse.entities';
import { useFocusEffect } from '@react-navigation/native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import MappingListCard from '../Components/CCDistMapping/MappingListCard';
import CCDistMappingListShimmer from '../Components/CCDistMapping/CCDistMappingListShimmer';
import MappingFooter from '../Components/CCDistMapping/MappingFooter';
import { CCDistMappingRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistMappingRepository';
import { AppAccessUpdateUseCase } from '../../../../domain/useCases/SakshamCCDistributor/AppAccessUpdateUseCase';
import { SubDealerDeactivateUseCase } from '../../../../domain/useCases/SakshamCCDistributor/SubDealerDeactivateUseCase';
import { ResendCredentialsUseCase } from '../../../../domain/useCases/SakshamCCDistributor/ResendCredentialsUseCase';
import {
  ICCDistMappingAppAccessUpdateParams,
  ICCDistMappingResendCredentialsParams,
  ICCDistMappingSubDealerDeactivateParams,
} from '../../../../domain/repositories/ICCDistMappingRepository';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import { AppDispatch } from '../../../store';
import CustomSubmitModal from '../../../components/CustomSubmitModal';

const CCDistMapping = ({ navigation }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [isActivating, setIsActivating] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [isGivingAppAccess, setIsGivingAppAccess] = useState(false);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const ccDistDespatchHistoryRepository = new CCDistDespatchHistoryRepository();
  const mappingGetListUseCase = new MappingGetListUseCase(
    ccDistDespatchHistoryRepository,
  );
  const ccdistMappingRepository = new CCDistMappingRepository();
  const appAccessUpdateUseCase = new AppAccessUpdateUseCase(
    ccdistMappingRepository,
  );
  const resendCredentialsUseCase = new ResendCredentialsUseCase(
    ccdistMappingRepository,
  );
  const subDealerDeactivateUseCase = new SubDealerDeactivateUseCase(
    ccdistMappingRepository,
  );
  const [dealerList, setDealerList] = useState<CCDistMappingListItem[]>([]);

  const { loadMoreData, hasMore, loadMore, resetLoadMore } =
    useSearchAndLoadMore<CCDistMappingListItem>(dealerList, [], {
      itemsPerPage: 10,
      initialPage: 1,
    });

  useFocusEffect(
    useCallback(() => {
      GetMappedDealerList();
      return () => {
        setIsApiCall(false);
        setDealerList([]);
        resetLoadMore();
      };
    }, []),
  );

  const GetMappedDealerList = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const userDetails = getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IMappingGetListParams = {
        DealerCode: userDetails.default_dlr_code,
        Keyword: '',
      };
      const res = await mappingGetListUseCase.execute(params);
      if (res && res.MappingList) {
        setDealerList(res.MappingList);
      }
    } catch (error) {
      console.log('Error fetching dealer list:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const goToMappingEntry = (
    sd_id: string,
    item?: CCDistMappingListItem | null,
  ) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CCDistMappingEntry,
      params: {
        sd_id: sd_id,
        item: item,
      },
    });
  };

  const giveAppAccessAPI = async (sd_id: string) => {
    try {
      setIsGivingAppAccess(true);
      const params: ICCDistMappingAppAccessUpdateParams = {
        Id: sd_id,
      };
      const res = await appAccessUpdateUseCase.execute(params);
      if (res && res.ValidUserYN === 'Y') {
        if (res.NoOfRecord > 0) {
          CommonToastModel('success', res.Msg || 'App access updated', 3000);
          GetMappedDealerList();
        } else {
          CommonToastModel('error', res.Msg || 'App access not updated', 2000);
        }
      } else {
        CommonToastModel('error', res.Msg || 'Invalid user', 2000);
      }
      setIsGivingAppAccess(false);
      dispatch(hideAlert());
    } catch (error) {
      setIsGivingAppAccess(false);
      dispatch(hideAlert());
      console.log('error', error);
    } finally {
      setIsGivingAppAccess(false);
      dispatch(hideAlert());
    }
  };

  const giveAppAccess = async (sd_id: string) => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'App Access',
        subHeaderText: 'Are you sure you want to give app access?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          giveAppAccessAPI(sd_id);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const resendCredAPI = async (sd_id: string) => {
    try {
      setIsResending(true);
      const params: ICCDistMappingResendCredentialsParams = {
        Id: sd_id,
      };
      const res = await resendCredentialsUseCase.execute(params);
      if (res && res.ValidUserYN === 'Y') {
        if (res.NoOfRecord > 0) {
          CommonToastModel('success', res.Msg || 'Credentials resent', 3000);
          GetMappedDealerList();
        } else {
          CommonToastModel('error', res.Msg || 'Credentials not resent', 2000);
        }
      } else {
        CommonToastModel('error', res.Msg || 'Invalid user', 2000);
      }
      setIsResending(false);
      dispatch(hideAlert());
    } catch (error) {
      setIsResending(false);
      dispatch(hideAlert());
      console.log('error', error);
    } finally {
      setIsResending(false);
      dispatch(hideAlert());
    }
  };

  const resendCred = async (sd_id: string) => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Resend Credentials',
        subHeaderText: 'Are you sure you want to resend credentials?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          resendCredAPI(sd_id);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const activeDeactiveUserAPI = async (sd_id: string, status: string) => {
    try {
      setIsActivating(true);
      const params: ICCDistMappingSubDealerDeactivateParams = {
        sd_id: sd_id,
        active_yn: status,
      };
      const res = await subDealerDeactivateUseCase.execute(params);
      if (res && res.ValidUserYN === 'Y') {
        if (res.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            res.Msg || `${status === 'Y' ? 'Activated' : 'Deactivated'}`,
            3000,
          );
          GetMappedDealerList();
        } else {
          CommonToastModel(
            'error',
            res.Msg ||
            `${status === 'Y' ? 'Activation' : 'Deactivation'} failed`,
            2000,
          );
        }
      } else {
        CommonToastModel('error', res.Msg || 'Invalid user', 2000);
      }
      setIsActivating(false);
      dispatch(hideAlert());
    } catch (error) {
      setIsActivating(false);
      dispatch(hideAlert());
      console.log('error', error);
    } finally {
      setIsActivating(false);
      dispatch(hideAlert());
    }
  };

  const activeDeactiveUser = async (sd_id: string, status: string) => {
    const actionText = status === 'Y' ? 'activate' : 'deactivate';
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'User Status',
        subHeaderText: `Are you sure you want to ${actionText} this user?`,
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          activeDeactiveUserAPI(sd_id, status);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Mapping List'}
        borderRadius={10}
      />
      {isLoading ? (
        <CustomShimmerEffect
          count={3}
          height={100}
          width="100%"
          borderRadius={10}
          customComponent={<CCDistMappingListShimmer />}
        />
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({ item }) => (
            <MappingListCard
              item={item}
              onPress={goToMappingEntry}
              onAppAccess={giveAppAccess}
              onResendCred={resendCred}
              onActivate={activeDeactiveUser}
            />
          )}
          keyExtractor={item => item.sd_id.toString()}
          onEndReached={loadMore}
          hasMore={hasMore}
          isApiCall={isApiCall}
          contentContainerStyle={{ paddingBottom: 80 }}
          showShimmer={true}
          shimmerCount={1}
          shimmerHeight={100}
          shimmerWidth="100%"
          shimmerBorderRadius={10}
          shimmerComponent={<CCDistMappingListShimmer />}
        />
      )}
      {/* {dealerList.length > 0 && ( */}
      <MappingFooter onPress={() => goToMappingEntry('0', null)} />
      {/* )} */}
      <CustomSubmitModal
        visible={isGivingAppAccess || isResending || isActivating}
        onRequestClose={() => {
          setIsGivingAppAccess(false);
          setIsResending(false);
          setIsActivating(false);
        }}
        title="Please wait"
        subtitle="Please wait while we process your request"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: { flex: 1 },
});

export default CCDistMapping;
