import React, { useCallback, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { DistConfigureGetDetailsUseCase } from '../../../../domain/useCases/SakshamCCDistributor/DistConfigureGetDetailsUseCase';
import { InvoiceConfigurationRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/InvoiceConfigurationRepository';
import { useFocusEffect } from '@react-navigation/native';
import { DistConfigureInsertUpdateUseCase } from '../../../../domain/useCases/SakshamCCDistributor/DistConfigureInsertUpdateUseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomCards from '../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../../theme/theme';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import { InvoiceDetails } from '../../../../domain/entities/SakshamCCDistributor/InvoiceDetails.entities';
import { InvoiceHeader } from '../../../../domain/entities/SakshamCCDistributor/InvoiceHeader.entities';
import { InvoiceConfigurationResponse } from '../../../../domain/entities/SakshamCCDistributor/InvoiceConfigurationResponse.entities';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import InvoiceConfigurationShimmer from '../Components/InvoiceConfiguration/InvoiceConfigurationShimmer';
import InvoiceInfoCard from '../Components/InvoiceConfiguration/InvoiceInfoCard';
import LogoCard from '../Components/InvoiceConfiguration/LogoCard';
import RetailerInvoiceCard from '../Components/InvoiceConfiguration/RetailerInvoiceCard';
import styles from '../Components/InvoiceConfiguration/InvoiceConfiguration.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomSubmitModal from '../../../components/CustomSubmitModal';

const InvoiceConfiguration = ({ navigation }: { navigation: any }) => {
  const [distConfigure, setDistConfigure] =
    useState<InvoiceConfigurationResponse | null>(null);
  const invoiceConfigureRepository = new InvoiceConfigurationRepository();
  const distConfigureGetDetailsUseCase = new DistConfigureGetDetailsUseCase(
    invoiceConfigureRepository,
  );
  const distConfigureInsertUpdateUseCase = new DistConfigureInsertUpdateUseCase(
    invoiceConfigureRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [logo, setLogo] = useState<string | null>(null);
  const [showLogoPicker, setShowLogoPicker] = useState(false);
  const [showLogoViewer, setShowLogoViewer] = useState(false);
  const [invoiceHeader, setInvoiceHeader] = useState<InvoiceHeader | null>(
    null,
  );
  const [invoiceDetails, setInvoiceDetails] = useState<InvoiceDetails[]>([]);
  const dispatch = useDispatch<AppDispatch>();

  useFocusEffect(
    useCallback(() => {
      getDistConfigure();
      return () => {
        setIsLoading(false);
        setIsSubmitting(false);
        setLogo(null);
        setShowLogoPicker(false);
        setShowLogoViewer(false);
      };
    }, []),
  );

  const getDistConfigure = async () => {
    try {
      setIsLoading(true);
      const userDetails = getUserDetailsUseCase.execute();

      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const distConfigure: InvoiceConfigurationResponse =
        await distConfigureGetDetailsUseCase.execute({
          dist_code: userDetails.default_dlr_code,
        });
      setDistConfigure(distConfigure);
      setInvoiceHeader(distConfigure?.InvoiceHeader?.[0] || null);
      setInvoiceDetails(distConfigure?.InvoiceDetails || []);
      setLogo(distConfigure?.InvoiceHeader?.[0].Logo || null);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAutoApproveYN = (idx: number) => {
    setInvoiceDetails(prevDetails => {
      const updated = prevDetails.map((detail, detailIdx) => {
        if (detailIdx === idx) {
          return new InvoiceDetails({
            rtlr_name: detail.RetailerName,
            dist_code: detail.DistributorCode,
            rtlr_code: detail.RetailerCode,
            payment_term: detail.PaymentTerm,
            auto_approve_yn: detail.AutoApproveYN === 'Y' ? 'N' : 'Y',
            auto_approve_val_upto: detail.AutoApproveValUpto,
            listOrderEntryDistConfigureGetDtlsModel:
              detail.ListOrderEntryDistConfigureGetDtlsModel,
          });
        }
        return detail;
      });
      return updated;
    });
  };

  const showMessage = (
    type: 'success' | 'error',
    message: string,
    duration = 3000,
  ) => {
    CommonToastModel(type, message, duration);
  };

  const submitInvoiceConfigAPI = async (json_data: any) => {
    try {
      setIsSubmitting(true);
      const res = await distConfigureInsertUpdateUseCase.execute(json_data);
      if (res.ValidUserYN === 'Y') {
        if (res.NoOfRecord > 0) {
          showMessage(
            'success',
            res.Msg || 'Invoice configuration submitted successfully',
          );
          navigation.goBack();
        } else {
          showMessage(
            'error',
            res.Msg || 'Failed to submit invoice configuration',
          );
        }
        setIsSubmitting(false);
      } else {
        showMessage('error', res.Msg || 'Invalid user');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      console.log(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitInvoiceConfig = () => {
    let countx = 0;
    if (!invoiceHeader?.ApplicationInvoiceYN) {
      showMessage('error', 'Please select Do you want Invoice.');
      return;
    }
    if (invoiceHeader.ApplicationInvoiceYN === 'Y') {
      if (!invoiceHeader.Series) {
        showMessage('error', 'Please enter Invoice Series.');
        return;
      }
      if (!invoiceHeader.StartNo) {
        showMessage('error', 'Please enter Invoice Start No.');
        return;
      }
    }
    if (invoiceDetails.length > 0) {
      invoiceDetails.forEach(item => {
        if (item.AutoApproveYN === 'Y') {
          if (!item.AutoApproveValUpto) {
            countx = countx + 1;
          }
        }
      });
      if (countx > 0) {
        showMessage('error', 'Please enter Auto Approval Upto.');
        return;
      }
    }
    const userDetails = getUserDetailsUseCase.execute();
    const payload = {
      dist_code: userDetails?.default_dlr_code || '',
      application_invoice_yn: invoiceHeader.ApplicationInvoiceYN,
      series: invoiceHeader.Series,
      start_no: invoiceHeader.StartNo,
      logo: logo && logo.startsWith('data:image/jpeg;base64,') ? logo : '',
      configure_entry_dtl: invoiceDetails.map(item => ({
        dist_code: item.DistributorCode,
        rtlr_code: item.RetailerCode,
        payment_term: item.PaymentTerm,
        auto_approve_yn: item.AutoApproveYN,
        auto_approve_val_upto:
          item.AutoApproveYN === 'Y' ? item.AutoApproveValUpto : 0,
      })),
    };

    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'INVOICE CONFIGURATION',
        subHeaderText: 'Are you sure you want to submit?',
        confirmActionButtonText: 'YES',
        skipButtonText: 'NO',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          submitInvoiceConfigAPI(payload);
          dispatch(hideAlert());
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  return (
    <View
      style={styles.mainContainer}
    >
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Invoice Configuration'}
        borderRadius={10}
      />
      {isLoading ? (
        <InvoiceConfigurationShimmer />
      ) : (
        <>
          <ScrollView
            style={{ flex: 1, padding: 10 }}
            contentContainerStyle={{ paddingBottom: 20 }}>
            <CustomCards>
              <LinearGradient
                colors={[
                  Colors.primary_shades_bg_3,
                  Colors.primary_shades_bg_5,
                ]}
                style={{
                  borderRadius: 8,
                }}>
                <View style={{
                  flexDirection: 'row', alignItems: 'center', paddingVertical: 10,
                  paddingHorizontal: 10,
                }}>
                  <FontAwesome6
                    name="receipt"
                    size={16}
                    color={Colors.full_white}
                    style={{ marginRight: 8 }}
                  />
                  <Text
                    style={{
                      color: Colors.full_white,
                      fontWeight: '600',
                      fontSize: 13,
                      letterSpacing: 0.2,
                      fontFamily: 'Poppins-SemiBold',
                      lineHeight: 18,
                    }}>
                    Invoice Info
                  </Text>
                </View>
              </LinearGradient>
              <InvoiceInfoCard
                invoiceHeader={invoiceHeader}
                setInvoiceHeader={setInvoiceHeader}
              />
            </CustomCards>
            <View style={styles.cardGap} />

            {invoiceHeader?.ApplicationInvoiceYN === 'Y' && (
              <CustomCards>
                <LogoCard
                  logo={logo}
                  setLogo={setLogo}
                  showLogoPicker={showLogoPicker}
                  setShowLogoPicker={setShowLogoPicker}
                  showLogoViewer={showLogoViewer}
                  setShowLogoViewer={setShowLogoViewer}
                />
              </CustomCards>
            )}
            <View style={styles.cardGap} />

            {invoiceDetails.length > 0 && (
              <Text
                style={{
                  textAlign: 'left',
                  marginVertical: 10,
                  color: 'red',
                  fontSize: 12,
                  fontFamily: 'Poppins-SemiBold',
                }}>
                **Payment Term in Days**
              </Text>
            )}
            {invoiceDetails?.length > 0 &&
              invoiceDetails.map((item: InvoiceDetails, idx: number) => (
                <RetailerInvoiceCard
                  key={idx}
                  item={item}
                  idx={idx}
                  setInvoiceDetails={setInvoiceDetails}
                  toggleAutoApproveYN={toggleAutoApproveYN}
                />
              ))}
          </ScrollView>
          <CustomButton
            title="SUBMIT"
            onPress={submitInvoiceConfig}
            type="Flat"
            paddingVertical={12}
            paddingHorizontal={16}
            fontSize={16}
            isAPICall={false}
            disabled={isSubmitting}
            bgColor={Colors.primary_shades_bg_3}
            radius={0}
            useGradient={true}
            gradientColors={[
              Colors.primary_shades_bg_2,
              Colors.primary_shades_bg_5,
            ]}
            iconName="send-o"
            iconFamily="FontAwesome"
            iconPosition="left"
          />
          <CustomSubmitModal
            visible={isSubmitting}
            onRequestClose={() => setIsSubmitting(false)}
            title="Invoice Configuration"
            subtitle="Please wait while we process your invoice configuration request"
          />
        </>
      )}
    </View>
  );
};

export default InvoiceConfiguration;
