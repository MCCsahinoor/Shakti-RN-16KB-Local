import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { Colors, Fonts } from '../../../theme/theme';
import { PainterAcceptReject } from '../../../../domain/entities/ContractorApproval/contractorApprovalData';
import CustomFlatList from '../../../components/CustomFlatList';
import { ContratorApprovalRepository } from '../../../../infrastructure/repositories/Painters/ContrctorApproval/contrctorApprovalRepository';
import { GetContrctorSubmitUseCase } from '../../../../domain/useCases/ContrctorApproval/contractorSubmit.UseCase';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { useNavigation } from '@react-navigation/native';
import CustomCards from '../../../components/CustomCards';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import PainterApprovalShimmerCard from './PainterApprovalShimmerCard';
import CustomSubmitModal from '../../../components/CustomSubmitModal';

interface PainterPendingProps {
  item: PainterAcceptReject[];
  refetch: () => void;
  selectedContractors: any[];
  onToggleSelect: (contractor: any) => void;
  selectAllChecked: boolean;
  onSelectAllChange: (checked: boolean) => void;
  hasSelectedContractors: boolean;
  bulkApproveRejectCall: (status: 'Y' | 'N') => void;
  isApiCall: boolean;
  PType: string;
}

const PainterApprovalList: React.FC<PainterPendingProps> = ({
  item,
  refetch,
  selectedContractors,
  onToggleSelect,
  selectAllChecked,
  onSelectAllChange,
  hasSelectedContractors,
  bulkApproveRejectCall,
  isApiCall,
  PType,
}) => {
  const contractorRepository = new ContratorApprovalRepository();
  const contractorApprovalUseCase = new GetContrctorSubmitUseCase(
    contractorRepository,
  );
  const dispatch = useDispatch<AppDispatch>();
  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    item || [],
    ['PainterCode', 'sm_lead_id'],
    {
      itemsPerPage: 10,
      initialPage: 1,
    },
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'Y' | 'N'>('Y');

  const handleApproveReject = (data: any, action: 'Y' | 'N') => {
    setStatus(action as 'Y' | 'N');
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: `Contractor ${action === 'Y' ? 'Approval' : 'Rejection'}`,
        subHeaderText: `Are you sure you want to ${action === 'Y' ? 'approve' : 'reject'
          } this painter?`,
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          dispatch(hideAlert());
          fetchContractorSubmit(data, action);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const fetchContractorSubmit = async (data: any, action: 'Y' | 'N') => {
    try {
      setIsSubmitting(true);
      const payload = {
        dealerCode: data.DlrCode,
        painterCode: data.PainterCode,
        approvedYN: action,
        p_type: PType,
      };
      const response: any = await contractorApprovalUseCase.execute(payload);
      if (response.ValidUserYN === 'Y' && response.NoOfRecord > 0) {
        CommonToastModel('success', response.Msg, 3000);
        await refetch();
      } else {
        CommonToastModel('error', response.Msg, 3000);
      }
    } catch (error) {
      console.log(error);
      CommonToastModel('error', 'Failed to update painter status', 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderSelectAllRow = () => (
    <View style={styles.selectAllRow}>
      <View style={styles.checkboxColumn}>
        <BouncyCheckbox
          size={16}
          fillColor={Colors.primary_shades_bg_5}
          unFillColor={Colors.primary_tints_bg_10}
          useBuiltInState={false}
          isChecked={selectAllChecked}
          onPress={() => onSelectAllChange(!selectAllChecked)}
        />
      </View>
      <View style={styles.selectAllTextColumn}>
        <Text style={styles.selectAllText}>Select All</Text>
        {hasSelectedContractors && (
          <Text style={styles.selectedCountText}>
            ({selectedContractors.length} selected)
          </Text>
        )}
      </View>
      {hasSelectedContractors && (
        <View style={styles.bulkActionColumn}>
          <TouchableOpacity
            style={styles.approveBtn}
            onPress={() => bulkApproveRejectCall('Y')}
            disabled={isApiCall}>
            <Ionicons
              name="checkmark-outline"
              size={12}
              color={Colors.color_dark_green}
              style={{ marginRight: 1 }}
            />
            <Text style={{ ...styles.buttonText, color: Colors.GreenColor }}>
              APPROVE
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.rejectBtn, { marginLeft: 4 }]}
            onPress={() => bulkApproveRejectCall('N')}
            disabled={isApiCall}>
            <Ionicons
              name="close-outline"
              size={12}
              color={Colors.RedColor}
              style={{ marginRight: 1 }}
            />
            <Text style={{ ...styles.buttonText, color: Colors.RedColor }}>
              REJECT
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  const renderItem = ({ item }: any) => {
    const isSelected = selectedContractors.some(
      c => c.PainterCode === item.PainterCode,
    );

    return (
      <View style={styles.rowContainer}>
        <CustomCards>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: 6,
              alignItems: 'center',
            }}>
            <View style={styles.checkboxContainer}>
              <BouncyCheckbox
                size={16}
                fillColor={Colors.primary_shades_bg_5}
                unFillColor={Colors.primary_tints_bg_10}
                useBuiltInState={false}
                isChecked={isSelected}
                onPress={() => onToggleSelect(item)}
              />
            </View>
            <View style={styles.infoSection}>
              <Text style={styles.name}>{item.PainterName}</Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 3,
                  alignContent: 'center',
                }}>
                <Ionicons
                  name="call"
                  size={11}
                  color={Colors.primary_shades_bg_6}
                />
                <Text style={styles.status}>{item.PainterMobile} </Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 3,
                  alignContent: 'center',
                }}>
                <Ionicons
                  name="information-circle"
                  size={11}
                  color={Colors.primary_shades_bg_6}
                />
                <Text style={styles.status}>Status: {item.status}</Text>
              </View>
            </View>
            <View style={styles.pointSection}>
              <Text style={styles.point}>
                {item.AcceptRejectPainterLwPoints}
              </Text>
            </View>
            <View style={styles.actionSection}>
              <TouchableOpacity
                style={styles.approveBtn}
                onPress={() => handleApproveReject(item, 'Y')}>
                <Ionicons
                  name="checkmark-outline"
                  size={12}
                  color={Colors.color_dark_green}
                  style={{ marginRight: 1 }}
                />
                <Text style={{ ...styles.buttonText, color: Colors.GreenColor }}>
                  APPROVE
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.rejectBtn}
                onPress={() => handleApproveReject(item, 'N')}>
                <Ionicons
                  name="close-outline"
                  size={12}
                  color={Colors.RedColor}
                  style={{ marginRight: 1 }}
                />
                <Text style={{ ...styles.buttonText, color: Colors.RedColor }}>
                  REJECT
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </CustomCards>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={{ width: 38 }} />
        <Text style={{ ...styles.headerText, flex: 3 }}>Painter Info.</Text>
        <Text style={{ ...styles.headerText, flex: 1, textAlign: 'center' }}>
          Point
        </Text>
        <Text style={{ ...styles.headerText, flex: 2, textAlign: 'center' }}>
          Action
        </Text>
      </View>
      {renderSelectAllRow()}
      <CustomFlatList
        data={loadMoreData}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
        // contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        //isApiCall={true}
        showShimmer={true}
        shimmerComponent={<PainterApprovalShimmerCard />}
        shimmerHeight={350}
        shimmerWidth="100%"
        shimmerBorderRadius={8}
        shimmerCount={1}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        hasMore={hasMore}
      />
      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title={`Contractor ${status === 'Y' ? 'Approval' : 'Rejection'}`}
        subtitle={`Please wait while we process your contractor ${status === 'Y' ? 'approval' : 'rejection'
          } request`}
      />
    </View>
  );
};

