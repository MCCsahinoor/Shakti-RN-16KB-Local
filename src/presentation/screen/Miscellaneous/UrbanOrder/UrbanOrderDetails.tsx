import React, {useCallback, useState} from 'react';
import {StyleSheet, View, Dimensions, Text} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {useDispatch} from 'react-redux';

import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomUltraTable from '../../../components/CustomUltraTable';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';
import CustomBottomSheet from '../../../components/CustomBottomSheet';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomButtons from '../../../components/AllInputs/CustomButtons';
import CustomCards from '../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import {Colors, Fonts} from '../../../theme/theme';
import {AppDispatch} from '../../../store';
import {showAlertWithCallbacks} from '../../../store/reducers/alertSlice';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {formatIndianCurrency} from '../../../utils/formatIndianCurrency';

import {
  I_Get_Urban_Lead_Order_Dtls_Request,
  I_Urban_Lead_Order_Confirmation_Request,
} from '../../../../domain/repositories/IMiscellaneousRepository';
import {GetUrbanLeadOrderDtlsDataProps} from '../../../../domain/entities/Miscellaneous/UrbanOrder/GetUrbanLeadOrderDtlsData';

import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {MiscellaneousRepository} from '../../../../infrastructure/repositories/Miscellaneous/MiscellaneousRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {GetUrbanLeadOrderDtlsUseCase} from '../../../../domain/useCases/Miscellaneous/UrbanOrder/GetUrbanLeadOrderDtls.UseCase';
import {UrbanLeadOrderConfirmationUseCase} from '../../../../domain/useCases/Miscellaneous/UrbanOrder/UrbanLeadOrderConfirmation.UseCase';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {GetUrbanLeadOrderDataProps} from '../../../../domain/entities/Miscellaneous/UrbanOrder/GetUrbanLeadOrderData';

