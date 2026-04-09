import React, {useCallback, useState, useMemo} from 'react';
import {View, Text} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import CustomStepper, {
  StepperPage,
  XP_LEAD_ENTRY_STEPS,
} from '../../../components/CustomStepper';
import {RootState} from '../../../store/rootReducer';
import XpLeadBasicInformation from '../Stages/BasicInformation';
import Requirements from '../Stages/requirements';
import FinalSubmit from '../Stages/finalSubmit';
import XpLeadAddressDetails from '../Stages/AddressDtls';
import {useFocusEffect} from '@react-navigation/native';
import {
  resetLeadEntry,
  setLovData,
  setLovDataLoading,
} from '../../../store/reducers/xpLeadEntrySlice';
import {AppDispatch} from '../../../store';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import {XpLeadsRepository} from '../../../../infrastructure/repositories/XpLeads/XpLeadsRepository';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';

const XpLeadEntry = ({navigation}: any) => {
  const xpLeadEntryDetails = useSelector(
    (state: RootState) => state.XpLeadEntryDetails,
  );
  const dispatch = useDispatch<AppDispatch>();
  const xpLeadsRepository = new XpLeadsRepository();

  // Check if Lead Source is Cold Leads
  const isColdLead = useMemo(() => {
    return xpLeadEntryDetails?.basicInfo?.leadSource === 'Cold Leads';
  }, [xpLeadEntryDetails?.basicInfo?.leadSource]);

  // Filter steps based on Lead Source
  const stepperSteps = useMemo(() => {
    if (isColdLead) {
      // Remove FinalSubmit step for Cold Leads
      return XP_LEAD_ENTRY_STEPS.filter(step => step.tabCode !== 'FinalSubmit');
    }
    return XP_LEAD_ENTRY_STEPS;
  }, [isColdLead]);

  useFocusEffect(
    useCallback(() => {
      getLovDetails();
    }, []),
  );

  const getLovDetails = async () => {
    try {
      dispatch(setLovDataLoading(true));
      const response = await xpLeadsRepository.LovDetails_get();

      if (response) {
        dispatch(
          setLovData({
            salutationList: response.salutationList || [],
            leadCategoryList: response.leadCategoryList || [],
            languageList: response.languageList || [],
            paintingCategoryList: response.paintingCategoryList || [],
            RoomTypeList: response.RoomTypeList || [],
            FloorTypeList: response.FloorTypeList || [],
            PaintingTypeList: response.PaintingTypeList || [],
            IntExtList: response.IntExtList || [],
            SiteTypeList: response.SiteTypeList || [],
          }),
        );
      }
    } catch (error) {
      console.log('Error fetching LOV details:', error);
    } finally {
      dispatch(setLovDataLoading(false));
    }
  };

  const renderTabContent = () => {
    switch (xpLeadEntryDetails.selectedTab) {
      case 'BasicInformation':
        return <XpLeadBasicInformation />;
      case 'AddressDetails':
        return <XpLeadAddressDetails />;
      case 'Requirements':
        return <Requirements onSubmit={onSubmit} isColdLead={isColdLead} />;
      case 'FinalSubmit':
        return <FinalSubmit onSubmit={onSubmit} />;
      default:
        return null;
    }
  };

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(resetLeadEntry());
      };
    }, []),
  );

  const onSubmit = async () => {
    console.log('this is submitData', xpLeadEntryDetails);
    let jsonstr = {
      auto_id: 0,
      full_name: xpLeadEntryDetails?.basicInfo?.firstName,
      mobile_no: xpLeadEntryDetails?.basicInfo?.mobileNumber,
      email: xpLeadEntryDetails?.basicInfo?.email,
      flat: xpLeadEntryDetails?.addressDetails?.residentialAddress,
      area: xpLeadEntryDetails?.addressDetails?.streetAddress,
      landmark: xpLeadEntryDetails?.addressDetails?.landmark,
      town: xpLeadEntryDetails?.basicInfo?.city,
      state: xpLeadEntryDetails?.basicInfo?.state,
      pin_code: xpLeadEntryDetails?.basicInfo?.pinCode,
      source: xpLeadEntryDetails?.basicInfo?.leadSource,
      salutation: xpLeadEntryDetails?.basicInfo?.salutation,
      int_ext_type: xpLeadEntryDetails?.requirements?.int_ext_type,
      carpet_area: xpLeadEntryDetails?.requirements?.carpetArea,
      opportunity: xpLeadEntryDetails?.requirements?.typeOfSite,
      painting_type: xpLeadEntryDetails?.requirements?.paintingType,
      promo_code: xpLeadEntryDetails?.requirements?.promoCode,
      painting_category: xpLeadEntryDetails?.addressDetails?.lookingFor,
      last_name: xpLeadEntryDetails?.basicInfo?.lastName,
      no_of_rooms: xpLeadEntryDetails?.requirements?.noOfRooms,
      no_of_floors: xpLeadEntryDetails?.requirements?.noOfFloors,
      painter_name: xpLeadEntryDetails?.finalSubmit?.painter?.painterName,
      lead_source_type: xpLeadEntryDetails?.basicInfo?.leadSource,
    };
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Lead Submission',
        subHeaderText: 'Are you sure to submit this lead?',
        confirmActionButtonText: 'YES',
        skipButtonText: 'NO',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          submitXpLeadDetailsAPI(jsonstr);
          dispatch(hideAlert());
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };
  const submitXpLeadDetailsAPI = async (jsonstr: any) => {
    console.log('this is jsonstr', jsonstr);
    try {
      const response = await xpLeadsRepository.InsertCustomerLeadInfo({
        ...jsonstr,
      });
      if (response.ValidUserYN === 'Y') {
        if (response.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            response.Msg || 'XP Lead Details submitted successfully',
          );
          navigation.goBack();
        } else {
          CommonToastModel(
            'error',
            response.Msg || 'Failed to submit XP Lead Details',
          );
        }
      } else {
        CommonToastModel(
          'error',
          response.Msg || 'Failed to submit XP Lead Details',
        );
      }
    } catch (error) {
      console.log('this is error in submitXpLeadDetailsAPI', error);
    }
  };

  return (
    <>
      <CustomInnerPageHeader
        headerTitle={'XP Lead Entry'}
        navigation={navigation}
        height={100}
        customComponents={
          <>
            <CustomStepper
              pageName={StepperPage.XpLeadEntry}
              stepData={xpLeadEntryDetails}
              customSteps={stepperSteps}
            />
          </>
        }
      />
      <View style={{flex: 1}}>{renderTabContent()}</View>
    </>
  );
};

export default XpLeadEntry;
