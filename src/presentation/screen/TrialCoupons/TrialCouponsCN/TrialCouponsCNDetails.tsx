import {Text, View} from 'react-native';
import {useCallback, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import {StyleSheet} from 'react-native';
import {AppDispatch} from '../../../store';
import {CNListData} from '../../../../domain/entities/TrialCoupons/TrialCouponsCN/CNListData';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {TrialCouponsRepository} from '../../../../infrastructure/repositories/TrialCoupons/TrialCouponsRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {setFilter} from '../../../store/reducers/filterSlice';
import {I_CN_Details_Request} from '../../../../domain/repositories/ITrialCoupons';
import TrialCouponsCNDetailsShimmer from '../Components/TrialCouponsCNDetailsShimmer';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomCards from '../../../components/CustomCards';
import {Colors, Fonts} from '../../../theme/theme';
import {formatIndianCurrency} from '../../../utils/formatIndianCurrency';
import {CNDetailsUseCase} from '../../../../domain/useCases/TrialCoupons/CNDetails.UseCase';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import Icon from 'react-native-vector-icons/FontAwesome5';

const TrialCouponsCNDetails: React.FC<any> = ({navigation, route}: any) => {
  const cNId: any = route?.params?.cNId;
  const fromDate: string = route?.params?.fromDate;
  const toDate: string = route?.params?.toDate;

  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(true);
  const [cNDetails, setcNDetails] = useState<CNListData[]>([]);
  const [isApiCall, setIsApiCall] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const {setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore} =
    useSearchAndLoadMore(cNDetails, ['doc_ref_no', 'cn_id'], {
      itemsPerPage: 10,
      initialPage: 1,
    });

  const authRepository = new AuthRepository();
  const cNListRepository = new TrialCouponsRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const cNDetailsUseCase = new CNDetailsUseCase(cNListRepository);

  useFocusEffect(
    useCallback(() => {
      GetCNDetails();
      dispatch(setFilter({isOpen: true}));
      return () => {
        setIsApiCall(false);
        setcNDetails([]);
        resetLoadMore();
      };
    }, [selectedDate]),
  );

  const GetCNDetails = async () => {
    setIsLoading(true);
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      setIsApiCall(true);
      const params: I_CN_Details_Request = {
        Dlr_Code: userDetails.default_dlr_code,
        cn_id: cNId,
      };
      const cNList = await cNDetailsUseCase.execute(params);
      setcNDetails(cNList.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        headerTitle={'Trial Coupons CN Details'}
        navigation={navigation}
        height={100}
      />
      <View style={styles.headerContainer}>
        <View style={styles.dateRangeCard}>
          <View style={styles.dateBlock}>
            <Icon
              name="calendar-alt"
              size={16}
              color={Colors.primary_shades_bg_3}
            />
            <Text style={styles.dateLabelValue}>From: {fromDate}</Text>
          </View>
          <View style={styles.dateDivider}>
            <View style={styles.verticalLine} />
          </View>
          <View style={styles.dateBlock}>
            <Icon
              name="calendar-alt"
              size={16}
              color={Colors.primary_shades_bg_3}
            />
            <Text style={styles.dateLabelValue}>To: {toDate}</Text>
          </View>
        </View>
      </View>
      {isLoading ? (
        <View style={{marginHorizontal: 10, marginTop: 10}}>
          <CustomShimmerEffect
            count={9}
            customComponent={<TrialCouponsCNDetailsShimmer />}
            height={50}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({item}) => (
            <View style={{marginBottom: 10}}>
              <CustomCards>
                <View style={styles.cardContent}>
                  <View>
                    <View
                      style={{display: 'flex', flexDirection: 'row', gap: 4}}>
                      <View style={{marginTop: 2}}>
                        <Icon
                          name="calendar-alt"
                          size={14}
                          color={Colors.primary_shades_bg_9}
                        />
                      </View>
                      <Text style={styles.value}>{item.PaymentDate}</Text>
                    </View>
                  </View>
                  <Text style={styles.amount}>
                    ₹{formatIndianCurrency(item.Amt)}
                  </Text>
                </View>
              </CustomCards>
            </View>
          )}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          isApiCall={isApiCall}
          showShimmer={true}
          shimmerComponent={<TrialCouponsCNDetailsShimmer />}
          shimmerHeight={50}
          shimmerWidth="100%"
          shimmerBorderRadius={8}
          shimmerCount={1}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          hasMore={hasMore}
        />
      )}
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
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  cardTextContainer: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: Colors.color_dark_gray,
    marginBottom: 4,
    fontFamily: Fonts.PoppinsMedium,
  },
  value: {
    fontSize: 14,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
  },
  amount: {
    fontSize: 14,
    color: Colors.GreenColor,
    fontFamily: Fonts.PoppinsMedium,
    paddingTop: 2,
  },
  iconButton: {
    marginLeft: 12,
    padding: 5,
    borderRadius: 50,
    backgroundColor: '#f0f4ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContainer: {
    marginBottom: 0,
    alignItems: 'center',
    marginTop: 15,
  },
  dateRangeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f6fa',
    borderRadius: 28,
    paddingVertical: 5,
    paddingHorizontal: 11,
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_3,
    shadowColor: Colors.primary_shades_bg_3,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    marginHorizontal: 12,
    marginBottom: 8,
    alignSelf: 'stretch',
  },
  dateBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: 0,
    paddingVertical: 0,
    paddingHorizontal: 0,
    shadowColor: 'transparent',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  dateDivider: {
    marginHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verticalLine: {
    width: 1.5,
    height: 28,
    backgroundColor: Colors.primary_shades_bg_3,
    borderRadius: 1,
    opacity: 0.5,
  },
  dateLabelValue: {
    fontSize: 13,
    color: Colors.primary_shades_bg,
    fontFamily: Fonts.PoppinsSemiBold,
    marginLeft: 8,
  },
});

export default TrialCouponsCNDetails;
