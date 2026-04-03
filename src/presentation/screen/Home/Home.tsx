import React, { use, useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  Animated,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Text,
  Pressable,
} from 'react-native';
import { Colors } from '../../theme/theme';
import { AccountStatus } from './HomeComponents/accountStatus';
import HeaderGroup from '../../components/Header/HeaderGroup';
import AccountIndicator from './HomeComponents/accountIndicator';
import { AccountTwoIndicator } from './HomeComponents/accounttwoIndicator';
import QuickLinks from './HomeComponents/QuickLinks';
import QuickPendingActions from './HomeComponents/QuickPendingActions';
import { Sales } from './HomeComponents/Sales';
import { OutStanding } from './HomeComponents/OutStanding';
import { OrdersThroughApp } from './HomeComponents/OrdersThroughApp';
import { HomeInvoices } from './HomeComponents/HomeInvoices';
import { HomeCreditNotes } from './HomeComponents/HomeCreditNotes';
import { HomeDebitNotes } from './HomeComponents/HomeDebitNotes';
import { HomeChequeBounces } from './HomeComponents/HomeChequeBounces';
import { HomePayment } from './HomeComponents/HomePayment';
import HomeBottomFooter from '../../components/HomeBottomFooter';
import LinearGradient from 'react-native-linear-gradient';
import { useUserDetails } from '../../hooks/userDetailsHooks';
import { DashboardRepository } from '../../../infrastructure/repositories/Dashboard/Dashboard.repository';
import { AccountStatusUseCase } from '../../../domain/useCases/Dashboard/AccountStatus.useCase';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import {
  IAccountStatusCredentials,
  IAccountStatusData,
  IApplicableDealerGstCnCredentials,
  IApplicableDealerGstCnDataResponse,
  IPayUOnboardingURLCredentials,
} from '../../../domain/repositories/IDashboardRepository';
import { OutstandingUseCase } from '../../../domain/useCases/Outstanding/Outstanding.useCase';
import { OutStandingRepository } from '../../../infrastructure/repositories/UnpainAmount/UnpainAmount.repository';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';
import { TopFiveDataUseCase } from '../../../domain/useCases/Dashboard/TopFiveData';
import TransactionCards from './HomeComponents/TransactionSummary';
import PaymentDue from './HomeComponents/paymenttDues';
import { EliteCircleRepository } from '../../../infrastructure/repositories/EliteCircle/EliteCircle.repository';
import { EliteCircleDlrUseCase } from '../../../domain/useCases/EliteCircle/EliteCircleDlr.useCase';
import { useEliteCircle } from '../../context/EliteCircleContext';
import CustomAlert from './HomeComponents/Common/CustomAlert';
import moment from 'moment';
import { ApplicableDealerGstCnUseCase } from '../../../domain/useCases/Dashboard/ApplicableDealerGstCn.useCase';
import GstAcceptance from './HomeComponents/gstAccepentance';
import { ApplicableDealerGstScheme } from '../../../domain/entities/Dashboard/ApplicableDealerGstScheme.entities';
import { ApplicableDealerGstInfo } from '../../../domain/entities/Dashboard/ApplicableDealerGstInfo.entities';
import HomeBannerSlider from './HomeComponents/Common/HomeBannerSlider';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import QuickErrorTest from '../../components/QuickErrorTest';
import {
  I_DailyInvoiceMail,
  I_DailyInvoiceMailFinalResponse,
} from '../../../domain/repositories/IAuthRepository';
import { DailyInvoiceMailDetails } from '../../../domain/useCases/auth/DailyInvoiceMail/DailyInvoiceMailDetails';
import { AuthRepository } from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import EmailSenderForModel from './HomeComponents/emailSenderForModel';
import { DailyInvoiceMailEntities } from '../../../domain/entities/Auth/DailyInvoiceMai';
import { Hours24CheckRepository, HOURS_24_KEYS } from '../../../infrastructure/repositories/24HoursCheck/24HoursCheck.repositories';
import { SetApiCallTimeUseCase } from '../../../domain/useCases/24HoursCheck/SetApiCallTime.useCase';
import { ShouldCallApiUseCase } from '../../../domain/useCases/24HoursCheck/ShouldCallApi.useCase';
import { IOutStandingSlabWiseListResponse } from '../../../domain/repositories/IOutStandingRepository';
import {
  ITopFiveInvoiceProps,
  TopFiveInvoice,
} from '../../../domain/entities/Dashboard/TopFiveInvoice.entities';
import {
  ITopFiveTableDataProps,
  TopFiveOrderThroughApp,
} from '../../../domain/entities/Dashboard/TopFiveOrderThroughApp.entities';
import {
  ITopFiveCreditNoteProps,
  TopFiveCreditNote,
} from '../../../domain/entities/Dashboard/TopFiveCreditNote.entities';
import {
  ITopFiveDebitNoteProps,
  TopFiveDebitNote,
} from '../../../domain/entities/Dashboard/TopFiveDebitNote.entities';
import {
  ITopFiveChequeBounceProps,
  TopFiveChequeBounce,
} from '../../../domain/entities/Dashboard/TopFiveChequeBounce.entities';
import {
  IPayment,
  TopFivePayment,
} from '../../../domain/entities/Dashboard/TopFivePayment.entities';
import { isRetailerUserGroup } from '../../utils/userGroupUtils';
import { homeStyles } from './HomeStyle/Home.Style';
import FeedbackModel from './HomeComponents/FeedbackModel';
import { DealerFeedbackRepository } from '../../../infrastructure/repositories/DealerFeedback/DealerFeedbackRepository';
import { CheckFeedbackMonthsGapUseCase } from '../../../domain/useCases/DealerFeedback/CheckFeedbackMonthsGap';
import { CheckFeedbackMonthsGapRequest } from '../../../infrastructure/repositories/DealerFeedback/DealerFeedbackRepository.interface';
import { COMMON_APP_ROUTE_NAME } from '../../routes/CommonAppRoutes';
import CustomFullPageModal from '../../components/CustomFullPageModal';
import VirtualIDHTMLBind from './HomeComponents/VirtualIDHTMLBind';
import PayUOnboarding from './HomeComponents/PayUOnboarding';
import { PayUOnboardingURLUseCase } from '../../../domain/useCases/Dashboard/PayUOnboardingURL.UseCase';
import { useFocusEffect } from '@react-navigation/native';

