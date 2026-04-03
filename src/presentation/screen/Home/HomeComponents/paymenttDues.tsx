import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import SectionHeader from '../../../components/Header/SectionHeader';
import CustomCards from '../../../components/CustomCards';
import PaymentDueShimmer from './loader/paymentdueShimmer';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import {IPaymentDuesCredentials} from '../../../../domain/repositories/IDashboardRepository';
import {PaymentPendingUseCase} from '../../../../domain/useCases/Dashboard/PaymentPending.useCase';
import {DashboardRepository} from '../../../../infrastructure/repositories/Dashboard/Dashboard.repository';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {Colors, Fonts} from '../../../theme/theme';
import {useQuery} from '@tanstack/react-query';
const dashboardRepo = new DashboardRepository();
const PaymentDuesUseCase = new PaymentPendingUseCase(dashboardRepo);
const {width} = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 3; // more spacing between compact cards
interface IPendingPaymentList {
  date: string;
  amount: string;
}
const DailyStatsCard = ({
  count,
  date,
  onViewMore,
}: {
  count: string;
  date: string;
  onViewMore?: () => void;
}) => {
  return (
    <CustomCards>
      <View style={styles.card}>
        <Text style={styles.countText}>{count}</Text>
        <Text style={styles.dateText}>On {date || '-'}</Text>
        <TouchableOpacity onPress={onViewMore} style={styles.button}>
          <Text style={styles.buttonText}>View More</Text>
        </TouchableOpacity>
      </View>
    </CustomCards>
  );
};

const PaymentDue = ({navigation}: any) => {
  const {isLoading, userDetails, fetchUserDetails} = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  // const [data, setData] = useState<IPendingPaymentList[]>([]);

  // const [isApiLoading, setIsApiLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  // useEffect(() => {
  //   if (userDetailsData && userDetailsData.default_dlr_code) {
  //     setIsApiLoading(true);
  //     getPaymentDues(userDetailsData.default_dlr_code);
  //   }
  // }, [userDetailsData]);

  // const getPaymentDues = async (dlr_code: string) => {
  //   try {
  //     const data: IPaymentDuesCredentials = {
  //       dealerCode: dlr_code,
  //     };
  //     const res = await PaymentDuesUseCase.execute(data);
  //     if (res) {
  //       console.log(res);
  //       setData(res.PendingPaymentListData);
  //     }
  //   } catch (error: any) {
  //     CommonToastModel('error', error.message, 5000);
  //     return null;
  //   } finally {
  //     setIsApiLoading(false);
  //   }
  // };

  const {data: paymentDuesDataAllList, isLoading: isApiLoading} = useQuery({
    queryKey: ['paymentDuesData', userDetailsData?.default_dlr_code],
    queryFn: async () => {
      if (!userDetailsData?.default_dlr_code) return null;
      const data: IPaymentDuesCredentials = {
        dealerCode: userDetailsData?.default_dlr_code,
      };
      return await PaymentDuesUseCase.execute(data);
    },
    enabled: !!userDetailsData?.default_dlr_code,
    gcTime: 24 * 60 * 60 * 1000, // Cache for 24 hours
    // gcTime: 5 * 60 * 1000, // Cache for 5 minutes
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3,
    throwOnError(error, query) {
      CommonToastModel('error', error.message, 5000);
      return true;
    },
  });

  const click = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.PaymentDueDetails,
    });
  };

  return (
    <>
      {isApiLoading ? (
        <PaymentDueShimmer />
      ) : (
        <>
          <SectionHeader title="Payment Dues (For Payment Discount)" />
          <View style={styles.container}>
            {paymentDuesDataAllList &&
              paymentDuesDataAllList.PendingPaymentListData &&
              paymentDuesDataAllList.PendingPaymentListData.length > 0 &&
              paymentDuesDataAllList.PendingPaymentListData.map(
                (item, index) => (
                  <DailyStatsCard
                    key={index}
                    count={item.amount}
                    date={item.date}
                    onViewMore={click}
                  />
                ),
              )}
          </View>
        </>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  card: {
    width: CARD_WIDTH,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  countText: {
    fontSize: 18,
    fontFamily: Fonts.RobotoBold,
    color: '#111827',
  },
  dateText: {
    fontSize: 12,
    color: '#374151',
    fontFamily: Fonts.PoppinsMedium,
    marginTop: 4,
  },
  button: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_3 + '50',
    backgroundColor: Colors.primary_shades_bg_3 + '20',
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  buttonText: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_dark_gray,
  },
});

export default PaymentDue;
