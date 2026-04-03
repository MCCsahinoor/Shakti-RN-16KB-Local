import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import SectionHeader from '../../../components/Header/SectionHeader';
import CustomBasicDropdown from '../../../components/CustomBasicDropdown';
import CustomSwitchBox from '../../../components/AllInputs/CustomSwitchBox';
import {center} from '@shopify/react-native-skia';
import TransactionCardsShimmer from './loader/TransactionCardsShimmer';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import {ITransactionSummaryCredentials} from '../../../../domain/repositories/IDashboardRepository';
import {DashboardRepository} from '../../../../infrastructure/repositories/Dashboard/Dashboard.repository';
import {TransactionSummaryUseCase} from '../../../../domain/useCases/Dashboard/TransactionSummary.useCase';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {Fonts} from '../../../theme/theme';
import {homeStyles} from '../HomeStyle/Home.Style';
import {useQuery} from '@tanstack/react-query';

const {width} = Dimensions.get('window');
const CARD_WIDTH = (width - 32) / 2; // 16px margin on both sides

const dashboardRepo = new DashboardRepository();
const TransactionUseCase = new TransactionSummaryUseCase(dashboardRepo);

const options = [
  {value: 'mtd', label: 'MTD'},
  {value: 'ytd', label: 'YTD'},
  {value: 'today', label: 'Today'},
];
const cardColors = [
  '#6366F1', // Invoice - Blue
  '#1D4ED8', // Credit Notes (Scheme) - Dark Blue
  '#2563EB', // Credit Notes (Other) - Royal Blue
  '#3B82F6', // Debit Notes - Sky Blue
  '#3B82F6', // Payments - Cyan Blue
  '#6366F1', // Cheque Bounces - Teal Blue
];