export interface IGstAcceptanceData {
  months: string;
  years: number;
  monthNumbers: number;
  Value: ApplicableDealerGstScheme[];
  info: ApplicableDealerGstInfo | null;
}

const bannerData = [
  {
    id: '1',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_1.jpg',
  },
  {
    id: '2',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_2.jpg',
  },
  {
    id: '3',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_7.jpg',
  },
  {
    id: '4',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_8.jpg',
  },
  {
    id: '5',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_9.jpg',
  },
  {
    id: '6',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_3.jpg',
  },
  {
    id: '7',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_4.jpg',
  },
  {
    id: '8',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_5.jpg',
  },
];

const accountStatusUseCase = new AccountStatusUseCase(
  new DashboardRepository(),
);
const OutstandingSlabWiseListUseCase = new OutstandingUseCase(
  new OutStandingRepository(),
);
const TopFiveData = new TopFiveDataUseCase(new DashboardRepository());
const ECRepository = new EliteCircleRepository();
const EliteCircleDlrData = new EliteCircleDlrUseCase(ECRepository);
const hours24 = new Hours24CheckRepository();
const setApiCallTimeUseCase = new SetApiCallTimeUseCase(hours24);
const shouldCallApiUseCase = new ShouldCallApiUseCase(hours24);

const hours24VirtualID = new Hours24CheckRepository(HOURS_24_KEYS.VirtualIDModal);
const setVirtualIDModalTimeUseCase = new SetApiCallTimeUseCase(hours24VirtualID);
const shouldShowVirtualIDModalUseCase = new ShouldCallApiUseCase(hours24VirtualID);

