import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../../../theme/theme';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { CBMachineDetailsUseCase } from '../../../../domain/useCases/Complaint/CBMachineDetailsUseCase';
import ComplaintRepository from '../../../../infrastructure/repositories/Complaint/ComplaintRepository';
import {
  IGetCBMachineDetailsParams,
  IInsertCBComplaintParams,
} from '../../../../domain/repositories/IComplaintRepository';
import { useFocusEffect } from '@react-navigation/native';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { IComplaintSubType } from '../../../../domain/entities/Complaint/CBMachineDetails';
import { IComplaintType } from '../../../../domain/entities/Complaint/CBMachineDetails';
import { IBookingDetails } from '../../../../domain/entities/Complaint/CBMachineDetails';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import ComplaintItem from '../Components/Complaint/ComplaintItem';
import CustomCards from '../../../components/CustomCards';
import AddComplaintShimmer from '../Components/Complaint/AddComplaintShimmer';
import { AddComplaintSchema } from '../../../../domain/schemas/Complaint/AddComplaint.schema';
import { InsertCBComplaintUseCase } from '../../../../domain/useCases/Complaint/InsertCBComplaintUseCase';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import CustomSubmitModal from '../../../components/CustomSubmitModal';

interface FormData {
  complaintType: IComplaintType | null;
  complaintSubType: IComplaintSubType | null;
  complaintDesc: string;
  isAMC: boolean;
}

