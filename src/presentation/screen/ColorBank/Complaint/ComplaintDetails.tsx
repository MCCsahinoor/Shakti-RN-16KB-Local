import React, { useCallback, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../../../theme/theme';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomFilters from '../../../components/CustomFilters';
import CustomSwitchBox from '../../../components/AllInputs/CustomSwitchBox';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../store/rootReducer';
import { AppDispatch } from '../../../store';
import { setFilter, toggleFilter } from '../../../store/reducers/filterSlice';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import CustomFlatList from '../../../components/CustomFlatList';
import ComplaintRepository from '../../../../infrastructure/repositories/Complaint/ComplaintRepository';
import { ComplaintCloseDetailsUseCase } from '../../../../domain/useCases/Complaint/ComplaintCloseDetailsUseCase';
import { useFocusEffect } from '@react-navigation/native';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {
  IGetComplaintCloseDetailsParams,
  IInsertCBComplaintRatingParams,
} from '../../../../domain/repositories/IComplaintRepository';
import { IComplaintCloseDetails } from '../../../../domain/entities/Complaint/ComplaintCloseDetails';
import ComplaintDetailsItem from '../Components/Complaint/ComplaintDetailsItem';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import ComplaintDetailsShimmer from '../Components/Complaint/ComplaintDetailsShimmer';
import { hideAlert } from '../../../store/reducers/alertSlice';
import { showAlertWithCallbacks } from '../../../store/reducers/alertSlice';
import { InsertCBComplaintRatingUseCase } from '../../../../domain/useCases/Complaint/InsertCBComplaintRatingUseCase';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import CustomSubmitModal from '../../../components/CustomSubmitModal';

interface ComplaintDetailsItemData {
  ComplaintId: string;
  amc_status: string;
  bk_booking_id: string;
  depot_name: string;
  dealer_name: string;
  cmp_defect_in: string;
  cmp_defect_type_txt: string;
  cmp_complaint_date: string;
  cmp_complaint_time: string;
  cmp_closed_date: string;
  cmp_closed_time: string;
  FeedbackRate: string;
  rate?: string;
}

const ComplaintDetails = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const complaintRepository = new ComplaintRepository();
  const complaintCloseDetailsUseCase = new ComplaintCloseDetailsUseCase(
    complaintRepository,
  );
  const insertCBComplaintRatingUseCase = new InsertCBComplaintRatingUseCase(
    complaintRepository,
  );
  const [isLoading, setIsLoading] = useState(true);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [complaintCloseDetailsList, setComplaintCloseDetailsList] = useState<
    IComplaintCloseDetails[]
  >([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(
    complaintCloseDetailsList,
    [
      'dealer_name',
      'bk_booking_id',
      'ComplaintId',
      'cmp_defect_in',
      'cmp_defect_type_txt',
    ],
    {
      itemsPerPage: 5,
      initialPage: 1,
    },
  );

  useFocusEffect(
    useCallback(() => {
      if (route?.params?.Complaint?.bk_booking_id) {
        getComplaintCloseDetails(route?.params?.Complaint?.bk_booking_id);
      }
      dispatch(setFilter({ isOpen: true }));
      return () => {
        resetSearch();
        resetLoadMore();
      };
    }, []),
  );

  const getComplaintCloseDetails = async (bookingId: string) => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IGetComplaintCloseDetailsParams = {
        dlrCode: userDetails.default_dlr_code,
        BookingID: bookingId,
      };
      const complaintCloseDetails = await complaintCloseDetailsUseCase.execute(
        params,
      );
      if (complaintCloseDetails.isValid) {
        setComplaintCloseDetailsList(
          complaintCloseDetails.result as IComplaintCloseDetails[],
        );
      }
    } catch (error) {
      console.log('Error fetching machine details:', error);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTrackPress = (item: IComplaintCloseDetails) => {
    navigation.navigate('MainStack', {
      screen: 'TrackComplaint',
      params: { Complaint: item },
    });
  };

  const handleRatingChange = (item: IComplaintCloseDetails) => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'RATING: ' + item.rate,
        subHeaderText: 'Are you sure you want to submit this rating?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          insertCBComplaintRating(item);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const insertCBComplaintRating = async (item: IComplaintCloseDetails) => {
    try {
      setIsSubmitting(true);
      const params: IInsertCBComplaintRatingParams = {
        complaintId: item.ComplaintId,
        bookingId: route?.params?.Complaint?.bk_booking_id,
        rating: item.rate || '',
      };

      const complaintRating = await insertCBComplaintRatingUseCase.execute(
        params,
      );
      if (complaintRating.ValidUserYN == 'Y') {
        if (complaintRating.NoOfRecord !== 0) {
          CommonToastModel(
            'success',
            complaintRating.Msg || 'Complaint rating submitted successfully',
            3000,
          );
          getComplaintCloseDetails(route?.params?.Complaint?.bk_booking_id);
        } else {
          CommonToastModel(
            'error',
            complaintRating.Msg || 'Failed to submit complaint rating',
            2000,
          );
        }
      }
    } catch (error) {
      console.log(error);
      dispatch(hideAlert());
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Complaint Details'}
        borderRadius={10}
      />
      <CustomFilters
        showOnlyLocalSearch={true}
        showLocalSearch={true}
        disableLocalSearch={complaintCloseDetailsList.length === 0}
        onSearch={handleSearch}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search"
        searchValue={searchQuery}
      />
      {isLoading ? (
        <View style={styles.shimmerContainer}>
          <ComplaintDetailsShimmer />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({ item }) => (
            <ComplaintDetailsItem
              item={item}
              onTrackPress={() => handleTrackPress(item)}
              onRatingChange={handleRatingChange}
            />
          )}
          keyExtractor={item => item.ComplaintId}
          contentContainerStyle={styles.listContainer}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          isApiCall={!isLoading}
          hasMore={hasMore}
          showShimmer={true}
          shimmerComponent={<ComplaintDetailsShimmer />}
          shimmerHeight={350}
          shimmerWidth="100%"
          shimmerBorderRadius={8}
          shimmerCount={1}
        />
      )}
      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title="Complaint Rating"
        subtitle="Please wait while we process your complaint rating request"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  listContainer: {
    padding: 10,
  },
  shimmerContainer: {
    marginHorizontal: 10,
    marginTop: 10,
  },
});

export default ComplaintDetails;