const HomeScreen: React.FC = ({ navigation }: any) => {
  const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
  const queryClient = useQueryClient();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  // const [accountOutStandingLoading, setOutStandingLoading] = useState<boolean>(false);
  // const [outStandingData, setOutStandingData] = useState<any>(null);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  // Use the EliteCircle context
  const { eCApplicableGoldOrNot, setECApplicableGoldOrNot } = useEliteCircle();
  // TOP FIVE TABLE DATA API CALL
  // const [topFiveOrderThroughApp, setTopFiveOrderThroughApp] = useState<any>([]);
  // const [topFiveInvoice, setTopFiveInvoice] = useState<any>([]);
  // const [topFiveCreditNotes, setTopFiveCreditNotes] = useState<any>([]);
  // const [topFiveDebitNotes, setTopFiveDebitNotes] = useState<any>([]);
  // const [topFiveChequeBounces, setTopFiveChequeBounces] = useState<any>([]);
  // const [topFivePayment, setTopFivePayment] = useState<any>([]);
  const [gstData, setGstData] = useState<IGstAcceptanceData | null>(null);
  const ApplicableDealerGstCn = new ApplicableDealerGstCnUseCase(
    new DashboardRepository(),
  );
  // Scroll-based footer visibility state
  const [isScrolling, setIsScrolling] = useState(false);
  // const [isTopFiveLoading, setIsTopFiveLoading] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(
    null,
  );
  const [isFooterVisible, setIsFooterVisible] = useState(true);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const footerAnimation = useRef(new Animated.Value(1)).current;
  const authRepository = new AuthRepository();
  const dailyInvoiceMailDetails = new DailyInvoiceMailDetails(authRepository);
  const [mailChangeNote, setMailChangeNote] =
    useState<DailyInvoiceMailEntities | null>(null);
  // const [canAddFeedback, setCanAddFeedback] = useState(false);
  const repo = new DealerFeedbackRepository()
  const checkFeedbackMonthsGapUseCase = new CheckFeedbackMonthsGapUseCase(repo)
  const [virtualIDModalVisible, setVirtualIDModalVisible] = useState(false);
  const [virtualIDText, setVirtualIDText] = useState('');
  const payUOnboardingURLUseCase = new PayUOnboardingURLUseCase(
    new DashboardRepository(),
  );
  const [payUOnboardingData, setPayUOnboardingData] = useState<any>(null);


  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      // setIsTopFiveLoading(true);
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  useEffect(() => {
    // setAccountStatusLoading(true);
    if (userDetailsData) {
      // getAccountStatus(userDetailsData.default_dlr_code); // ACCOUNT STATUS API CALL
      // TopFiveTableData(userDetailsData.default_dlr_code); // TOP FIVE TABLE DATA API CALL
      getEliteCircleDlr(userDetailsData.default_dlr_code);
      GetApplicableDealerGstCn(userDetailsData.default_dlr_code); //GST ACCEPTANCE API CALL
      twentyFourHoursCheck();
      getPayUOnboardingURL(userDetailsData?.dealerCode);
      // fetchEligibility(userDetailsData.default_dlr_code);
      // getOutStandingSlabWiseList();
      getPayUOnboardingURL(userDetailsData?.dealerCode);
    }
  }, [userDetailsData]);

  // TWENTY FOUR HOURS CHECK API CALL (DATA NOT CACHED FOR 24 HOURS)
  const twentyFourHoursCheck = async () => {
    const shouldCallApi = await shouldCallApiUseCase.execute();
    if (shouldCallApi) {
      getDailyInvoiceMailDetails(userDetailsData.default_dlr_code); // DAILY INVOICE MAIL API CALL
    }
  };

  // ===== ACCOUNT STATUS API CALL (START)=====
  // const getAccountStatus = async (dlr_code: string) => {
  //   try {
  //     const data: IAccountStatusCredentials = {
  //       dealerCode: dlr_code,
  //     };
  //     return await accountStatusUseCase.execute(data);
  //     // setAccountStatusData(details);
  //   } catch (error: any) {
  //     CommonToastModel('error', error.message, 5000);
  //   } finally {
  //     // setAccountStatusLoading(false);
  //   }
  // };
  const { data: accountStatusData, isLoading: accountStatusLoading, isFetching: isAccountStatusFetching } = useQuery({
    queryKey: ['accountStatus', userDetailsData?.default_dlr_code],
    queryFn: async () => {
      if (!userDetailsData?.default_dlr_code) return null;
      const data: IAccountStatusCredentials = {
        dealerCode: userDetailsData?.default_dlr_code,
      };
      return await accountStatusUseCase.execute(data);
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

  useEffect(() => {
    const checkVirtualIDModal = async () => {
      if (!accountStatusData?.Vid_text) {
        setVirtualIDModalVisible(false);
        setVirtualIDText('');
        return;
      }
      const shouldShow = await shouldShowVirtualIDModalUseCase.execute();
      if (shouldShow) {
        setVirtualIDText(accountStatusData.Vid_text);
        setVirtualIDModalVisible(true);
        setVirtualIDModalTimeUseCase.execute();
      } else {
        setVirtualIDModalVisible(false);
        setVirtualIDText('');
      }
    };
    checkVirtualIDModal();
  }, [accountStatusData]);

  const modifiedAccountStatusData = (mainData: any) => {
    if (mainData) {
      const tempData = {
        AC_status: mainData.A_c_status,
        Credit_limit: mainData.credit_limit,
        Os: mainData.os,
        Available_balance: mainData.available_balance,
        Cei: mainData.cei,
        Cheques_in_hand: mainData.cheques_in_hand,
      };
      return tempData;
    }
    return null;
  };
  // ===== ACCOUNT STATUS API CALL (END)=====

  // GST ACCEPTANCE API CALL
  const GetApplicableDealerGstCn = async (dlr_code: string) => {
    try {
      const currentDate = moment();
      const data: IApplicableDealerGstCnCredentials = {
        // dealer_code: dlr_code,
        year: currentDate.format('YYYY'),
        month: (currentDate.month() + 1).toString(), // Add 1 because moment().month() returns 0-11
        // year: '2024',
        // month: '06',
      };
      const details: IApplicableDealerGstCnDataResponse =
        await ApplicableDealerGstCn.execute(data);
      if (details.NoOfRecord > 0) {
        const gstData: IGstAcceptanceData = {
          months: currentDate.format('MMMM'),
          years: parseInt(currentDate.format('YYYY')),
          monthNumbers: currentDate.month() + 1,
          Value: details.GstSchemeData,
          info:
            details.GstInfo && details.GstInfo.length > 0
              ? details.GstInfo[0]
              : null,
        };
        setGstData(gstData);
      } else {
        setGstData(null);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    }
  };

  // const fetchEligibility = async (dlr_code: string) => {
  //   try {
  //     const data: CheckFeedbackMonthsGapRequest = {
  //       dealer_code: dlr_code,

  //     }
  //     const eligibility = await checkFeedbackMonthsGapUseCase.execute(data);
  //     setCanAddFeedback(eligibility?.IsAllowed ?? false);
  //   } catch (error) {
  //     setCanAddFeedback(false);
  //     const message =
  //       error instanceof Error
  //         ? error.message
  //         : typeof error === "string"
  //           ? error
  //           : "Something went wrong while checking add feedback eligibility";
  //     CommonToastModel('error', message, 5000);
  //   }
  // }


  // TOP FIVE TABLE DATA API CALL
  // const TopFiveTableData = async (dlr_code: string) => {
  //   try {
  //     setIsTopFiveLoading(true);
  //     const data: IAccountStatusCredentials = {
  //       dealerCode: dlr_code,
  //     };
  //     const details = await TopFiveData.execute(data);
  //     if (details) {
  //       setTopFiveOrderThroughApp(details.OrderThroughApp ?? []);
  //       setTopFiveInvoice(details.Invoice ?? []);
  //       setTopFiveCreditNotes(details.CreditNotes ?? []);
  //       setTopFiveDebitNotes(details.DebitNotes ?? []);
  //       setTopFiveChequeBounces(details.ChequeBounces ?? []);
  //       setTopFivePayment(details.Payment ?? []);
  //     }
  //   } catch (error: any) {
  //     CommonToastModel('error', error.message, 5000);
  //   } finally {
  //     setIsTopFiveLoading(false);
  //   }
  // };
  const { data: topFiveData, isLoading: isTopFiveLoading, isFetching: isTopFiveFetching } = useQuery({
    queryKey: ['topFiveCardData', userDetailsData?.default_dlr_code],
    queryFn: async () => {
      if (!userDetailsData?.default_dlr_code) return null;
      const data: IAccountStatusCredentials = {
        dealerCode: userDetailsData?.default_dlr_code,
      };
      return await TopFiveData.execute(data);
    },
    enabled: !!userDetailsData?.default_dlr_code,
    gcTime: 24 * 60 * 60 * 1000, // Cache for 24 hours
    // gcTime: 5 * 60 * 1000, // Cache for 5 minutes
    // gcTime: 2 * 60 * 60 * 1000, // Cache for 2 hours
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3,
    throwOnError(error: any, query: any) {
      CommonToastModel('error', error.message, 5000);
      return true;
    },
  });

  // ===== OUTSTANDING AMOUNT API CALL (START)=====
  // const getOutStandingSlabWiseList = async () => {
  //   setOutStandingLoading(true);
  //   if (userDetailsData) {
  //     try {
  //       const details = await OutstandingSlabWiseListUseCase.execute({
  //         dealerCode: userDetailsData.default_dlr_code,
  //       });
  //       if (details) {
  //         setOutStandingData(details);
  //       } else {
  //         setOutStandingData(null);
  //       }
  //     } catch (error: any) {
  //       CommonToastModel('error', error.message, 5000);
  //     } finally {
  //       setOutStandingLoading(false);
  //     }
  //   }
  // };

  const { data: outStandingData, isLoading: accountOutStandingLoading, isFetching: isOutStandingFetching } =
    useQuery({
      queryKey: ['outStandingData', userDetailsData?.default_dlr_code],
      queryFn: async () => {
        if (!userDetailsData?.default_dlr_code) return null;
        const data: IAccountStatusCredentials = {
          dealerCode: userDetailsData?.default_dlr_code,
        };
        return await OutstandingSlabWiseListUseCase.execute(data);
      },
      enabled: !!userDetailsData?.default_dlr_code,
      gcTime: 24 * 60 * 60 * 1000, // Cache for 24 hours
      // gcTime: 5 * 60 * 1000, // Cache for 5 minutes
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 3,
      throwOnError(error: any, query: any) {
        CommonToastModel('error', error.message, 5000);
        return true;
      },
    });
  // ===== OUTSTANDING AMOUNT API CALL (END)=====

  // ELITE CIRCLE API CALL
  const getEliteCircleDlr = async (dlr_code: string) => {
    try {
      const details = await EliteCircleDlrData.execute({ dlr_code: dlr_code });
      if (
        details &&
        details.NoOfRecord > 0 &&
        details.data &&
        details.data.elite_circle_appl === 'Y'
      ) {
        if (!eCApplicableGoldOrNot) {
          setAlertVisible(true);
          const html = `
          <p>Your Shakti app icon will get changed to Elite Circle icon!<br> <br> App will shut down. Please reopen the app.</p>
          <img src="https://i.ibb.co/TMxLTkRD/icon-Change.png" alt="img"">
          `;
          setAlertTitle('Shakti Elite Circle Corner');
          setAlertMessage(html);
        }
      } else {
        setECApplicableGoldOrNot(false);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    }
  };

  // ALLOW ICON
  const allowIcon = () => {
    setAlertVisible(false);
    setECApplicableGoldOrNot(true);
  };

  // Scroll event handlers for footer visibility
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const currentScrollY = event.nativeEvent.contentOffset.y;
    const scrollDiff = Math.abs(currentScrollY - lastScrollY);

    // Only process if scroll difference is significant enough (prevents jittery animations)
    if (scrollDiff < 2) return;

    // Determine scroll direction immediately
    const currentDirection = currentScrollY > lastScrollY ? 'down' : 'up';

    // Update states
    setScrollDirection(currentDirection);
    setLastScrollY(currentScrollY);
    setIsScrolling(true);

    // Clear existing timeout
    if (scrollTimeout.current) {
      clearTimeout(scrollTimeout.current);
    }

    // Hide footer when scrolling down, show when scrolling up
    // Use the calculated direction instead of state
    if (currentDirection === 'down' && currentScrollY > 50) {
      slideDownFooter();
    } else if (currentDirection === 'up') {
      slideUpFooter();
    }

    // Set timeout to show footer when scrolling stops
    scrollTimeout.current = setTimeout(() => {
      setIsScrolling(false);
      slideUpFooter();
    }, 150);
  };

  const slideDownFooter = () => {
    setIsFooterVisible(false);
    Animated.timing(footerAnimation, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const slideUpFooter = () => {
    setIsFooterVisible(true);
    Animated.timing(footerAnimation, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, []);

  // DAILY INVOICE MAIL API CALL
  const getDailyInvoiceMailDetails = async (dlr_code: string) => {
    if (!dlr_code) {
      return;
    }
    try {
      const mailData: I_DailyInvoiceMail = {
        dlr_code: dlr_code,
      };
      const res: I_DailyInvoiceMailFinalResponse =
        await dailyInvoiceMailDetails.execute(mailData);
      if (res.ValidUserYN === 'Y' && res.NoOfRecord > 0) {
        const dailyInvoiceMailDetails = res.data[0];
        if (dailyInvoiceMailDetails) {
          setMailChangeNote(dailyInvoiceMailDetails);
        } else {
          setMailChangeNote(null);
        }
      } else {
        setMailChangeNote(null);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    }
  };

  // Check if any query is currently fetching (refreshing)
  // const isRefreshing = isAccountStatusFetching || isTopFiveFetching || isOutStandingFetching;
  const refreshData = () => {
    console.log('refreshData');
    getPayUOnboardingURL(userDetailsData?.default_dlr_code)
    queryClient.invalidateQueries({
      queryKey: ['accountStatus', userDetailsData?.default_dlr_code],
    });
    queryClient.invalidateQueries({
      queryKey: ['topFiveCardData', userDetailsData?.default_dlr_code],
    });
    queryClient.invalidateQueries({
      queryKey: ['outStandingData', userDetailsData?.default_dlr_code],
    });
  };

  // PAYU ONBOARDING URL API CALL (runs with other Home page APIs)
  const getPayUOnboardingURL = async (dlr_code: string) => { 
    if (!dlr_code) return;
    try {
      const data: IPayUOnboardingURLCredentials = {
        dealerCode: dlr_code,
      };
      const response = await payUOnboardingURLUseCase.execute(data); 
      console.log("PAYU RESPONSE", response)
      setPayUOnboardingData(response?.Data ?? null);
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
      setPayUOnboardingData(null);
    }
  };



  return (
    <React.Fragment>
      <HeaderGroup navigation={navigation} refreshData={refreshData} />
      <ScrollView
        style={homeStyles.homeContainer}
        contentContainerStyle={{
          paddingBottom: isFooterVisible ? 60 : 20,
          paddingHorizontal: 0,
        }}
        scrollEventThrottle={16}
        onScroll={handleScroll}
        showsVerticalScrollIndicator={false}>
        {!isRetailerUserGroup(userDetailsData?.userGroupCode) && (
          <LinearGradient
            style={homeStyles.contentContainer}
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_6]}>
            <LinearGradient
              style={homeStyles.topGradient}
              locations={[0, 0.5, 1]}
              useAngle={true}
              angle={90}
              colors={['#ffffff00', '#ffffff', '#ffffff00']}
            />


            {/* Account Status (Account Status, Details) */}
            <AccountStatus
              accountStatus={
                modifiedAccountStatusData(
                  accountStatusData,
                ) as IAccountStatusData
              }
              isLoading={accountStatusLoading || isAccountStatusFetching}
              navigation={navigation}
              userDetailsData={userDetailsData}
            />

            {/* Account Activity Indicator (Credit Limit, Outstanding, Credit Note) */}
            <AccountIndicator
              accountStatus={
                modifiedAccountStatusData(
                  accountStatusData,
                ) as IAccountStatusData
              }
              isLoading={accountStatusLoading || isAccountStatusFetching}
            />
          </LinearGradient>
        )}
        {/* Account Activity Indicator (Chq(s) in hand, CEI %) */}
        <AccountTwoIndicator
          accountStatus={
            modifiedAccountStatusData(accountStatusData) as IAccountStatusData
          }
          isLoading={accountStatusLoading}
          userDetailsData={userDetailsData}
        />


        {/* Quick Links  (Order, eSambandh, My Color App)*/}
        <QuickLinks navigation={navigation} userDetailsData={userDetails} payUOnboardingData={payUOnboardingData} />



        {/* GST Acceptance */}
        {gstData && gstData.Value && gstData.Value.length > 0 && (
          <GstAcceptance
            gstData={gstData}
            userDetailsData={userDetailsData}
            reCallApi={() =>
              GetApplicableDealerGstCn(userDetailsData.default_dlr_code)
            }
          />
        )}

        {/* Quick Pending Actions (Consumer Sampling, PRC)*/}
        <QuickPendingActions
          navigation={navigation}
          userDetailsData={userDetailsData}
        />

        {/* Sales (Primary Sales, Secondary Sales) */}
        <Sales navigation={navigation} />

        {/* Outstanding Amount */}
        {!isRetailerUserGroup(userDetailsData?.userGroupCode) && (
          <>
            {(accountOutStandingLoading || isOutStandingFetching) ? (
              <View style={homeStyles.shimmerContainer}>
                <CustomShimmerEffect
                  count={1}
                  height={200}
                  width="100%"
                  borderRadius={8}
                />
              </View>
            ) : (
              <OutStanding
                outStandingData={
                  outStandingData as IOutStandingSlabWiseListResponse
                }
                navigation={navigation}
              />
            )}
          </>
        )}

        {/* Top 5 Orders Through App */}
        {!isRetailerUserGroup(userDetailsData?.userGroupCode) && (
          <>
            <OrdersThroughApp
              data={
                topFiveData?.OrderThroughApp.map(
                  (order: ITopFiveTableDataProps) =>
                    new TopFiveOrderThroughApp(order),
                ) ?? []
              }
              userDetailsData={userDetailsData}
              navigation={navigation}
              isLoading={isTopFiveLoading || isTopFiveFetching}
            />
          </>
        )}

        {/* Transaction Cards */}
        {!isRetailerUserGroup(userDetailsData?.userGroupCode) && (
          <TransactionCards navigation={navigation} />
        )}

        {/* Home Invoices */}
        {userDetailsData &&
          !isRetailerUserGroup(userDetailsData.userGroupCode) && (
            <HomeInvoices
              data={
                topFiveData?.Invoice.map(
                  (invoice: ITopFiveInvoiceProps) =>
                    new TopFiveInvoice(invoice),
                ) ?? []
              }
              navigation={navigation}
              isLoading={isTopFiveLoading}
            />
          )}

        {/* Payment Due */}
        {!isRetailerUserGroup(userDetailsData?.userGroupCode) && (
          <PaymentDue navigation={navigation} />
        )}

        {/* Home Credit Notes */}
        {!isRetailerUserGroup(userDetailsData?.userGroupCode) && (
          <HomeCreditNotes
            data={
              topFiveData?.CreditNotes.map(
                (cn: ITopFiveCreditNoteProps) => new TopFiveCreditNote(cn),
              ) ?? []
            }
            navigation={navigation}
            isTopFiveLoading={isTopFiveLoading}
          />
        )}

        {/* Home Debit Notes */}
        {!isRetailerUserGroup(userDetailsData?.userGroupCode) && (
          <HomeDebitNotes
            data={
              topFiveData?.DebitNotes.map(
                (item: ITopFiveDebitNoteProps) => new TopFiveDebitNote(item),
              ) ?? []
            }
            navigation={navigation}
            isTopFiveLoading={isTopFiveLoading}
          />
        )}


        {/* Home Cheque Bounces */}
        {!isRetailerUserGroup(userDetailsData?.userGroupCode) && (
          <HomeChequeBounces
            data={
              topFiveData?.ChequeBounces.map(
                (item: ITopFiveChequeBounceProps) =>
                  new TopFiveChequeBounce(item),
              ) ?? []
            }
            navigation={navigation}
            isTopFiveLoading={isTopFiveLoading}
          />
        )}


        {/* Home Payment */}
        {!isRetailerUserGroup(userDetailsData?.userGroupCode) && (
          <HomePayment
            data={
              topFiveData?.Payment.map(
                (item: IPayment) => new TopFivePayment(item),
              ) ?? []
            }
            navigation={navigation}
            isTopFiveLoading={isTopFiveLoading}
          />
        )}


        {/* Banner Slider */}
        <View style={homeStyles.bannerSliderContainer}>
          <HomeBannerSlider
            data={bannerData}
            height={200}
            autoPlay={true}
            autoPlayInterval={4000}
            showPagination={true}
            showNavigation={true}
          />
        </View>
      </ScrollView>

      {/* Home Bottom Footer */}
      <Animated.View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          transform: [
            {
              translateY: footerAnimation.interpolate({
                inputRange: [0, 1],
                outputRange: [100, 0],
              }),
            },
          ],
          opacity: footerAnimation,
        }}>
        <HomeBottomFooter navigation={navigation} />
      </Animated.View>

      {/* // Elite Circle Alert // */}
      <CustomAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        onClose={() => allowIcon()}
        allowHtml={true}
      />

      {/* // Daily Invoice Mail Submit Modal // */}
      <EmailSenderForModel
        visible={mailChangeNote !== null}
        mailChangeNote={mailChangeNote}
        onCancel={() => {
          setMailChangeNote(null);
          setApiCallTimeUseCase.execute();
        }}
        onSubmit={(isSuccess: boolean) => {
          if (isSuccess) {
            setMailChangeNote(null);
            setApiCallTimeUseCase.execute();
          }
        }}
        userDetailsData={userDetailsData}
      />

      {/* // Feedback Model // */}
      {/* <FeedbackModel
        visible={canAddFeedback}
        onCancel={() => { setCanAddFeedback(false); }}
        navigation={navigation}
      /> */}


      <CustomFullPageModal
        visible={virtualIDModalVisible}
        onClose={() => setVirtualIDModalVisible(false)}
        title={'Virtual ID'}
        headerIconFamily="MaterialCommunityIcons"
        headerIconName="file">
        <VirtualIDHTMLBind virtualIDText={virtualIDText} />
      </CustomFullPageModal>


    </React.Fragment>
  );
};

export default HomeScreen;
