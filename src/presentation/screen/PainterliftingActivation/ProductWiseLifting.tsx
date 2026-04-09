import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import CustomButton from '../../components/AllInputs/CustomButtons';
import ProductWiseLiftingItem from './component/ProductWiseLiftingItem';
import { hideAlert, showAlertWithCallbacks } from '../../store/reducers/alertSlice';
import { AppDispatch } from '../../store';
import { PainterliftingActivationRepository } from '../../../infrastructure/repositories/PainterliftingActivation/PainterliftingActivationRepo.repositories';
import { SubmitSlcApprovalDataUseCase } from '../../../domain/useCases/PainterliftingActivation/SubmitSlcApprovalData.useCase';
import { useUserDetails } from '../../hooks/userDetailsHooks';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import NoDataFound from '../../components/NoDataFound';
import PainterliftingActivationShimmer from './component/PainterliftingActivationShimmer';
import { I_slcProductList, I_slcProductList_Request, I_SubmitSlcApprovalData_Request, I_SubmitSlcApprovalData_Res } from '../../../domain/repositories/IPainterliftingActivationRepository';
import { sclProductListEntity } from '../../../domain/entities/PainterliftingActivation/slcProductList.entities';
import { Colors, Fonts } from '../../theme/theme';
import { SlcProductListUseCase } from '../../../domain/useCases/PainterliftingActivation/SlcProductList.useCase';

const painterliftingActivationRepository = new PainterliftingActivationRepository();
const slcProductListUseCase = new SlcProductListUseCase(painterliftingActivationRepository);
const submitSlcApprovalDataUseCase = new SubmitSlcApprovalDataUseCase(painterliftingActivationRepository);

