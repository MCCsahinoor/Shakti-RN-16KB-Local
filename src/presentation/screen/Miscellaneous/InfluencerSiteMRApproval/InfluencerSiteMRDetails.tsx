import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Linking,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomCards from '../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import { InfluencerSiteApprovalRepository } from '../../../../infrastructure/repositories/InfluencerSiteApproval/InfluencerSiteApprovalRepository';
import { GetMaterialReqDtlsUseCase } from '../../../../domain/useCases/InfluencerSiteApproval/GetMaterialReqDtlsUseCase';
import { MaterialReqListItem } from '../../../../domain/entities/InfluencerSiteApproval/MaterialReqListResponse.entities';
import { GetMaterialReqCategoryListUseCase } from '../../../../domain/useCases/InfluencerSiteApproval/GetMaterialReqCategoryListUseCase';
import { ApproveMaterialReqUseCase } from '../../../../domain/useCases/InfluencerSiteApproval/ApproveMaterialReqUseCase';
import { useCallback, useMemo, useState } from 'react';
import {
  IApproveMaterialReqParams,
  IGetMaterialReqDtlsParams,
} from '../../../../domain/repositories/IInfluencerSiteApprovalRepository';
import { useFocusEffect } from '@react-navigation/native';
import { MaterialReqDtlItem } from '../../../../domain/entities/InfluencerSiteApproval/MaterialReqDtlsResponse.entities';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import { formatIndianCurrency } from '../../../utils/formatIndianCurrency';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';
import InfluencerSiteMRApprovalItem from './Components/InfluencerSiteMRApprovalItem';
import { SiteMaterialReqApprovalItem } from '../../../../domain/entities/InfluencerSiteApproval/SiteMaterialReqApprovalGetListResponse.entities';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppDispatch } from '../../../store';
import { useDispatch } from 'react-redux';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