const AddComplaint = ({ navigation, route }: { navigation: any; route: any }) => {
  const dispatch = useDispatch<AppDispatch>();
  const complaintRepository = new ComplaintRepository();
  const GetCBMachineDetailsUseCase = new CBMachineDetailsUseCase(
    complaintRepository,
  );
  const [isLoading, setIsLoading] = useState(false);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const insertCBComplaintUseCase = new InsertCBComplaintUseCase(
    complaintRepository,
  );
  const [bookingDetails, setBookingDetails] = useState<IBookingDetails[]>([]);
  const [complaintTypes, setComplaintTypes] = useState<IComplaintType[]>([]);
  const [complaintSubTypes, setComplaintSubTypes] = useState<
    IComplaintSubType[]
  >([]);
  const [onlyTypes, setOnlyTypes] = useState<any[]>([]);
  const [filteredSubTypes, setFilteredSubTypes] = useState<IComplaintSubType[]>(
    [],
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<FormData>({
    resolver: yupResolver(AddComplaintSchema) as any,
    defaultValues: {
      complaintType: null,
      complaintSubType: null,
      complaintDesc: '',
      isAMC: route?.params?.Complaint?.amc_status === 'AMC',
    },
  });

  useFocusEffect(
    useCallback(() => {
      if (route?.params?.Complaint?.bk_booking_id) {
        getCBMachineDetails(route?.params?.Complaint?.bk_booking_id);
      }
    }, []),
  );

  const getCBMachineDetails = async (bookingId: string) => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IGetCBMachineDetailsParams = {
        dlrCode: userDetails.default_dlr_code,
        BookingID: bookingId,
      };
      const cbmachineDetails = await GetCBMachineDetailsUseCase.execute(params);
      console.log('cbmachineDetails:', cbmachineDetails);
      if (cbmachineDetails.isValid) {
        setBookingDetails(cbmachineDetails.bookingDetails);
        setComplaintTypes(cbmachineDetails.complaintTypes);
        setComplaintSubTypes(cbmachineDetails.complaintSubTypes);
        setOnlyTypes(cbmachineDetails.onlyTypes);
      }
    } catch (error) {
      console.log('Error fetching machine details:', error);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleComplaintTypeChange = (value: IComplaintType | null) => {
    setValue('complaintType', value);
    setValue('complaintSubType', null);
    if (value) {
      const filtered = complaintSubTypes.filter(
        subType => subType.lov_field1_value === value.itm_accs_type,
      );
      setFilteredSubTypes(filtered);
    } else {
      setFilteredSubTypes([]);
    }
  };

  const onSubmit = (data: FormData) => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Confirm Action',
        subHeaderText: 'Are you sure you want to submit this complaint?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          insertCBComplaint(data);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const insertCBComplaint = async (formData: FormData) => {
    try {
      setIsSubmitting(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsSubmitting(false);
        return;
      }
      const params: IInsertCBComplaintParams = {
        bookingId: route?.params?.Complaint?.bk_booking_id,
        complaintType: formData.complaintType?.itm_accs_type || '',
        complaintSubType: formData.complaintSubType?.lov_code || '',
        ComplaintDesc: formData.complaintDesc,
        DealerCode: userDetails.default_dlr_code,
        AMCStatus: route?.params?.Complaint?.amc_status,
        AMCType: '',
      };
      const response = await insertCBComplaintUseCase.execute(params);
      if (response.ValidUserYN == 'Y') {
        if (response.NoOfRecord !== 0) {
          CommonToastModel(
            'success',
            response.Msg || 'Complaint submitted successfully',
            3000,
          );
          navigation.goBack();
        } else {
          CommonToastModel(
            'error',
            response.Msg || 'Failed to submit complaint',
            2000,
          );
        }
        dispatch(hideAlert());
      } else {
        CommonToastModel('error', response.Msg || 'Invalid User', 2000);
      }
      setIsSubmitting(false);
      dispatch(hideAlert());
    } catch (error) {
      setIsSubmitting(false);
      dispatch(hideAlert());
      console.log(error);
    } finally {
      setIsSubmitting(false);
      dispatch(hideAlert());
    }
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Add Complaint'}
        borderRadius={10}
      />
      {isLoading ? (
        <AddComplaintShimmer />
      ) : (
        <ScrollView style={styles.scrollView}>
          {bookingDetails.map((item, index) => (
            <ComplaintItem
              key={index}
              item={{
                bk_booking_id: item.bk_booking_id,
                bk_installed_on: item.bk_installed_on,
                bk_sub_dealer_name: item.bk_sub_dealer_name,
                bk_instln_location: item.bk_instln_location,
                bk_contact_person: item.bk_contact_person,
                bk_contact_nos: item.bk_contact_nos,
                dealer_code: item.dealer_code || '',
                dealer_name:
                  route?.params?.Complaint?.dealer_name ||
                  item.dealer_name ||
                  '',
                depot_code: item.depot_code || '',
                depot_name:
                  route?.params?.Complaint?.depot_name || item.depot_name || '',
                amc_status:
                  route?.params?.Complaint?.amc_status || item.amc_status || '',
              }}
              type="NEW"
              onActionPress={() => { }}
              hideButton={true}
            />
          ))}
          <CustomCards>
            <View style={styles.contentContainer}>
              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="complaintType"
                  render={({ field: { onChange, value } }) => (
                    <CustomDropdown
                      dataList={complaintTypes}
                      label="Complaint Type"
                      setSelectedValue={(val: IComplaintType | null) => {
                        onChange(val);
                        handleComplaintTypeChange(val);
                      }}
                      selectedValue={value}
                      requiredStar={true}
                      lovValue="itm_accs_type"
                      error={errors.complaintType?.message}
                    />
                  )}
                />
              </View>

              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="complaintSubType"
                  render={({ field: { onChange, value } }) => (
                    <CustomDropdown
                      dataList={filteredSubTypes}
                      label="Sub Complaint Type"
                      setSelectedValue={(val: IComplaintSubType | null) => {
                        onChange(val);
                      }}
                      readOnly={!watch('complaintType')}
                      selectedValue={value}
                      requiredStar={true}
                      lovValue="lov_value"
                      error={errors.complaintSubType?.message}
                    />
                  )}
                />
              </View>

              <View style={styles.formElement}>
                <Controller
                  control={control}
                  name="complaintDesc"
                  render={({ field: { onChange, value } }) => (
                    <CustomInputField
                      label="Nature of complaints"
                      requiredStar={true}
                      value={value}
                      onChangeText={onChange}
                      multiline={true}
                      error={errors.complaintDesc?.message}
                      isFloatingLabel={false}
                    />
                  )}
                />
              </View>

              {/* {route?.params?.Complaint?.amc_status !== 'AMC' && (
                <View style={styles.formElement}>
                  <Controller
                    control={control}
                    name="type"
                    render={({field: {onChange, value}}) => (
                      <CustomDropdown
                        dataList={onlyTypes}
                        label="Type"
                        setSelectedValue={(val: any) => onChange(val)}
                        selectedValue={value}
                        requiredStar={true}
                        lovValue="lov_value"
                        error={errors.type?.message as string}
                      />
                    )}
                  />
                </View>
              )} */}

              <View style={styles.submitButton}>
                <CustomButton
                  title="SUBMIT"
                  onPress={handleSubmit(onSubmit)}
                  isAPICall={false}
                  disabled={false}
                  radius={8}
                  fontSize={14}
                  paddingVertical={12}
                  paddingHorizontal={24}
                  type="Flat"
                  bgColor={Colors.primary_shades_bg_4}
                  useGradient={true}
                  gradientColors={[
                    Colors.primary_shades_bg_2,
                    Colors.primary_shades_bg_5,
                  ]}
                  iconName="send-o"
                  iconFamily="FontAwesome"
                  iconPosition="left"
                />
              </View>
            </View>
          </CustomCards>
        </ScrollView>
      )}
      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title="Complaint"
        subtitle="Please wait while we process your complaint request"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    padding: 10,
  },
  formElement: {
    marginBottom: 12,
  },
  submitButton: {
    position: 'relative',
    zIndex: 1,
  },
  contentContainer: {
    margin: 8,
  },
});

export default AddComplaint;