export default PainterApprovalList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
    paddingHorizontal: 10,
    paddingTop: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.primary_shades_bg_6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  rowContainer: {
    marginBottom: 6,
  },
  checkboxContainer: {
    width: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  headerText: {
    color: 'white',
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'left',
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 12,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 12,
    marginVertical: 5,
    borderRadius: 10,
    elevation: 2,
    // flex: 1,
    alignItems: 'center',
  },
  infoSection: {
    flex: 3,
  },
  name: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 1,
    color: Colors.primary_shades_bg_6,
  },
  status: {
    color: '#555',
    marginTop: 1,
    fontSize: 10,
    fontFamily: Fonts.PoppinsRegular,
  },
  pointSection: {
    // flex: 2,
    // alignItems: 'center',
  },
  point: {
    fontSize: 12,
    color: Colors.primary_shades_bg_3,
    justifyContent: 'center',
    marginRight: 20,
    fontWeight: 500,
  },
  actionSection: {
    flex: 2,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 4,
  },
  approveBtn: {
    borderWidth: 1,
    borderColor: Colors.GreenColor,
    backgroundColor: Colors.GreenColor + '20',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 4,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  rejectBtn: {
    borderWidth: 1,
    borderColor: Colors.RedColor,
    backgroundColor: Colors.RedColor + '20',
    paddingVertical: 3,
    paddingHorizontal: 12,
    borderRadius: 4,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  buttonText: {
    fontSize: 9,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 14,
  },
  selectAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 6,
  },
  checkboxColumn: {
    width: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectAllTextColumn: {
    flex: 1,
    marginLeft: 4,
  },
  selectAllText: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 12,
    color: Colors.primary_shades_bg_6,
    lineHeight: 18,
  },
  selectedCountText: {
    marginTop: 1,
    fontSize: 10,
    color: Colors.color_dark_gray,
  },
  bulkActionColumn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