// Utility: Generate a second gradient color by adjusting brightness
const getGradientPair = (baseColor: string): string[] => {
  const lighten = (color: string, percent: number): string => {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min(255, (num >> 16) + amt);
    const G = Math.min(255, ((num >> 8) & 0x00ff) + amt);
    const B = Math.min(255, (num & 0x0000ff) + amt);
    return `#${((R << 16) | (G << 8) | B).toString(16).padStart(6, '0')}`;
  };

  return [lighten(baseColor, 20), baseColor];
};
const TransactionCards = ({navigation}: any) => {
  const {isLoading, userDetails, fetchUserDetails} = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  // const [isApiLoading, setIsApiLoading] = useState<boolean>(false);
  const [mtdData, setMtdData] = useState<{value: string; label: string}[]>([]);
  const [ytdData, setYtdData] = useState<{value: string; label: string}[]>([]);
  const [todayData, setTodayData] = useState<{value: string; label: string}[]>(
    [],
  );
  const click = (label: string) => {
    if (label === 'Invoice') {
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.CommonDashboardDetailsPage,
        params: {
          pageName: 'LastInvoice',
        },
      });
    } else if (label === 'Credit Notes (Scheme)') {
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.CommonDashboardDetailsPage,
        params: {
          pageName: 'CreditNotesSchemeDetails',
        },
      });
    } else if (label === 'Credit Notes (Other)') {
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.CommonDashboardDetailsPage,
        params: {
          pageName: 'CreditNotesDetails',
        },
      });
    } else if (label === 'Debit Notes') {
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.CommonDashboardDetailsPage,
        params: {
          pageName: 'DebitNotesDetail',
        },
      });
    } else if (label === 'Payments') {
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.CommonDashboardDetailsPage,
        params: {
          pageName: 'Payment',
        },
      });
    } else if (label === 'Cheque Bounces') {
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.CommonDashboardDetailsPage,
        params: {
          pageName: 'ChequeBounces',
        },
      });
    }
  };

  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  // useEffect(() => {
  //   if (userDetailsData && userDetailsData.default_dlr_code) {
  //     setIsApiLoading(true);
  //     getTransactionSummary(userDetailsData.default_dlr_code);
  //   }
  // }, [userDetailsData]);

  // const getTransactionSummary = async (dlr_code: string) => {
  //   try {
  //     const data: ITransactionSummaryCredentials = {
  //       dealerCode: dlr_code,
  //     };
  //     const res = await TransactionUseCase.execute(data);
  //     if (res) {
  //       console.log(res);
  //       setMtdData(formatTransactionData(res.MTD_Data));
  //       setYtdData(formatTransactionData(res.YTD_Data));
  //       setTodayData(formatTransactionData(res.TODAY_Data));
  //       // setData(res.PendingPaymentListData);
  //     }
  //   } catch (error: any) {
  //     CommonToastModel('error', error.message, 5000);
  //     return null;
  //   } finally {
  //     setIsApiLoading(false);
  //   }
  // };
  const {data: transactionSummaryDataAll, isLoading: isApiLoading} = useQuery({
    queryKey: ['transactionSummary', userDetailsData?.default_dlr_code],
    queryFn: async () => {
      if (!userDetailsData?.default_dlr_code) return null;
      const data: ITransactionSummaryCredentials = {
        dealerCode: userDetailsData?.default_dlr_code,
      };
      const res = await TransactionUseCase.execute(data);
      if (res) {
        return {
          MTD_Data: formatTransactionData(res.MTD_Data),
          YTD_Data: formatTransactionData(res.YTD_Data),
          TODAY_Data: formatTransactionData(res.TODAY_Data),
        };
        // console.log(res);
        // setMtdData(formatTransactionData(res.MTD_Data));
        // setYtdData(formatTransactionData(res.YTD_Data));
        // setTodayData(formatTransactionData(res.TODAY_Data));
      }
      return null;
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

  const formatTransactionData = (data: any) => {
    return [
      {value: data.invoiceAmount, label: 'Invoice'},
      {value: data.creditNoteSchemeAmount, label: 'Credit Notes (Scheme)'},
      {value: data.creditNoteOtherAmount, label: 'Credit Notes (Other)'},
      {value: data.debitNoteAmount, label: 'Debit Notes'},
      {value: data.paymentAmount, label: 'Payments'},
      {value: data.chequeBounceAmount, label: 'Cheque Bounces'},
    ];
  };

  // Dynamic card values per tab
  const getCardData = (type: string) => {
    switch (type) {
      case 'YTD':
        return transactionSummaryDataAll?.YTD_Data;
      case 'TODAY':
        return transactionSummaryDataAll?.TODAY_Data;
      default: // MTD
        return transactionSummaryDataAll?.MTD_Data;
    }
  };

  const [selectedSwitchValue, setSelectedSwitchValue] = useState('MTD');

  return (
    <>
      {isApiLoading ? (
        <TransactionCardsShimmer />
      ) : (
        <>
          <SectionHeader title="Transaction Summary" />
          <View style={homeStyles.transactionSummaryContainer}>
            <CustomSwitchBox
              defaultTrue={false}
              onPress={value => {
                setSelectedSwitchValue(value);
                // onSwitchChange?.(value);
              }}
              boxheight={40}
              fontSize={14}
              disabled={false}
              options={[
                {title: 'MTD', value: 'MTD'},
                {title: 'YTD', value: 'YTD'},
                {title: 'TODAY', value: 'TODAY'},
              ]}
              selectedValue={selectedSwitchValue} //  selectedValue={selectedSwitchValue}
            />
          </View>
          <View style={homeStyles.transactionSummaryCardsContainer}>
            {(() => {
              const cardData = getCardData(selectedSwitchValue || 'MTD');
              return cardData && cardData.length > 0
                ? cardData.map((card, index) => (
                    <LinearGradient
                      key={index}
                      colors={getGradientPair(cardColors[index % 6])}
                      start={{x: 0, y: 0}}
                      end={{x: 1, y: 1}}
                      style={[
                        homeStyles.transactionSummaryCard,
                        {width: CARD_WIDTH},
                      ]}>
                      <View
                        style={{
                          padding: 10,
                        }}>
                        <View>
                          <Text style={homeStyles.transactionSummaryValue}>
                            ₹{card.value}
                          </Text>
                          <Text style={homeStyles.transactionSummaryLabel}>
                            {card.label}
                          </Text>
                        </View>
                        <TouchableOpacity
                          activeOpacity={0.8}
                          style={homeStyles.transactionSummaryButton}
                          onPress={() => click(card.label)}>
                          <Text style={homeStyles.transactionSummaryButtonText}>
                            VIEW MORE
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </LinearGradient>
                  ))
                : null;
            })()}
          </View>
        </>
      )}
    </>
  );
};

export default TransactionCards;
