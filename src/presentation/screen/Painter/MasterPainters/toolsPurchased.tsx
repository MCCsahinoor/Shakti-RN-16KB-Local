import {Dimensions, StyleSheet, Text, View} from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import {useCallback, useEffect, useState} from 'react';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import {PaintersRepository} from '../../../../infrastructure/repositories/Painters/painters.repositories';
import {GetToolsPurchasedUseCase} from '../../../../domain/useCases/Painters/ToolsPurchasedUseCase';
import {ToolPurchasedDataProps} from '../../../../domain/entities/MasterPainter/ToolPurchasedData';
import {useFocusEffect} from '@react-navigation/native';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import CustomUltraTable from '../../../components/CustomUltraTable';
import {Colors} from '../../../theme/theme';
import {useSelector} from 'react-redux';
import {RootState} from '../../../store/rootReducer';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';

const ToolPurchased: React.FC<any> = ({navigation, route}: any) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  const {userDetails, fetchUserDetails} = useUserDetails();
  const toolsPurchasedRepository = new PaintersRepository();
  const toolsPurchasedUseCase = new GetToolsPurchasedUseCase(
    toolsPurchasedRepository,
  );
  const [toolPurchasedData, setToolPurchasedData] = useState<
    ToolPurchasedDataProps[]
  >([]);
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const windowHeight = Dimensions.get('window').height;
  const tableHeight = isOpen ? windowHeight * 0.64 : windowHeight * 0.65;

  const painterCode = route.params?.painterCode;

  const tableColumns = [
    {
      header: 'Quantity',
      dataKey: 'Qty',
      width: 0.25,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Tool Code',
      dataKey: 'ToolCode',
      width: 1,
      cellType: 'TEXT' as const,
    },
  ];

  useFocusEffect(
    useCallback(() => {
      fetchToolsPurchased();
      setIsLoading(true);
      return () => {
        setIsApiCall(false);

        setToolPurchasedData([]);
      };
    }, []),
  );

  const fetchToolsPurchased = async () => {
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      setIsApiCall(true);
      const params = {
        UserId: userDetails.userId,
        PainterCode: painterCode,
      };
      setIsLoading(true);
      const toolPurchasedData = await toolsPurchasedUseCase.execute(params);

      const isInvalidUser =
        toolPurchasedData?.isValideUser === 'N' ||
        toolPurchasedData.ValidUserYN === '';

      if (isInvalidUser) {
        const errorMessage =
          toolPurchasedData?.Msg?.en || 'Invalid User Id and/or Password.';
        CommonToastModel('error', errorMessage, 3000);
        return;
      }

      const toolPurchasedDataDetails = toolPurchasedData.data;
      if (toolPurchasedDataDetails && toolPurchasedDataDetails.length > 0) {
        setToolPurchasedData(toolPurchasedDataDetails);
      } else {
        setToolPurchasedData([]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Tools Purchased'}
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
            data={toolPurchasedData}
            columns={tableColumns}
            rowHeight={40}
            fontSize={11}
            scrollable={true}
            maxHeight={tableHeight}
            autoAdjustRowHeight={true}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 18,
    paddingVertical: 30,
    // width: 250,
  },
  tableContainer: {
    flex: 1,
    padding: 12,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
});

export default ToolPurchased;
