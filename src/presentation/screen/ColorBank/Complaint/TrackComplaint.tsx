import React, { useCallback, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../../../theme/theme';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { GetComplaintOpenCallDetailsUseCase } from '../../../../domain/useCases/Complaint/GetComplaintOpenCallDetailsUseCase';
import ComplaintRepository from '../../../../infrastructure/repositories/Complaint/ComplaintRepository';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { useFocusEffect } from '@react-navigation/native';
import { Linking } from 'react-native';
import ComplaintTrackingItem from '../Components/Complaint/ComplaintTrackingItem';
import ComplaintTrackingShimmer from '../Components/Complaint/ComplaintTrackingShimmer';

const TrackComplaint = ({ navigation, route }: { navigation: any; route: any }) => {
  const complaintRepository = new ComplaintRepository();
  const complaintOpenCallDetailsUseCase =
    new GetComplaintOpenCallDetailsUseCase(complaintRepository);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [complaintOpenCallDetails, setComplaintOpenCallDetails] = useState<
    any[]
  >([]);
  const [
    complaintOpenCallEngineerDetails,
    setComplaintOpenCallEngineerDetails,
  ] = useState<any[]>([]);
  const [complaintOpenCallVisitDetails, setComplaintOpenCallVisitDetails] =
    useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      if (route?.params?.Complaint?.ComplaintId) {
        getComplaintOpenCallDetails(route?.params?.Complaint?.ComplaintId);
      }
    }, []),
  );

  const getComplaintOpenCallDetails = async (complaintId: string) => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params = {
        UserId: userDetails.userId,
        complaintId: complaintId,
      };
      const complaintOpenCallDetails =
        await complaintOpenCallDetailsUseCase.execute(params);
      if (complaintOpenCallDetails.isValid) {
        setComplaintOpenCallDetails(complaintOpenCallDetails.complaintDetails);
        setComplaintOpenCallEngineerDetails(
          complaintOpenCallDetails.engineerDetails,
        );
        setComplaintOpenCallVisitDetails(complaintOpenCallDetails.visitDetails);
      }
    } catch (error) {
      console.log('Error fetching complaint details:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCallPress = (phoneNumber: string) => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Track Complaint'}
        borderRadius={10}
      />
      <ScrollView style={styles.scrollView}>
        {isLoading ? (
          <ComplaintTrackingShimmer />
        ) : (
          complaintOpenCallDetails.map((item, index) => (
            <ComplaintTrackingItem
              key={index}
              complaintDetails={item}
              engineerDetails={complaintOpenCallEngineerDetails}
              visitDetails={complaintOpenCallVisitDetails}
              onCallPress={handleCallPress}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  scrollView: {
    flex: 1,
    padding: 10,
  },
});

export default TrackComplaint;
