import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { IGetDealerTripDetailsResponse } from '../../../../../domain/repositories/ITMSRepository';
import { BookingTripDetailsEntities, IBookingTripDetails } from '../../../../../domain/entities/TMS/BookingTripDetails.entities';
import { Colors, Fonts } from '../../../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { formatDate, formatTime } from '../../../../utils/formatDateTime';
import Timeline from '../../TMSTripBooking/Components/Timeline';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import { hideAlert, showAlertWithCallbacks } from '../../../../store/reducers/alertSlice';
import { AppDispatch } from '../../../../store';
import { useDispatch } from 'react-redux';
import { TripDeleteUseCase } from '../../../../../domain/useCases/TMS/TripDelete.useCase';
import { TMSRepository } from '../../../../../infrastructure/repositories/TMS/tms.repositories';
import { CommonToastModel } from '../../../../utils/ToastMessageModel';
import { COMMON_APP_ROUTE_NAME } from '../../../../routes/CommonAppRoutes';

interface BookingTripDetailsProps {
  tripDetailsData: IGetDealerTripDetailsResponse | null;
  navigation: any;
}

const BookingTripDetails: React.FC<BookingTripDetailsProps> = ({ tripDetailsData, navigation }) => {
  const [tripDetails, setTripDetails] = useState<BookingTripDetailsEntities | null>(null);
  const iconSize = 17;
  const iconColor = Colors.primary_shades_bg_5;
  const dispatch = useDispatch<AppDispatch>();
  const TripDelete = new TripDeleteUseCase(new TMSRepository());
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (tripDetailsData && tripDetailsData.tripDetails.length > 0) {
      setTripDetails(tripDetailsData.tripDetails[0]);
    }
  }, [tripDetailsData]);

  const deleteBooking = (tripDetails: BookingTripDetailsEntities | null) => {
    try {
      if (tripDetails && tripDetails.TbmBookingId) {
        dispatch(
          showAlertWithCallbacks({
            isVisible: true,
            headerText: 'Confirm Action',
            subHeaderText: 'Are you sure you want to delete this booking?',
            confirmActionButtonText: 'Yes',
            skipButtonText: 'No',
            allowSkip: true,
            iconName: 'alert',
            onConfirm: () => {
              handleDeleteBooking(tripDetails.TbmBookingId);
            },
            onSkip: () => {
              dispatch(hideAlert());
            },
          }) as any,
        );
      }
    } catch (error) {
      console.log('error', error);
    }
  }

  const handleDeleteBooking = async (id: number) => {
    try {
      if (id) { 
        setIsDeleting(true);
        const res: any = await TripDelete.execute({ BookingId: id });
        CommonToastModel('success', res.Msg, 5000);
        setTimeout(() => {
          dispatch(hideAlert());
          navigation.replace('MainStack', { screen: COMMON_APP_ROUTE_NAME.TripDashboard });
        }, 5300);
      } else {
        CommonToastModel('error', 'Booking ID is required', 5000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally { 
      setIsDeleting(false);
    }
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.timelineContainer}>
          <Timeline wayFormattedAddress={tripDetailsData?.locationDetails || []} />
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="car-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Booking Code:</Text> {tripDetails?.TbmBookingCode}</Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="information-circle-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Trip Status:</Text> {tripDetails?.TbmTripStatus}</Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="location-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Pickup Address:</Text> {tripDetails?.TbmTripPickUpAddress}</Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="locate-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Destination Address:</Text> {tripDetails?.TbmTripDestinationAddress}</Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="analytics-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Trip Distance (in Kms):</Text> {tripDetails?.TbmTripApproxDistanceInKm}</Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="timer-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Trip Duration (in Hrs):</Text> {tripDetails?.TbmTripApproxTimeInHour}</Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="people-circle-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Number of Persons:</Text> --</Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="person-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Primary traveler name:</Text> {tripDetails?.TbmBookedFor}</Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="call-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Mobile:</Text> {tripDetails?.TbmBookedForMobile}</Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="mail-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Email:</Text> {tripDetails?.TbmBookedForEmail}</Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="calendar-number-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Trip Days:</Text> {tripDetails?.TbmTripDays}</Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="calendar-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Trip Date:</Text> {formatDate(tripDetails?.TbmTripDatetime || '')} </Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="time-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Trip Time:</Text> {formatTime(tripDetails?.TbmTripDatetime || '')}</Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="pricetags-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Trip Booking Reason:</Text> {tripDetails?.TbmBookingReason}</Text>
        </View>
        <View style={styles.textContainer}>
          <Ionicons name="pencil-outline" size={iconSize} color={iconColor} />
          <Text style={styles.text}><Text style={styles.textBold}>Remarks:</Text> {tripDetails?.Remarks}</Text>
        </View>

        <View style={styles.buttonContainer}>
          <CustomButton
            title={'Delete Booking'}
            onPress={() => deleteBooking(tripDetails)}
            type={'Flat'}
            key={'skip'}
            paddingVertical={12}
            paddingHorizontal={5}
            fontSize={13}
            disabled={isDeleting}
            bgColor={Colors.primary_shades_bg_5}
            isAPICall={isDeleting}
            radius={8}
            useGradient={true}
            gradientColors={[
              Colors.color_Soft_red,
              Colors.color_medium_red,
            ]}
            iconName="trash-outline"
            iconFamily="Ionicons"
            iconPosition="left"
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  textContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignContent: 'center',
    marginBottom: 5
  },
  buttonContainer: {
    marginTop: 25,
  },
  text: {
    fontSize: 13,
    fontFamily: Fonts.RobotoRegular,
    color: Colors.color_dark_gray,
    textTransform: 'capitalize',
  },
  textBold: {
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_5,
    fontSize: 12,
  },
  timelineContainer: {
    marginBottom: 10,
  },
});

export default BookingTripDetails;