const InfluencerSiteMRDetails = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const {
    MRItem,
    MRStatus,
    ApprovalItem,
  }: {
    MRItem: MaterialReqListItem;
    MRStatus: string;
    ApprovalItem: SiteMaterialReqApprovalItem;
  } = route.params || {};
  const getMaterialReqDetailsUseCase = new GetMaterialReqDtlsUseCase(
    new InfluencerSiteApprovalRepository(),
  );
  const getMaterialReqCategoryListUseCase =
    new GetMaterialReqCategoryListUseCase(
      new InfluencerSiteApprovalRepository(),
    );
  const approveMaterialReqUseCase = new ApproveMaterialReqUseCase(
    new InfluencerSiteApprovalRepository(),
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [materialReqDetails, setMaterialReqDetails] = useState<
    MaterialReqDtlItem[]
  >([]);
  const [materialReqCategoryList, setMaterialReqCategoryList] = useState<any[]>(
    [],
  );
  const [pendg_val, setPendgVal] = useState(0);
  const [apprvg_val, setApprvgVal] = useState(0);
  const dispatch = useDispatch<AppDispatch>();

  useFocusEffect(
    useCallback(() => {
      getMaterialReqDetails();
      getMaterialReqCategoryList();
    }, []),
  );

  const recomputeTotals = (list: MaterialReqDtlItem[]) => {
    let pending = 0;
    let approving = 0;
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const proposedVal =
        (Number(item.AspValue) || 0) * (Number(item.Quantity) || 0);
      const approvedVal =
        (Number(item.AspValue) || 0) *
        (Number(item.ApprovedQty ?? item.Quantity) || 0);
      pending += proposedVal;
      approving += approvedVal;
    }
    setPendgVal(pending);
    setApprvgVal(approving);
  };

  const getMaterialReqDetails = async () => {
    try {
      setIsLoading(true);
      const params: IGetMaterialReqDtlsParams = {
        lmd_id: MRItem.LmmId.toString(),
      };
      const response = await getMaterialReqDetailsUseCase.execute(params);
      const details: MaterialReqDtlItem[] = response?.Details || [];
      console.log('Details: ', details);
      // Initialize ApprovedQty based on MRStatus
      details.forEach(d => {
        if (MRStatus === 'A') {
          d.ApprovedQty = d.ApprovedQty;
        } else if (MRStatus === 'P') {
          d.ApprovedQty = d.Quantity;
        } else {
          d.ApprovedQty = d.ApprovedQty ?? d.Quantity;
        }
      });

      // Copy array to trigger state update while preserving class instances
      setMaterialReqDetails([...details]);
      recomputeTotals(details);
    } catch (error) {
      console.log('Error: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getMaterialReqCategoryList = async () => {
    try {
      const response = await getMaterialReqCategoryListUseCase.execute();
      setMaterialReqCategoryList(response);
    } catch (error) {
      console.log('Error: ', error);
    }
  };

  const valueChanged = (index: number, text: string) => {
    const updated = [...materialReqDetails];
    const item = updated[index];
    if (item) {
      const proposedQty = Number(item.Quantity) || 0;
      let nextQty = Number(text);
      let clamped = false;
      if (isNaN(nextQty)) {
        nextQty = 0;
        clamped = true;
      }
      if (nextQty < 0) {
        nextQty = 0;
        clamped = true;
      }
      if (nextQty > proposedQty) {
        nextQty = proposedQty;
        clamped = true;
      }
      if (clamped) {
        CommonToastModel(
          'error',
          `Approved quantity must be between 0 and ${proposedQty}`,
        );
        return;
      }
      item.ApprovedQty = nextQty;
      setMaterialReqDetails(updated);
      recomputeTotals(updated);
    }
  };

  const getTotalPacketValA = useMemo(() => {
    return materialReqDetails.reduce((sum, r) => {
      return (
        sum +
        (Number(r.PackCode) || 0) * (Number(r.ApprovedQty ?? r.Quantity) || 0)
      );
    }, 0);
  }, [materialReqDetails]);

  const getTotalPacketValP = useMemo(() => {
    return materialReqDetails.reduce((sum, r) => {
      return sum + (Number(r.PackCode) || 0) * (Number(r.Quantity) || 0);
    }, 0);
  }, [materialReqDetails]);

  const approveMR = async () => {
    try {
      setIsSubmitting(true);
      const json: any = {
        lead_id: MRItem.LeadId,
        lmm_id: MRItem.LmmId,
        material_dtl: [],
      };
      for (let i = 0; i < materialReqDetails.length; i++) {
        const row = materialReqDetails[i];
        json.material_dtl.push({
          srl_no: row.SerialNo,
          cat_code: row.CategoryCode,
          grp_code: row.GroupCode,
          pkt_code: row.PackCode,
          product: '',
          quantity: row.ApprovedQty ?? row.Quantity,
          aprv_yn: 'A',
          aprv_pkt: row.PackCode,
          aprv_qty: row.ApprovedQty ?? row.Quantity,
        });
      }
      const params: IApproveMaterialReqParams = {
        JsonData: JSON.stringify(json),
      };
      console.log('JsonData: ', params.JsonData);
      const res = await approveMaterialReqUseCase.execute(params);
      if (res?.ValidUserYN === 'Y') {
        if (res?.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            res?.Msg || 'MR Submitted Successfully',
            3000,
          );
          navigation.navigate('DrawerStack', {
            screen: COMMON_APP_ROUTE_NAME.InfluencerSiteMRApproval,
          });
        } else {
          CommonToastModel('error', res?.Msg || 'MR Not Submitted', 3000);
        }
      } else {
        CommonToastModel('error', res?.Msg || 'Invalid User', 3000);
      }
    } catch (error) {
      dispatch(hideAlert());
      setIsSubmitting(false);
      console.log('Error: ', error);
    } finally {
      dispatch(hideAlert());
      setIsSubmitting(false);
    }
  };

  const handleSubmit = () => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: `Influencer Site MR`,
        subHeaderText: 'Are you sure you want to submit?',
        confirmActionButtonText: 'YES',
        skipButtonText: 'NO',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          approveMR();
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        headerTitle={'MR Details'}
        borderRadius={10}
        navigation={navigation}
      />
      {/* {!!ApprovalItem && (
        <View style={{marginHorizontal: 10, marginTop: 10}}>
          <InfluencerSiteMRApprovalItem
            item={ApprovalItem}
            hideNavigateIcon={true}
          />
        </View>
      )} */}
      {isLoading ? (
        <View style={{ flex: 1, padding: 10 }}>
          <CustomUltraTableShimmer
            showOpeningBalanceRow={true}
            showPagination={false}
            showTableRow={true}
            headerColumnNo={4}
            tableRowNo={6}
            tableColumnNo={4}
          />
        </View>
      ) : (
        <KeyboardAwareScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={100}
          enableOnAndroid={true}>
          {materialReqDetails.length > 0 && (
            <CustomCards>
              {/* Table Header with Gradient */}
              <LinearGradient
                colors={[
                  Colors.primary_shades_bg_3,
                  Colors.primary_shades_bg_5,
                ]}
                style={stylesIn.tableHeader}>
                <View style={stylesIn.tableHeaderContent}>
                  <Text
                    style={[stylesIn.headerText, { flex: 2, textAlign: 'center' }]}>
                    PROPOSED
                  </Text>
                  <Text
                    style={[stylesIn.headerText, { flex: 2, textAlign: 'center' }]}>
                    APPROVED
                  </Text>
                  <Text
                    style={[stylesIn.headerText, { flex: 2, textAlign: 'right' }]}>
                    VOL
                  </Text>
                  <Text
                    style={[stylesIn.headerText, { flex: 2, textAlign: 'right' }]}>
                    VAL
                  </Text>
                </View>
              </LinearGradient>

              {/* Table Content */}
              {materialReqDetails.map((vals, i) => {
                const pktDesc = vals.PackDescription;
                const catDesc = vals.CategoryDescription;
                const grpDesc = vals.GroupDescription;
                const packetCode = vals.PackCode;
                const proposedQty = vals.Quantity;
                const approvedQty = vals.ApprovedQty ?? vals.Quantity;
                const vol =
                  (Number(packetCode) || 0) * (Number(approvedQty) || 0);
                const val =
                  (Number(vals.AspValue) || 0) * (Number(approvedQty) || 0);

                return (
                  <View key={`${vals.LmdId}-${vals.SerialNo}-${i}`}>
                    <View style={stylesIn.categoryRow}>
                      <View style={stylesIn.categoryLeft}>
                        <FontAwesome
                          name="cube"
                          size={12}
                          color={Colors.full_white}
                          style={stylesIn.categoryIcon}
                        />
                        <Text style={stylesIn.categoryText}>
                          {catDesc} - {grpDesc}
                        </Text>
                      </View>

                      <View style={stylesIn.pktPillContent}>
                        <FontAwesome
                          name="box-open"
                          size={10}
                          color={Colors.full_white}
                          style={stylesIn.pktPillIcon}
                        />
                        <Text style={stylesIn.pktPillText}>{pktDesc}</Text>
                      </View>

                    </View>
                    <View
                      style={[
                        stylesIn.tableRowStyle,
                        stylesIn.proposedRow,
                        i === materialReqDetails.length - 1 &&
                        stylesIn.noBottomBorder,
                      ]}>
                      <View style={stylesIn.packCell}>
                        <Text
                          style={[stylesIn.cellText, { textAlign: 'center' }]}>
                          {String(proposedQty ?? 0)}
                        </Text>
                      </View>

                      <View style={stylesIn.nopCell}>
                        <TextInput
                          style={stylesIn.tableInput}
                          value={String(approvedQty ?? 0)}
                          onChangeText={t => valueChanged(i, t)}
                          keyboardType="numeric"
                          editable={MRStatus === 'P'}
                        />
                      </View>
                      <View style={stylesIn.volCell}>
                        <Text
                          style={[stylesIn.numericText, { textAlign: 'right' }]}>
                          {vol.toString()}
                        </Text>
                      </View>
                      <View style={stylesIn.valCell}>
                        <Text
                          style={[stylesIn.numericText, { textAlign: 'right' }]}>
                          {formatIndianCurrency(val)}
                        </Text>
                      </View>
                    </View>
                  </View>
                );
              })}
            </CustomCards>
          )}
          {materialReqDetails.length > 0 && (
            <CustomCards>
              <LinearGradient
                colors={[Colors.GreenColor, Colors.color_dark_green]}
                style={stylesIn.tableHeader}>
                <Text style={stylesIn.headerText}>TOTAL</Text>
              </LinearGradient>
              <View style={stylesIn.tableRowStyle}>
                <View style={stylesIn.labelCell}>
                  <Text style={stylesIn.wrapText}>PROPOSED</Text>
                </View>
                <View style={stylesIn.volumeCell}>
                  <Text style={stylesIn.colTitle}>{getTotalPacketValP}</Text>
                </View>
                <View style={stylesIn.valueCell}>
                  <Text style={stylesIn.colTitle}>
                    {formatIndianCurrency(pendg_val)}
                  </Text>
                </View>
              </View>
              <View style={[stylesIn.tableRowStyle, stylesIn.noBottomBorder]}>
                <View style={stylesIn.labelCell}>
                  <Text style={[stylesIn.wrapText, { color: Colors.GreenColor }]}>
                    APPROVED
                  </Text>
                </View>
                <View style={stylesIn.volumeCell}>
                  <Text style={[stylesIn.colTitle, { color: Colors.GreenColor }]}>
                    {getTotalPacketValA}
                  </Text>
                </View>
                <View style={stylesIn.valueCell}>
                  <Text style={[stylesIn.colTitle, { color: Colors.GreenColor }]}>
                    {formatIndianCurrency(apprvg_val)}
                  </Text>
                </View>
              </View>
            </CustomCards>
          )}
        </KeyboardAwareScrollView>
      )}
      {MRStatus === 'P' && (
        <CustomButton
          title="SUBMIT"
          onPress={handleSubmit}
          isAPICall={false}
          disabled={isSubmitting}
          radius={0}
          fontSize={14}
          paddingVertical={12}
          paddingHorizontal={0}
          type="Flat"
          bgColor={Colors.primary_shades_bg_4}
          useGradient={true}
          gradientColors={[
            Colors.primary_shades_bg_3,
            Colors.primary_shades_bg_5,
          ]}
          iconName="send-o"
          iconFamily="FontAwesome"
          iconPosition="left"
        />
      )}
    </View>
  );
};

