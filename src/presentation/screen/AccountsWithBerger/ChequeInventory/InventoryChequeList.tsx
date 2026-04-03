import React, { useCallback, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { Colors } from '../../../theme/theme';
import { ISiteListItem } from '../../../../domain/entities/AccountsWithBerger/SiteListResponse.entities';
import { IChequeListItem } from '../../../../domain/entities/AccountsWithBerger/ChequeListResponse.entities';
import { ChequeInventoryRepository } from '../../../../infrastructure/repositories/AccountsWithBerger/ChequeInventoryRepository';
import { ChqListUseCase } from '../../../../domain/useCases/AccountsWithBerger/ChqListUseCase';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { IChequeInventoryDealer } from '../../../../domain/entities/AccountsWithBerger/ChequeInventoryResponse.entities';
import { useFocusEffect } from '@react-navigation/native';
import IonIcon from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import CustomCards from '../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import NoDataFound from '../../../components/NoDataFound';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import Clipboard from '@react-native-clipboard/clipboard';

const InventoryChequeList = ({ navigation, route }: any) => {
  const siteInfo: ISiteListItem = route.params?.siteInfo;
  const dealerInfo: IChequeInventoryDealer = route.params?.dealerInfo;
  const [isLoading, setIsLoading] = useState(true);
  const [chequeList, setChequeList] = useState<IChequeListItem[]>([]);
  const dummyChequeList: IChequeListItem[] = [
    { mmc_cheque_no: 'CHQ001' },
    { mmc_cheque_no: 'CHQ002' },
    { mmc_cheque_no: 'CHQ003' },
    { mmc_cheque_no: 'CHQ004' },
    { mmc_cheque_no: 'CHQ005' },
  ];
  const chequeInventoryRepository = new ChequeInventoryRepository();
  const chqListUseCase = new ChqListUseCase(chequeInventoryRepository);

  const getChequeList = useCallback(async () => {
    if (!siteInfo?.dlr_bill_to) return;

    try {
      setIsLoading(true);
      const chequeList = await chqListUseCase.execute({
        billTo: siteInfo.dlr_bill_to,
      });
      // Using dummy data for now
      // setChequeList(dummyChequeList);
      setChequeList(chequeList.Cheques);
    } catch (error) {
      console.log('Error fetching ChequeList:', error);
      CommonToastModel('error', 'Failed to fetch ChequeList', 3000);
    } finally {
      setIsLoading(false);
    }
  }, [siteInfo?.dlr_bill_to]);

  useFocusEffect(
    useCallback(() => {
      if (siteInfo?.dlr_bill_to) getChequeList();
    }, [siteInfo?.dlr_bill_to]),
  );

  const handleCopyCheque = useCallback((chequeNo: string) => {
    Clipboard.setString(chequeNo);
    CommonToastModel('success', 'Cheque number copied to clipboard', 2000);
  }, []);

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Cheque List'}
        borderRadius={10}
      />

      {/* Fixed Site Info Card */}
      <View style={styles.fixedHeaderContainer}>
        <CustomCards>
          <LinearGradient
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            style={styles.gradientContainer}>
            <View style={styles.header}>
              <View style={styles.titleContainer}>
                <FontAwesome6
                  name="store"
                  size={18}
                  color={Colors.full_white}
                  style={styles.headerIcon}
                />
                <Text style={styles.name}>{siteInfo?.dlr_name || '--'}</Text>
              </View>
            </View>
          </LinearGradient>

          <View style={styles.content}>
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <View style={styles.labelContainer}>
                  <IonIcon
                    name="document-text-outline"
                    size={16}
                    color={Colors.primary_shades_bg}
                    style={styles.icon}
                  />
                  <Text style={styles.label}>No Of Cheque:</Text>
                </View>
                <Text style={styles.value}>{siteInfo?.chq_cnt || '0'}</Text>
              </View>

              <View style={styles.infoItem}>
                <View style={styles.labelContainer}>
                  <IonIcon
                    name="business-outline"
                    size={16}
                    color={Colors.primary_shades_bg}
                    style={styles.icon}
                  />
                  <Text style={styles.label}>Bill To:</Text>
                </View>
                <Text style={styles.value}>
                  {siteInfo?.dlr_bill_to || '--'}
                </Text>
              </View>
            </View>
          </View>
        </CustomCards>
      </View>

      {/* Scrollable Cheque List */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        {isLoading ? (
          <View style={styles.chequeListContainer}>
            <View style={styles.chequeListHeader}>
              <Text style={styles.chequeListTitle}>Cheque List</Text>
              <Text style={styles.chequeListSubtitle}>Loading...</Text>
            </View>
            <CustomShimmerEffect
              count={5}
              height={60}
              width="100%"
              borderRadius={12}
              style={styles.shimmerContainer}
            />
          </View>
        ) : chequeList.length > 0 ? (
          <View style={styles.chequeListContainer}>
            <View style={styles.chequeListHeader}>
              <Text style={styles.chequeListTitle}>Cheque List</Text>
              <Text style={styles.chequeListSubtitle}>
                Total: {chequeList.length}
              </Text>
            </View>
            {chequeList.map((item, index) => (
              <View
                key={index}
                style={[
                  styles.chequeCard,
                  index !== chequeList.length - 1 && styles.cardMargin,
                ]}>
                <LinearGradient
                  colors={[Colors.GreenColor, Colors.color_dark_green]}
                  style={styles.chequeGradient}>
                  <View style={styles.chequeContent}>
                    <View style={styles.chequeInfo}>
                      <View style={styles.chequeNumberContainer}>
                        <IonIcon
                          name="card-outline"
                          size={18}
                          color={Colors.full_white}
                          style={styles.chequeIcon}
                        />
                        <Text style={styles.chequeNumber}>
                          {item.mmc_cheque_no}
                        </Text>
                      </View>
                    </View>
                    <TouchableOpacity
                      style={styles.copyButton}
                      activeOpacity={0.7}
                      onPress={() => handleCopyCheque(item.mmc_cheque_no)}>
                      <View style={styles.copyButtonGradient}>
                        <IonIcon
                          name="copy-outline"
                          size={20}
                          color={Colors.primary_shades_bg_5}
                        />
                      </View>
                    </TouchableOpacity>
                  </View>
                </LinearGradient>
              </View>
            ))}
          </View>
        ) : (
          <NoDataFound isApiCall={true} content="No Cheques Found" />
        )}
      </ScrollView>
    </View>
  );
};

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.full_white,
  },
  fixedHeaderContainer: {
    padding: 8,
    paddingBottom: 6,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  gradientContainer: {
    borderRadius: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerIcon: {
    marginRight: 10,
    opacity: 0.85,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.full_white,
    flex: 1,
  },
  content: {
    padding: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  infoItem: {
    flex: 1,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  icon: {
    marginRight: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.color_dark_gray,
  },
  value: {
    fontSize: 12,
    color: Colors.textColor,
    marginLeft: 22,
  },
  chequeListContainer: {
    marginTop: 8,
    marginBottom: 8,
  },
  chequeListHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 0,
  },
  chequeListTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textColor,
  },
  chequeListSubtitle: {
    fontSize: 12,
    color: Colors.color_dark_gray,
    fontWeight: '500',
  },
  chequeCard: {
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  cardMargin: {
    marginBottom: 8,
  },
  chequeGradient: {
    borderRadius: 10,
  },
  chequeContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  chequeInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chequeNumberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chequeIcon: {
    marginRight: 8,
  },
  chequeNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.full_white,
  },
  copyButton: {
    width: 28,
    height: 28,
    backgroundColor: Colors.full_white,
    borderRadius: 14,
    overflow: 'hidden',
    marginLeft: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  copyButtonGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shimmerContainer: {
    marginTop: 6,
  },
});

export default InventoryChequeList;
