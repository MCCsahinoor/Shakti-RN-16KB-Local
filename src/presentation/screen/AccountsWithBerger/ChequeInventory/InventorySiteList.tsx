import React, { useCallback, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { Colors } from '../../../theme/theme';
import { IChequeInventoryDealer } from '../../../../domain/entities/AccountsWithBerger/ChequeInventoryResponse.entities';
import { ISiteListItem } from '../../../../domain/entities/AccountsWithBerger/SiteListResponse.entities';
import { ChequeInventoryRepository } from '../../../../infrastructure/repositories/AccountsWithBerger/ChequeInventoryRepository';
import { SiteListUseCase } from '../../../../domain/useCases/AccountsWithBerger/SiteListUseCase';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import CustomUltraTable from '../../../components/CustomUltraTable';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { ICommonPagination } from '../../../../domain/entities/Common/CommonPagination.entities';
import { useFocusEffect } from '@react-navigation/native';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';

const InventorySiteList = ({ navigation, route }: any) => {
  const dealerInfo: IChequeInventoryDealer = route.params.dealerInfo;
  const windowHeight = Dimensions.get('window').height;
  const tableHeight = windowHeight * 0.65;
  const [isLoading, setIsLoading] = useState(true);
  const [siteList, setSiteList] = useState<ISiteListItem[]>([]);
  const [pagination, setPagination] = useState<ICommonPagination[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isPaginationLoading, setIsPaginationLoading] = useState(false);
  const chequeInventoryRepository = new ChequeInventoryRepository();
  const siteListUseCase = new SiteListUseCase(chequeInventoryRepository);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const dummyData: ISiteListItem[] = [
    {
      dlr_name: 'Berger Paints Kolkata',
      dlr_bill_to: 'BPK001',
      chq_cnt: '5',
    },
    {
      dlr_name: 'Berger Paints Delhi',
      dlr_bill_to: 'BPD002',
      chq_cnt: '3',
    },
    {
      dlr_name: 'Berger Paints Mumbai',
      dlr_bill_to: 'BPM003',
      chq_cnt: '7',
    },
    {
      dlr_name: 'Berger Paints Chennai',
      dlr_bill_to: 'BPC004',
      chq_cnt: '2',
    },
    {
      dlr_name: 'Berger Paints Bangalore',
      dlr_bill_to: 'BPB005',
      chq_cnt: '4',
    },
  ];
  useFocusEffect(
    useCallback(() => {
      getSiteList();
    }, []),
  );

  const getSiteList = async (pageNumber: number = 1) => {
    try {
      setIsPaginationLoading(true);
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsPaginationLoading(false);
        setIsLoading(false);
        return;
      }
      const siteList = await siteListUseCase.execute({
        dealerCode: userDetails.default_dlr_code,
        childCode: dealerInfo?.dlr_code,
        pgNo: pageNumber.toString(),
      });
      // setSiteList(dummyData);
      setSiteList(siteList.Sites);
      setPagination(siteList.Pagination);
    } catch (error) {
      console.log('Error fetching SiteList:', error);
      CommonToastModel('error', 'Failed to fetch SiteList', 3000);
    } finally {
      setIsPaginationLoading(false);
      setIsLoading(false);
    }
  };

  const tableColumns = [
    {
      header: 'Dealer Name',
      dataKey: 'dlr_name',
      width: 2,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Cheque Count',
      dataKey: 'chq_cnt',
      width: 1,
      cellType: 'TEXT' as const,
      renderCell: (item: IChequeInventoryDealer) => (
        <Text style={styles.chequeCountText}>{item.chq_cnt}</Text>
      ),
    },
    {
      header: 'Bill To',
      dataKey: 'dlr_bill_to',
      width: 1,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Action',
      dataKey: 'action',
      width: 1,
      cellType: 'NUMBER' as const,
      renderCell: (item: ISiteListItem) => (
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() =>
            navigation.navigate('MainStack', {
              screen: COMMON_APP_ROUTE_NAME.InventoryChequeList,
              params: {
                siteInfo: item,
                dealerInfo: dealerInfo,
              },
            })
          }>
          <IonIcon
            name="arrow-redo-outline"
            size={14}
            color={Colors.full_white}
          />
        </TouchableOpacity>
      ),
    },
  ];

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Site List'}
        borderRadius={10}
      />
      <View style={styles.tableContainer}>
        {isLoading ? (
          <CustomUltraTableShimmer
            headerColumnNo={tableColumns.length}
            tableRowNo={5}
            tableColumnNo={tableColumns.length}
          />
        ) : (
          <CustomUltraTable
            data={siteList}
            columns={tableColumns}
            autoAdjustRowHeight
            fontSize={12}
            showDynamicPagination={true}
            isLoadingContent={isPaginationLoading}
            currentPage={currentPage - 1}
            totalPages={
              pagination[0]?.remaining_page
                ? pagination[0].remaining_page + 1
                : 1
            }
            onPageChange={page => {
              const newPage = page + 1;
              setCurrentPage(newPage);
              getSiteList(newPage);
            }}
            paginationInfo={{
              page_no_desc: pagination[0]?.page_no_desc,
              remaining_page: pagination[0]?.remaining_page > 0,
            }}
            scrollable={true}
            maxHeight={tableHeight}
          />
        )}
      </View>
    </View>
  );
};

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  tableContainer: {
    flex: 1,
    padding: 10,
  },
  chequeCountText: {
    color: Colors.primary_shades_bg_5,
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },
  actionButton: {
    backgroundColor: Colors.primary_shades_bg_4,
    padding: 5,
    borderRadius: 20,
    width: 25,
    height: 25,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    textAlign: 'right',
    alignSelf: 'flex-end',
  },
});

export default InventorySiteList;
