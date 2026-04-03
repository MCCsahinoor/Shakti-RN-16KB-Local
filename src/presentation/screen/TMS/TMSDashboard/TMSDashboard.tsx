import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, Image, Pressable, ActivityIndicator, TouchableOpacity, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../theme/theme';
import { TMSRepository } from '../../../../infrastructure/repositories/TMS/tms.repositories';
import { AvailableTripUseCase } from '../../../../domain/useCases/TMS/AvailableTrip.useCase';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { IGetDealerTripDetailsResponse, IGetDealerTripListResponse, IGetTRipList, ITaxiBookingDealerAvailableTripResponse } from '../../../../domain/repositories/ITMSRepository';
import { TaxiBookingDealerAvailableTripEntities } from '../../../../domain/entities/TMS/TaxiBookingDealerAvailableTrip.entities';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { DealerTripListUseCase } from '../../../../domain/useCases/TMS/DealerTripList.useCase';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { homeStyles } from '../../Home/HomeStyle/Home.Style';
import { IGetDealerTripListDataEntities } from '../../../../domain/entities/TMS/TripList.entities';
import SectionHeader from '../../../components/Header/SectionHeader';
import CustomCards from '../../../components/CustomCards';
import { formatDateTime } from '../../../utils/formatDateTime';
import NoDataFound from '../../../components/NoDataFound';
import CustomFullPageModal from '../../../components/CustomFullPageModal';
import { styles } from './TMSDashboard.style';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import { IFinYearList } from '../../../../domain/entities/AMC/FinYearList';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AMCRepository } from '../../../../infrastructure/repositories/AMC/AMCRepositorty';
import { FinYearUseCase } from '../../../../domain/useCases/AMC/FinYearUseCase';
import { DealerTripDetailsUseCase } from '../../../../domain/useCases/TMS/DealerTripDetails.useCase';
import BookingTripDetails from './Components/BookingTripDetails';