const ProductWiseLifting: React.FC<{ navigation: any; route: any }> = ({ navigation, route }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { painterCode, status } = route.params || {};
  const { userDetails, fetchUserDetails } = useUserDetails();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<sclProductListEntity[]>([]);
  const [approvalSelections, setApprovalSelections] = useState<{ trx_id: string; approval_status: 'A' | 'R' }[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  // ********* Fetch data from API ********* //
  const fetchData = useCallback(async () => {
    if (!painterCode) return;
    try {
      setIsLoading(true);
      const details = await fetchUserDetails();
      const dlrCode = details?.default_dlr_code ?? userDetails?.default_dlr_code;
      if (!dlrCode) return;
      const data: I_slcProductList_Request = {
        "dlr_code": dlrCode,
        "painter_code": painterCode,
        "status": status
      }
      const result: I_slcProductList = await slcProductListUseCase.execute(data);
      if (result && result.data && result.data.length > 0) {
        setData(result.data);
      } else {
        setData([]);
      }
    } catch (error: any) {
      CommonToastModel('error', error?.message ?? 'Something went wrong', 5000);
    } finally {
      setIsLoading(false);
    }
  }, [painterCode, fetchUserDetails, userDetails?.default_dlr_code]);

  useFocusEffect(
    useCallback(() => {
      fetchData();
      return () => {
        setData([]);
        setApprovalSelections([]);
        setExpandedSections({});
      };
    }, [fetchData, painterCode, status]),
  );

  // ********* Handle selection change ********* //
  const handleSelectionChange = (trxId: string, approvalStatus: 'A' | 'R') => {
    setApprovalSelections((prev) => {
      const existing = prev.findIndex((x) => x.trx_id === trxId);
      const updated = [...prev];
      if (existing >= 0) {
        updated[existing] = { trx_id: trxId, approval_status: approvalStatus };
      } else {
        updated.push({ trx_id: trxId, approval_status: approvalStatus });
      }
      return updated;
    });
  };

  // ********* Handle reset ********* //
  const handleReset = () => {
    setApprovalSelections([]);
  };

  // ********* Get pending items ********* //
  const pendingItems = data.filter((item) => item.ApprovalStatus === 'Pending' || item.ApprovalStatus === 'P');

  // ********* Automatically select all pending items when the page loads ********* //
  useEffect(() => {
    if (pendingItems.length > 0 && (status === 'Pending' || status === 'P')) {
      setApprovalSelections(
        pendingItems.map((item) => ({ trx_id: item.TrxId, approval_status: 'A' as const }))
      );
    }
  }, [data, status]);

  // ********* Group products by product name ********* //
  const groupedByProduct = useMemo(() => {
    const groups = data.reduce<Record<string, sclProductListEntity[]>>((acc, item) => {
      const name = item.ProductName || 'Unknown';
      if (!acc[name]) acc[name] = [];
      acc[name].push(item);
      return acc;
    }, {});
    return Object.entries(groups).map(([productName, items]) => ({
      title: productName,
      data: items,
    }));
  }, [data]);

  // ********* Toggle section ********* //
  const toggleSection = (productName: string) => {
    setExpandedSections((prev) => ({ ...prev, [productName]: !(prev[productName] ?? true) }));
  };

  // ********* Handle accept all ********* //
  const handleAcceptAll = () => {
    const allAccepted: { trx_id: string; approval_status: 'A' | 'R' }[] = pendingItems.map((item) => ({
      trx_id: item.TrxId,
      approval_status: 'A',
    }));
    setApprovalSelections(allAccepted);
  };

  // ********* Handle reject all ********* //
  const handleRejectAll = () => {
    const allRejected: { trx_id: string; approval_status: 'A' | 'R' }[] = pendingItems.map((item) => ({
      trx_id: item.TrxId,
      approval_status: 'R',
    }));
    setApprovalSelections(allRejected);
  };

  // ********* Handle accept all for a product ********* //
  const handleAcceptAllForProduct = (productItems: sclProductListEntity[]) => {
    const productPendingIds = productItems
      .filter((i) => i.ApprovalStatus === 'Pending' || i.ApprovalStatus === 'P')
      .map((i) => i.TrxId);
    setApprovalSelections((prev) => {
      const others = prev.filter((x) => !productPendingIds.includes(x.trx_id));
      const productAccepted = productPendingIds.map((trx_id) => ({ trx_id, approval_status: 'A' as const }));
      return [...others, ...productAccepted];
    });
  };

  // ********* Handle reject all for a product ********* //
  const handleRejectAllForProduct = (productItems: sclProductListEntity[]) => {
    const productPendingIds = productItems
      .filter((i) => i.ApprovalStatus === 'Pending' || i.ApprovalStatus === 'P')
      .map((i) => i.TrxId);
    setApprovalSelections((prev) => {
      const others = prev.filter((x) => !productPendingIds.includes(x.trx_id));
      const productRejected = productPendingIds.map((trx_id) => ({ trx_id, approval_status: 'R' as const }));
      return [...others, ...productRejected];
    });
  };

  // ********* Submit approval data ********* //
  const submitApprovalData = async () => {
    try {
      dispatch(hideAlert());
      const details = await fetchUserDetails();
      const dlrCode = details?.default_dlr_code ?? userDetails?.default_dlr_code;
      if (!dlrCode) {
        CommonToastModel('error', 'Dealer code not found', 3000);
        return;
      }
      setIsSubmitting(true);
      const payload: I_SubmitSlcApprovalData_Request = {
        dlr_code: dlrCode,
        painter_code: painterCode,
        approval_data: approvalSelections,
      };
      const result: I_SubmitSlcApprovalData_Res = await submitSlcApprovalDataUseCase.execute(payload);
      if (result?.ValidUserYN === 'Y' || result?.NoOfRecord > 0) {
        CommonToastModel('success', result?.Msg ?? 'Submitted successfully', 3000);
        setApprovalSelections([]);
        fetchData();
      } else {
        CommonToastModel('error', result?.Msg ?? 'Something went wrong', 5000);
      }
    } catch (error: any) {
      CommonToastModel('error', error?.message ?? 'Something went wrong', 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ********* Handle submit ********* //
  const handleSubmit = () => {
    if (approvalSelections.length === 0) {
      CommonToastModel('error', 'Please select Accept or Reject for at least one item', 3000);
      return;
    }
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Submit Approval',
        subHeaderText: `Are you sure you want to submit ${approvalSelections.length} item(s)?`,
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: submitApprovalData,
        onSkip: () => dispatch(hideAlert()),
      }) as any,
    );
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <CustomInnerPageHeader
          navigation={navigation}
          headerTitle="Product Wise Lifting"
        />
        <PainterliftingActivationShimmer />
      </View>
    );
  }


  return (
    <View style={styles.container}>
      <View style={{ backgroundColor: Colors.primary_shades_bg_5 }}>
        <CustomInnerPageHeader
          navigation={navigation}
          headerTitle="Product Wise Lifting"
        />
      </View>
      {data && data.length > 0 && (
        <React.Fragment>
          <View style={styles.painterCardWrapper}>
            <View style={styles.painterCardContent}>
              <Text style={styles.painterName}>{data[0]?.PainterName}</Text>
              <View style={styles.painterInfoRow}>
                <View style={styles.infoItem}>
                  <Ionicons name="person" size={14} color={Colors.full_white + '90'} />
                  <Text style={styles.infoText}>{data[0].PainterCode}</Text>
                </View>
                {data[0].PainterMobile ? (
                  <View style={styles.infoItem}>
                    <Ionicons name="bookmarks" size={14} color={Colors.full_white + '90'} />
                    <Text style={styles.infoText}>Total {(status === 'Pending' || status === 'P') ? 'Pending' : (status === 'Rejected' || status === 'R') ? 'Rejected' : 'Approved'} Count: {data.length}</Text>
                  </View>
                ) : null}
              </View>
            </View>
          </View>
          {pendingItems.length > 0 && (status === 'Pending' || status === 'P') && (
            <View style={styles.bulkActions}>
              <Text style={styles.bulkActionsLabel}>Select All:</Text>
              <View style={styles.bulkRadioContainer}>
                <TouchableOpacity style={styles.bulkRadioRow} onPress={handleAcceptAll} activeOpacity={0.7} >
                  <View style={[styles.bulkRadioOuter, approvalSelections.length === pendingItems.length && approvalSelections.every((s) => s.approval_status === 'A') && styles.bulkRadioOuterSelected]}>
                    {approvalSelections.length === pendingItems.length && approvalSelections.every((s) => s.approval_status === 'A') && <View style={styles.bulkRadioInner} />}
                  </View>
                  <Text style={styles.bulkRadioLabel}>Accept</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.bulkRadioRow} onPress={handleRejectAll} activeOpacity={0.7} >
                  <View style={[styles.bulkRadioOuter, approvalSelections.length === pendingItems.length && approvalSelections.every((s) => s.approval_status === 'R') && styles.bulkRadioOuterSelected]}>
                    {approvalSelections.length === pendingItems.length && approvalSelections.every((s) => s.approval_status === 'R') && <View style={styles.bulkRadioInner} />}
                  </View>
                  <Text style={styles.bulkRadioLabel}>Reject </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </React.Fragment>
      )}


      {data && data.length > 0 && (
        <View style={styles.content}>
          <FlatList
            data={groupedByProduct}
            keyExtractor={(item) => item.title}
            renderItem={({ item: section }) => {
              const isExpanded = expandedSections[section.title] ?? true;
              return (
                <View style={styles.accordionWrapper}>
                  <TouchableOpacity
                    style={styles.sectionHeader}
                    onPress={() => toggleSection(section.title)}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={isExpanded ? 'chevron-down' : 'chevron-forward'}
                      size={20}
                      color={Colors.primary_tints_bg_6}
                    />
                    <Text style={styles.sectionHeaderText}>{section.title}</Text>
                    <Text style={styles.sectionHeaderCount}>({section.data.length})</Text>
                  </TouchableOpacity>
                  {isExpanded && (
                    <View style={styles.accordionContent}>
                      {(status === 'Pending' || status === 'P') &&
                        section.data.some((i) => i.ApprovalStatus === 'Pending' || i.ApprovalStatus === 'P') ? (
                        <View style={{ ...styles.productWiseActions, marginBottom: 8, justifyContent: 'space-between' }}>
                          <Text style={styles.productWiseActionsLabel}>Select Token:</Text>
                          <View style={styles.productWiseRadioContainer}>
                            <TouchableOpacity
                              style={styles.productWiseRadioRow}
                              onPress={() => handleAcceptAllForProduct(section.data)}
                              activeOpacity={0.7}
                            >
                              <View
                                style={[
                                  styles.productWiseRadioOuter,
                                  section.data
                                    .filter((i) => i.ApprovalStatus === 'Pending' || i.ApprovalStatus === 'P')
                                    .every(
                                      (i) =>
                                        approvalSelections.find((s) => s.trx_id === i.TrxId)?.approval_status === 'A'
                                    ) && styles.productWiseRadioOuterSelected,
                                ]}
                              >
                                {section.data
                                  .filter((i) => i.ApprovalStatus === 'Pending' || i.ApprovalStatus === 'P')
                                  .every(
                                    (i) =>
                                      approvalSelections.find((s) => s.trx_id === i.TrxId)?.approval_status === 'A'
                                  ) && <View style={styles.productWiseRadioInner} />}
                              </View>
                              <Text style={styles.productWiseRadioLabel}>Accept All</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={styles.productWiseRadioRow}
                              onPress={() => handleRejectAllForProduct(section.data)}
                              activeOpacity={0.7}
                            >
                              <View
                                style={[
                                  styles.productWiseRadioOuter,
                                  section.data
                                    .filter((i) => i.ApprovalStatus === 'Pending' || i.ApprovalStatus === 'P')
                                    .every(
                                      (i) =>
                                        approvalSelections.find((s) => s.trx_id === i.TrxId)?.approval_status === 'R'
                                    ) && styles.productWiseRadioOuterSelected,
                                ]}
                              >
                                {section.data
                                  .filter((i) => i.ApprovalStatus === 'Pending' || i.ApprovalStatus === 'P')
                                  .every(
                                    (i) =>
                                      approvalSelections.find((s) => s.trx_id === i.TrxId)?.approval_status === 'R'
                                  ) && <View style={styles.productWiseRadioInner} />}
                              </View>
                              <Text style={styles.productWiseRadioLabel}>Reject All</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      ) : (
                        <View style={{ height: 13 }}></View>
                      )}
                      {section.data.map((item) => (
                        <View key={item.TrxId} style={styles.renderItemWrapper}>
                          <ProductWiseLiftingItem
                            item={item}
                            selectedValue={approvalSelections.find((x) => x.trx_id === item.TrxId)?.approval_status ?? null}
                            onSelectionChange={handleSelectionChange}
                          />
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              );
            }}
            style={styles.productList}
            contentContainerStyle={styles.productListContent}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}
      {data && data.length === 0 && (
        <NoDataFound isApiCall={true} />
      )}

      {data && data.length > 0 && (status === 'Pending' || status === 'P') && (
        <View style={styles.footer}>
          <View style={styles.footerButton}>
            <CustomButton
              title="Reset"
              onPress={handleReset}
              type="Stroked"
              paddingVertical={10}
              paddingHorizontal={24}
              fontSize={14}
              disabled={false}
              isAPICall={false}
              radius={0}
              bgColor={Colors.primary_shades_bg_5}
            />
          </View>
          <View style={styles.footerButton}>
            <CustomButton
              title="Submit"
              onPress={handleSubmit}
              type="Flat"
              disabled={isSubmitting}
              isAPICall={isSubmitting}
              paddingVertical={10}
              paddingHorizontal={24}
              fontSize={14}
              radius={0}
              bgColor={Colors.primary_shades_bg_5}
              useGradient={true}
              gradientColors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            />
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    marginTop: 0
  },
  bulkActions: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 12,
    alignItems: 'center',
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    borderBottomWidth: 1,
    borderBottomColor: Colors.full_whiteLThree,
  },
  bulkActionsLabel: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_6,
    lineHeight: 18,
  },
  bulkRadioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  bulkRadioRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bulkRadioOuter: {
    height: 18,
    width: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  bulkRadioOuterSelected: {
    borderColor: Colors.primary_shades_bg,
  },
  bulkRadioInner: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary_shades_bg,
  },
  bulkRadioLabel: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_6,
    lineHeight: 18,
  },
  painterCardWrapper: {
    paddingHorizontal: 10,
    paddingTop: 0,
    paddingBottom: 0,
    backgroundColor: Colors.primary_shades_bg_5,
    marginBottom: 0,
  },
  painterCardContent: {
    padding: 12,
  },
  painterName: {
    fontSize: 16,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.full_white,
  },
  painterInfoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignContent: 'center'
  },
  infoText: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.full_white + '90',
    lineHeight: 18,
  },
  accordionWrapper: {
    backgroundColor: Colors.primary_shades_bg_5 + '12',
    marginHorizontal: 10,
    marginTop: 20,
    marginBottom: 4,
    borderRadius: 10,
    overflow: 'hidden',
  },
  accordionContent: {
    paddingHorizontal: 0,
    paddingBottom: 8,
    paddingTop: 0,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary_shades_bg_5,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_shades_bg_5,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 0,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary_shades_bg_5,
    gap: 8,
  },
  sectionHeaderText: {
    flex: 1,
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.full_white,
  },
  sectionHeaderCount: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.full_white,
    lineHeight: 18,
  },
  productWiseActions: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 12,
    alignItems: 'center',
    backgroundColor: Colors.primary_shades_bg_5 + '10',
    borderBottomWidth: 1,
    borderBottomColor: Colors.full_whiteLThree,
  },
  productWiseActionsLabel: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_6,
    lineHeight: 18,
  },
  productWiseRadioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  productWiseRadioRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productWiseRadioOuter: {
    height: 16,
    width: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  productWiseRadioOuterSelected: {
    borderColor: Colors.primary_shades_bg,
  },
  productWiseRadioInner: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary_shades_bg,
  },
  productWiseRadioLabel: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_6,
    lineHeight: 18,
  },
  renderItemWrapper: {
    marginBottom: 0,
  },
  productList: {
    flex: 1,
  },
  productListContent: {
    paddingHorizontal: 0,
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: 0,
    paddingVertical: 0,
    paddingBottom: 0,
    gap: 0,
    backgroundColor: Colors.full_white,
    borderTopWidth: 0,
    borderTopColor: Colors.full_whiteLThree,
  },
  footerButton: {
    flex: 1,
  },
});

export default ProductWiseLifting;
