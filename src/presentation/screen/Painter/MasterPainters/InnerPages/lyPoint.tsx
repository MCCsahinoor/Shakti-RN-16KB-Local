import {StyleSheet, Text, View} from 'react-native';
import CustomInnerPageHeader from '../../../../components/Header/CustomInnerPageHeader';
import {useCallback, useEffect, useState} from 'react';
import {useUserDetails} from '../../../../hooks/userDetailsHooks';
import {PaintersRepository} from '../../../../../infrastructure/repositories/Painters/painters.repositories';
import {GetLWPointUseCase} from '../../../../../domain/useCases/Painters/LWPointUseCase';
import {LWPointDataProps} from '../../../../../domain/entities/MasterPainter/LWPointData';
import moment from 'moment';
import CustomUltraTable from '../../../../components/CustomUltraTable';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../store/rootReducer';
import {Dimensions} from 'react-native';
import {Colors, Fonts} from '../../../../theme/theme';
import {useFocusEffect} from '@react-navigation/native';
import CustomUltraTableShimmer from '../../../../components/Shimmer/CustomUltraTableShimmer';
import {CommonToastModel} from '../../../../utils/ToastMessageModel';

const LYPoint: React.FC<any> = ({navigation, route}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const {userDetails, fetchUserDetails} = useUserDetails();
  const [lwPointData, setLwPointData] = useState<LWPointDataProps[]>([]);
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const windowHeight = Dimensions.get('window').height;
  const tableHeight = isOpen ? windowHeight * 0.74 : windowHeight * 0.65;
  const lwPointRepository = new PaintersRepository();
  const lwPointUseCase = new GetLWPointUseCase(lwPointRepository);
  const painterCode = route.params?.painterCode;

  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  useFocusEffect(
    useCallback(() => {
      if (userDetailsData && userDetailsData.userId) {
        fetchlwPointList();
      }
      setIsLoading(true);
      return () => {
        setIsApiCall(false);
        setLwPointData([]);
      };
    }, [userDetailsData]),
  );

  const fetchlwPointList = async () => {
    try {
      setIsApiCall(true);
      const params = {
        UserId: userDetailsData.userId,
        PainterCode: painterCode,
        finYr: moment().year(),
        YrType: 'LY',
      };
      setIsLoading(true);
      const lwPointData = await lwPointUseCase.execute(params);
      const isInvalidUser =
        lwPointData?.isValideUser === 'N' || lwPointData.ValidUserYN === '';
      if (isInvalidUser) {
        const errorMessage =
          lwPointData?.Msg?.en || 'Invalid User Id and/or Password.';
        CommonToastModel('error', errorMessage, 3000);
        return;
      }
      const lwPointDataDetails = lwPointData.data;
      if (lwPointDataDetails && lwPointDataDetails.length > 0) {
        setLwPointData(lwPointDataDetails);
      } else {
        setLwPointData([]);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const tableColumns = [
    {
      header: 'Painter Code',
      dataKey: 'PainterCode',
      width: 1.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Product Name',
      dataKey: 'PainterProduct',
      width: 1,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Lift Quantity',
      dataKey: 'LiftQuantity',
      width: 0.8,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Lift Points',
      dataKey: 'LiftPoint',
      width: 0.6,
      cellType: 'TEXT' as const,
    },
  ];

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'LY L & W Point'}
      />

      <View style={styles.tableContainer}>
        {isLoading ? (
          <CustomUltraTableShimmer
            headerColumnNo={tableColumns.length}
            tableRowNo={12}
            tableColumnNo={tableColumns.length}
          />
        ) : (
          <CustomUltraTable
            data={lwPointData}
            columns={tableColumns}
            fontSize={10}
            scrollable={true}
            autoAdjustRowHeight={true}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,

    backgroundColor: Colors.pageBackground,
  },
  container: {
    paddingHorizontal: 10,
    paddingVertical: 30,
  },
  tableContainer: {
    flex: 1,
    padding: 10,
  },
});

export default LYPoint;