export default InfluencerSiteMRDetails;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  content: {
    padding: 10,
    paddingBottom: 100,
  },
});

const stylesIn = StyleSheet.create({
  tableHeader: {
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  tableHeaderContent: {
    flexDirection: 'row',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    height: 35,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  headerText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 16,
    paddingVertical: 10,
  },
  categoryRow: {
    backgroundColor: Colors.primary_tints_bg_1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  categoryIcon: {
    marginRight: 8,
  },
  pktBadge: {
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: Colors.full_white,
    borderWidth: 1,
    borderColor: Colors.GreenColor,
  },
  pktBadgeText: {
    color: Colors.GreenColor,
    fontSize: 11,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  pktBadgeInline: {
    color: Colors.GreenColor,
    backgroundColor: Colors.full_white,
    borderWidth: 1,
    borderColor: Colors.GreenColor,
    borderRadius: 999,
    overflow: 'hidden',
    paddingHorizontal: 8,
    paddingVertical: 2,
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 11,
  },
  pktPill: {

  },
  pktPillContent: {
    backgroundColor: Colors.primary_shades_bg_5 + '80',
    paddingHorizontal: 12,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: Colors.full_white + '80',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    position: 'relative',
    zIndex: 10,
  },
  pktPillIcon: {
    marginRight: 6,
  },
  pktPillText: {
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    lineHeight: 16,
  },
  categoryText: {
    textAlign: 'left',
    fontSize: 11,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 16,
    flex: 1,
    flexWrap: 'wrap',
    flexShrink: 1,
    paddingRight: 5,
  },
  pktHighlight: {
    color: Colors.GreenColor,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  tableRowStyle: {
    flexDirection: 'row',
    minHeight: 30,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.primary_shades_bg_5 + '40',
  },
  packCell: {
    flex: 2,
    paddingVertical: 8,
  },
  nopCell: {
    flex: 2,
    paddingVertical: 8,
  },
  volCell: {
    flex: 2,
    paddingVertical: 8,
    alignItems: 'flex-end',
  },
  valCell: {
    flex: 2,
    paddingVertical: 8,
    alignItems: 'flex-end',
  },
  labelCell: {
    flex: 4,
    paddingVertical: 8,
  },
  volumeCell: {
    flex: 2,
    paddingVertical: 8,
    alignItems: 'flex-end',
  },
  valueCell: {
    flex: 2,
    paddingVertical: 8,
    alignItems: 'flex-end',
  },
  cellText: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsMedium,
  },
  numericText: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsMedium,
  },
  wrapText: {
    flex: 1,
    flexWrap: 'wrap',
    color: Colors.primary_shades_bg_3,
    fontSize: 12,
    lineHeight: 12,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  colTitle: {
    color: Colors.primary_shades_bg_3,
    fontSize: 12,
    lineHeight: 14,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  tableInput: {
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '40',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontSize: 10,
    textAlign: 'center',
  },
  approvedRow: {
    backgroundColor: Colors.GreenColor + '20',
    borderLeftWidth: 4,
    borderLeftColor: Colors.GreenColor,
  },
  proposedRow: {
    backgroundColor: Colors.primary_tints_bg_10,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary_shades_bg_3,
  },
  noBottomBorder: {
    borderBottomWidth: 0,
  },
});