const UrbanOrderDetails = ({navigation, route}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const windowHeight = Dimensions.get('window').height;
  const tableHeight = windowHeight * 0.65;
  const urbanOrderInfo: GetUrbanLeadOrderDataProps =
    route?.params?.selectedUrbanOrder;

  const [isLoading, setIsLoading] = useState(true);
  const [urbanOrderDetails, setUrbanOrderDetails] = useState<
    GetUrbanLeadOrderDtlsDataProps[]
  >([]);
  const [showActionButtons, setShowActionButtons] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [reason, setReason] = useState('');
  const [reasonValid, setReasonValid] = useState('');
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [actionFlag, setActionFlag] = useState<'approve' | 'reject' | null>(
    null,
  );

  const authRepository = new AuthRepository();
  const miscellaneousRepository = new MiscellaneousRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const urbanOrderDetailsUseCase = new GetUrbanLeadOrderDtlsUseCase(
    miscellaneousRepository,
  );
  const urbanUpdateUseCase = new UrbanLeadOrderConfirmationUseCase(
    miscellaneousRepository,
  );

  useFocusEffect(
    useCallback(() => {
      fetchUrbanOrderDetails();
      return () => setUrbanOrderDetails([]);
    }, []),
  );

  const fetchUrbanOrderDetails = async () => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      const params: I_Get_Urban_Lead_Order_Dtls_Request = {
        LeadId: urbanOrderInfo.cli_auto_id.toString() || '',
        OrderId: urbanOrderInfo.order_id.toString() || '',
      };
      const res = await urbanOrderDetailsUseCase.execute(params);
      const details = res.data ?? [];
      console.log('details>>>>>>>>>.', details);
      setUrbanOrderDetails(details);
      if (details.length > 0 && res.dlr_accept_yn === '') {
        setShowActionButtons(true);
      } else {
        setShowActionButtons(false);
      }
    } catch (error) {
      setShowActionButtons(false);
    } finally {
      setIsLoading(false);
    }
  };

  const submitAcceptReject = async (
    flag: 'approve' | 'reject',
    reason: string = '',
  ) => {
    try {
      const data: I_Urban_Lead_Order_Confirmation_Request = {
        lead_id: urbanOrderInfo.cli_auto_id.toString() || '',
        order_id: urbanOrderInfo.order_id.toString() || '',
        apprv_yn: flag === 'reject' ? 'N' : 'Y',
        remarks: reason,
      };
      const res = await urbanUpdateUseCase.execute(data);
      if (res.ValidUserYN === 'Y' && res.NoOfRecord > 0) {
        CommonToastModel('success', res.Msg, 5000);
        navigation.goBack();
      } else {
        CommonToastModel('error', res.Msg, 5000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsVisible(false);
      setReason('');
      setReasonValid('');
    }
  };

  const onSubmit = () => {
    if (reason.trim() === '' && actionFlag === 'reject') {
      setReasonValid('Please enter the reason.');
      return;
    }

    if (actionFlag) {
      dispatch(
        showAlertWithCallbacks({
          isVisible: true,
          headerText: 'Order Confirmation',
          subHeaderText: `Are you sure you want to ${actionFlag} this order?`,
          confirmActionButtonText: 'Yes, Submit!',
          skipButtonText: 'Close',
          iconName: 'alert',
          allowSkip: true,
          onConfirm: () => {
            submitAcceptReject(actionFlag, reason);
          },
        }) as any,
      );
    }
  };

  const columns: any = [
    {header: 'NOP', dataKey: 'OdNop', width: 0.8, cellType: 'NUMBER'},
    {header: 'DPL', dataKey: 'OdDpl', width: 0.8, cellType: 'NUMBER'},
    {header: 'Rate', dataKey: 'OdRatePerPack', width: 0.8, cellType: 'NUMBER'},
    {
      header: 'Pack',
      dataKey: 'OdPackSize',
      width: 0.8,
      cellType: 'NUMBER',
    },
    {header: 'Qty', dataKey: 'OdOrdrQty', width: 0.8, cellType: 'NUMBER'},
    {
      header: 'Amount',
      dataKey: 'amount',
      width: 1,
      cellType: 'NUMBER',
    },
  ];

  const openActionSheet = (flag: 'approve' | 'reject') => {
    setIsVisible(true);
    setActionFlag(flag);
    setReason('');
    setReasonValid('');
  };

  return (
    <>
      <View style={styles.mainContainer}>
        <CustomInnerPageHeader
          navigation={navigation}
          headerTitle="Order Details"
          height={100}
        />
        {urbanOrderInfo && (
          <View style={{marginTop: 6, paddingHorizontal: 10}}>
            <View style={styles.modernCard}>
              <LinearGradient
                colors={[Colors.GreenColor, Colors.color_dark_green]}
                style={styles.gradientHeader}>
                <View style={styles.orderHeaderContent}>
                  <View style={styles.iconWrapper}>
                    <FontAwesome6
                      name="receipt"
                      size={14}
                      color={Colors.full_white}
                    />
                  </View>
                  <View style={styles.headerTextWrapper}>
                    <Text style={styles.orderIdText}>
                      {urbanOrderInfo.order_display_id || '-'}
                    </Text>
                    <Text style={styles.siteAddressText}>
                      {urbanOrderInfo.rps_name_of_project_site || '-'}
                    </Text>
                  </View>
                </View>
              </LinearGradient>

              <View style={styles.modernCardBody}>
                <View style={styles.infoRow}>
                  <View style={styles.infoIconContainer}>
                    <FontAwesome6
                      name="building"
                      size={11}
                      color={Colors.primary_shades_bg_5}
                    />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>IDEA Firm Name</Text>
                    <Text style={styles.infoValue}>
                      {urbanOrderInfo.mim_name_of_firm || '-'}
                    </Text>
                  </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.twoColumnContainer}>
                  <View style={styles.columnItem}>
                    <View style={styles.columnIconContainer}>
                      <MaterialCommunityIcons
                        name="calendar-clock"
                        size={12}
                        color={Colors.primary_shades_bg_4}
                      />
                    </View>
                    <Text style={styles.columnValue}>
                      {urbanOrderInfo.order_date || '-'}
                    </Text>
                  </View>

                  <View style={styles.verticalDivider} />

                  <View style={styles.columnItem}>
                    <View style={styles.columnIconContainer}>
                      <FontAwesome6
                        name="indian-rupee-sign"
                        size={12}
                        color={Colors.primary_shades_bg_4}
                      />
                    </View>
                    <Text style={styles.columnValue}>
                      {urbanOrderInfo.order_value
                        ? `${urbanOrderInfo.order_value.toFixed(2)} lakhs`
                        : '-'}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        )}
        {isLoading ? (
          <View style={{flex: 1, marginTop: 6, paddingHorizontal: 10}}>
            <CustomUltraTableShimmer
              headerColumnNo={columns.length}
              tableRowNo={5}
              tableColumnNo={columns.length}
            />
          </View>
        ) : (
          <View style={{marginTop: 6, paddingHorizontal: 10}}>
            <CustomUltraTable
              data={urbanOrderDetails}
              columns={columns}
              enableGrouping={true}
              groupByField="od_sku_desc"
              scrollable={true}
              maxHeight={tableHeight}
              autoAdjustRowHeight={true}
              headerFontSize={10}
              fontSize={10}
            />
          </View>
        )}
      </View>
      {showActionButtons && (
        <View style={styles.actionButtonsContainer}>
          <View style={styles.buttonWrapper}>
            <View style={styles.buttonContainer}>
              <CustomButtons
                title="Reject"
                onPress={() => openActionSheet('reject')}
                isAPICall={false}
                disabled={false}
                radius={6}
                fontSize={12}
                paddingVertical={8}
                paddingHorizontal={12}
                type={'Flat'}
                bgColor={Colors.primary_shades_bg_5}
                fontFamily={Fonts.PoppinsMedium}
                useGradient={true}
                gradientColors={[Colors.color_dark_red, Colors.color_Soft_red]}
              />
            </View>
            <View style={styles.buttonContainer}>
              <CustomButtons
                title="Approve"
                onPress={() => openActionSheet('approve')}
                isAPICall={false}
                disabled={false}
                radius={6}
                fontSize={12}
                paddingVertical={8}
                paddingHorizontal={12}
                type={'Flat'}
                useGradient={true}
                bgColor={Colors.primary_shades_bg_5}
                fontFamily={Fonts.PoppinsMedium}
                gradientColors={[
                  Colors.color_medium_green,
                  Colors.color_greenBlue,
                ]}
              />
            </View>
          </View>
        </View>
      )}
      {isVisible && (
        <CustomBottomSheet
          isVisible={isVisible}
          onClose={() => setIsVisible(false)}
          sheetTitle={`Order ${
            actionFlag === 'approve' ? 'Approval' : 'Rejection'
          } Reason`}
          hideCloseButton={true}>
          <View style={{paddingBottom: keyboardHeight}}>
            <CustomInputField
              label="Reason"
              requiredStar={actionFlag === 'reject' ? true : false}
              placeholder="Enter here..."
              value={reason}
              onChangeText={(text: string) => {
                setReason(text.trim());
                if (text.trim() !== '') {
                  setReasonValid('');
                }
              }}
              error={reasonValid}
              multiline={true}
              isFloatingLabel={false}
            />
            <View style={styles.fixedButton}>
              <View style={{width: '48%'}}>
                <CustomButton
                  title={'Cancel'}
                  onPress={() => setIsVisible(false)}
                  type={'Stroked'}
                  key={'cancel'}
                  paddingVertical={10}
                  paddingHorizontal={5}
                  fontSize={13}
                  disabled={false}
                  bgColor={Colors.primary_shades_bg_2}
                  isAPICall={false}
                  radius={8}
                />
              </View>
              <View style={{width: '48%'}}>
                <CustomButton
                  title={'Submit'}
                  onPress={onSubmit}
                  type={'Flat'}
                  key={'submit'}
                  paddingVertical={10}
                  paddingHorizontal={5}
                  fontSize={13}
                  disabled={false}
                  bgColor={Colors.primary_shades_bg_2}
                  isAPICall={false}
                  radius={8}
                />
              </View>
            </View>
          </View>
        </CustomBottomSheet>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  modernCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 3,
    marginBottom: 2,
  },
  gradientHeader: {
    borderRadius: 8,
  },
  orderHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  iconWrapper: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.full_white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  headerTextWrapper: {
    flex: 1,
  },
  orderIdText: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.full_white,
    lineHeight: 17,
    marginBottom: 0,
  },
  siteAddressText: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.full_white + 'DD',
    lineHeight: 13,
  },
  modernCardBody: {
    padding: 8,
    backgroundColor: Colors.full_white,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 0,
  },
  infoIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: Colors.primary_tints_bg_10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 8,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_dark_gray,
    marginBottom: 1,
    textTransform: 'uppercase',
    letterSpacing: 0.2,
  },
  infoValue: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
    lineHeight: 16,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.primary_tints_bg_8,
    marginVertical: 6,
  },
  twoColumnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  columnItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  verticalDivider: {
    width: 1,
    backgroundColor: Colors.primary_tints_bg_8,
    marginHorizontal: 4,
  },
  columnIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 5,
    backgroundColor: Colors.primary_tints_bg_10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 5,
  },
  columnContent: {
    flex: 1,
  },
  columnLabel: {
    fontSize: 8,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_dark_gray,
    marginBottom: 1,
    textTransform: 'uppercase',
    letterSpacing: 0.2,
  },
  columnValue: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
    lineHeight: 16,
    flex: 1,
  },
  valueHighlight: {
    color: Colors.color_medium_green,
  },
  valueLakhs: {
    fontSize: 8,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_dark_gray,
    marginTop: 0,
  },
  actionButtonsContainer: {
    marginTop: 12,
  },
  buttonWrapper: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
    padding: 5,
  },
  buttonContainer: {
    flex: 1,
  },
  fixedButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
});

export default UrbanOrderDetails;