const TMSDashboard: React.FC = () => {
    const navigation = useNavigation<any>();
    const getAvailableTripUseCase = new AvailableTripUseCase(new TMSRepository());
    const getDealerTripListUseCase = new DealerTripListUseCase(new TMSRepository());
    const TripDetailsUseCase = new DealerTripDetailsUseCase(new TMSRepository());
    const [availableTrips, setAvailableTrips] = useState<TaxiBookingDealerAvailableTripEntities | null>(null);
    const [isApplicableTripLoading, setIsApplicableTripLoading] = useState<boolean>(false);
    const [dealerTripList, setDealerTripList] = useState<IGetDealerTripListDataEntities[]>([]);
    const [isTripListLoading, setIsTripListLoading] = useState<boolean>(false);
    const [bookingDetailsModalFromTripList, setBookingDetailsModalFromTripList] = useState<boolean>(false);
    const authRepository = new AuthRepository();
    const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
    const amcRepository = new AMCRepository();
    const finYearUseCase = new FinYearUseCase(amcRepository);
    const [isFinYearCalled, setIsFinYearCalled] = useState(false);
    const [selectedFinYear, setSelectedFinYear] = useState<IFinYearList | null>(null);
    const [finYearList, setFinYearList] = useState<IFinYearList[]>([]);
    const [tripDetailsData, setTripDetailsData] = useState<IGetDealerTripDetailsResponse | null>(null);

    useFocusEffect(
        useCallback(() => {
            getFinYearListForTripList();
        }, [])
    )


    const getFinYearListForTripList = async () => {
        try {
            setIsFinYearCalled(true);
            setIsApplicableTripLoading(true);
            setIsTripListLoading(true);
            const userDetails = await getUserDetailsUseCase.execute();
            if (!userDetails) {
                setIsFinYearCalled(false);
                return;
            }
            const finYearList = await finYearUseCase.execute();
            if (finYearList.result && finYearList.result.length > 0) {
                setFinYearList(finYearList.result);
                const currentFinYear = finYearList.result.find((item: IFinYearList) => item.fin_current === 'Y');
                if (currentFinYear) {
                    setSelectedFinYear(currentFinYear);
                    await fetchDealerTripList(currentFinYear?.fin_year);
                    await fetchTrips(currentFinYear?.fin_year);
                }
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsFinYearCalled(false);
            setIsApplicableTripLoading(false);
            setIsTripListLoading(false);
        }
    };

    const fetchTrips = async (year: string) => {
        try {
            setIsApplicableTripLoading(true);
            setIsTripListLoading(true);
            const res: ITaxiBookingDealerAvailableTripResponse = await getAvailableTripUseCase.execute({ FinYear: year } as any);
            console.log(res);
            if (res.NoOfRecord > 0) {
                console.log(res.data[0]);
                setAvailableTrips(res.data[0]);
            } else {
                setAvailableTrips(null);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsApplicableTripLoading(false);
            setIsTripListLoading(false);
        }
    };

    const fetchDealerTripList = async (year: string) => {
        try {
            setIsTripListLoading(true);
            const res: IGetDealerTripListResponse = await getDealerTripListUseCase.execute({ FinYear: year } as IGetTRipList);
            if (res && res.NoOfRecord > 0) {
                console.log(res.data);
                setDealerTripList(res.data)
            } else {
                setDealerTripList([])
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsTripListLoading(false);
        }
    }

    const bookingTripClickHandler = (availableTrips: TaxiBookingDealerAvailableTripEntities | null) => {
        if (availableTrips && availableTrips.tbdmNoOfTrip > 0) {
            navigation.navigate('MainStack', { screen: COMMON_APP_ROUTE_NAME.TripBooking });
        } else {
            CommonToastModel('error', 'ops! No trips available', 2000);
        }
    }

    const redirect = () => {
        if (navigation.canGoBack()) {
            navigation.goBack();
        } else {
            navigation.navigate('DrawerStack', { screen: COMMON_APP_ROUTE_NAME.HomeScreen });
        }
    };

    const statusColor = (status: string) => {
        switch (status?.toUpperCase()) {
            case 'PENDING':
                return Colors.color_yellow;
            case 'APPROVED':
                return Colors.color_green;
            default:
                return Colors.color_amber + '50';
        }
    }

    const statusTextColor = (status: string) => {
        switch (status?.toUpperCase()) {
            case 'PENDING':
                return Colors.color_dark_grayTwo;
            case 'APPROVED':
                return Colors.color_GradBtn_green;
            default:
                return Colors.color_dark_grayTwo;
        }
    }




    const goTripDetails = async (id: number) => {
        try {
            const data = {
                BookingId: id,
                FinYear: selectedFinYear?.fin_year || ''
            }
            const res: any = await TripDetailsUseCase.execute(data);
            if (res && res.NoOfRecord > 0) {
                setBookingDetailsModalFromTripList(true);
                setTripDetailsData(res);
            }
            console.log(res);
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {

        }
    }



    return (
        <View style={styles.container}>
            <View>
                <LinearGradient colors={[Colors.TMSGreenColor, Colors.dark_black]} >
                    <Image style={styles.backgroundImage} source={require('../../../assets/images/taxiBg.jpg')} resizeMode='cover' />
                    <TouchableOpacity style={styles.menuButton} onPress={redirect}>
                        <FontAwesome name="reply" size={19} color={Colors.full_white} />
                    </TouchableOpacity>
                    <Text style={{ ...styles.title }} numberOfLines={2}>Travel Made Simple – Courtesy of Berger</Text>
                    <View style={styles.tripListFilterContainer}>
                        <CustomDropdown
                            label="Financial Year"
                            dataList={finYearList}
                            selectedValue={selectedFinYear}
                            setSelectedValue={(value: IFinYearList | null) => {
                                setSelectedFinYear(value);
                                fetchDealerTripList(value?.fin_year || '');
                                fetchTrips(value?.fin_year || '');
                            }}
                            lovValue="dis_fin_year"
                            requiredStar={true}
                            placeholder="Select"
                            showLoaderContent={isFinYearCalled}
                            readOnly={isFinYearCalled}
                        />
                    </View>
                </LinearGradient>
                {isApplicableTripLoading && <View>
                    <View style={styles.shimmerLoadingContainer}>
                        <CustomShimmerEffect count={1} height={20} width={100} marginBottom={5} />
                        <View style={styles.shimmerContainer}>
                            <CustomShimmerEffect count={1} height={20} width={100} marginBottom={0} />
                        </View>
                    </View>
                    <View style={{ ...styles.indicatorsContainer, padding: 0, }}>
                        <View style={{ ...homeStyles.accountTwoIndicatorCard, padding: 5 }}>
                            <CustomShimmerEffect count={1} height={50} width={100} marginBottom={0} />
                        </View>
                        <View style={{ ...homeStyles.accountTwoIndicatorCard, padding: 5 }}>
                            <CustomShimmerEffect count={1} height={50} width={100} marginBottom={0} />
                        </View>
                    </View>
                </View>}
                {(!isApplicableTripLoading && availableTrips && availableTrips.tbdmNoOfTrip > 0) && (
                    <Pressable style={styles.taxiCard} onPress={() => bookingTripClickHandler(availableTrips)}>
                        <Text style={styles.taxiHeaderCardText}>Berger is offering you {availableTrips ? availableTrips.tbdmNoOfTrip : 0} trips, and you can conveniently book a cab for your travel.</Text>
                        <Text style={styles.taxiHeaderCardSubText}>Enjoy hassle-free travel with Berger. 🎉 Claim your exciting trips today! 🚕</Text>
                        <View style={styles.buttonContainer}>
                            <View style={[styles.taxiHeaderCardButton, availableTrips && availableTrips.tbdmNoOfTrip > 0 ? styles.buttonOpacity : styles.buttonOpacityDisabled]}>
                                <Text style={styles.taxiHeaderCardButtonText}>Book Now</Text>
                            </View>
                        </View>
                    </Pressable>
                )}

                {!isApplicableTripLoading && availableTrips && availableTrips.tbdmNoOfTrip >= 0 && availableTrips.tbdmNoOfTripConsumed >= 0 && (
                    <View style={styles.indicatorsContainer}>
                        <View style={homeStyles.accountTwoIndicatorCard}>
                            <View style={[homeStyles.accountTwoIndicatorIconContainer, styles.indicatorIcon]}>
                                <Ionicons name="car" size={20} color={Colors.TMSGreenColor} />
                            </View>
                            <View>
                                <Text className="text-large font-medium" style={homeStyles.accountTwoIndicatorCardHeader}>Available Trip </Text>
                                <Text className="text-large font-medium" style={homeStyles.accountTwoIndicatorCardAmount}>{availableTrips.tbdmNoOfTrip}</Text>
                            </View>
                        </View>
                        <View style={homeStyles.accountTwoIndicatorCard}>
                            <View style={[homeStyles.accountTwoIndicatorIconContainer, styles.indicatorIcon]}>
                                <Ionicons name="checkmark-circle" size={20} color={Colors.TMSGreenColor} />
                            </View>
                            <View>
                                <Text className="text-large font-medium" style={homeStyles.accountTwoIndicatorCardHeader}>Consumed Trip </Text>
                                <Text className="text-large font-medium" style={homeStyles.accountTwoIndicatorCardAmount}>{availableTrips.tbdmNoOfTripConsumed}</Text>
                            </View>
                        </View>
                    </View>
                )}
            </View>
            <ScrollView>
                <React.Fragment>
                    <SectionHeader title={`Booking List for ${selectedFinYear?.fin_year || 'this'} Financial Year`} directionUrl={false} />
                    {isTripListLoading ? (
                        <View style={styles.shimmerTripListContainer}>
                            <CustomShimmerEffect count={4} height={80} width={100} marginBottom={5} />
                        </View>
                    ) : (
                        <View style={styles.tripListContainer}>
                            {dealerTripList.length === 0 ? (
                                <View style={styles.noDataContainer}>
                                    <NoDataFound isApiCall={true} content="No trip data found" />
                                </View>
                            ) : (
                                <>
                                    {dealerTripList.map((item, index) => (
                                        <Pressable onPress={() => goTripDetails(item.TbmBookingId)} key={index} style={styles.tripItemContainer}>
                                            <CustomCards>
                                                <Text style={[styles.statusBadgeDynamic, { color: statusTextColor(item.TbmTripStatus), backgroundColor: statusColor(item.TbmTripStatus) }]}>{item.TbmTripStatus || 'Pending'}</Text>
                                                <Ionicons style={styles.chevronIcon} name="chevron-forward-circle-outline" size={18} color={Colors.primary_shades_bg_5} />
                                                <View style={styles.tripCardContent}>
                                                    <View style={styles.bookingCodeRow}>
                                                        <Text style={styles.bookingCodeLabel}>Booking Code:</Text>
                                                        <Text style={styles.bookingCodeText}> {item.TbmBookingCode}</Text>
                                                    </View>
                                                    <View style={styles.timeRow}>
                                                        <Ionicons name="time-outline" size={18} color={Colors.primary_shades_bg_5} />
                                                        <Text style={styles.timeText}>{formatDateTime(item.TbmTripDatetime)}</Text>
                                                    </View>
                                                </View>
                                            </CustomCards>
                                        </Pressable>
                                    ))}
                                </>
                            )}
                        </View>
                    )}
                </React.Fragment>
            </ScrollView>

            <CustomFullPageModal
                visible={bookingDetailsModalFromTripList}
                onClose={() => setBookingDetailsModalFromTripList(false)}
                title={'Booking Details'}
                headerIconFamily="Ionicons"
                headerIconName="car-outline"
                themeOne={Colors.TMSYellowColor}
                themeTwo={Colors.TMSOrangeColor}
                textTheme={Colors.TMSGreenColor}
            >
                <BookingTripDetails tripDetailsData={tripDetailsData} navigation={navigation} />
            </CustomFullPageModal>
        </View>
    );
};


export default TMSDashboard;
