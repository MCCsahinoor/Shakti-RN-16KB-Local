import {Dimensions, StyleSheet, Text, View} from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import {PaintersRepository} from '../../../../infrastructure/repositories/Painters/painters.repositories';
import {GetLWPointUseCase} from '../../../../domain/useCases/Painters/LWPointUseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {LWPointDataProps} from '../../../../domain/entities/MasterPainter/LWPointData';
import {useCallback, useEffect, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import CustomUltraTable from '../../../components/CustomUltraTable';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';
import {Colors} from '../../../theme/theme';
import moment from 'moment';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {useSelector} from 'react-redux';
import {RootState} from '../../../store';

const tableColumns = [
  {
    header: 'Painter Code',
    dataKey: 'PainterCode',
    width: 2,
    cellType: 'TEXT' as const,
  },
  {
    header: 'Product No',
    dataKey: 'PainterProduct',
    width: 1,
    cellType: 'TEXT' as const,
  },
  {
    header: 'Lift Quantity',
    dataKey: 'LiftQuantity',
    width: 1,
    cellType: 'TEXT' as const,
  },
  {
    header: 'Lift Points',
    dataKey: 'LiftPoint',
    width: 1,
    cellType: 'TEXT' as const,
  },
];

const TYPoint: React.FC<any> = ({navigation, route}: any) => {
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const windowHeight = Dimensions.get('window').height;
  const tableHeight = isOpen ? windowHeight * 0.7 : windowHeight * 0.89;
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const lwPointRepository = new PaintersRepository();
  const lwPointUseCase = new GetLWPointUseCase(lwPointRepository);
  const [lwPointData, setLwPointData] = useState<LWPointDataProps[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const {userDetails, fetchUserDetails} = useUserDetails();
  const painterCode = route.params?.painterCode;
  const finYr = route.params?.finYr ?? '';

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
        finYr: finYr,
        YrType: 'TY',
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
      console.log('this is lwDataTY  details', lwPointDataDetails);
      if (lwPointDataDetails && lwPointDataDetails.length > 0) {
        setLwPointData(lwPointDataDetails);
      } else {
        setLwPointData([]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    console.log('Route Params:', route.params);
    console.log('PainterCode:', painterCode);
    console.log('finYr:', finYr);
  }, [route.params]);

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'TY L & W Point'}
      />

      <View style={styles.tableContainer}>
        {isLoading ? (
          <View style={{padding: 8}}>
            <CustomUltraTableShimmer
              headerColumnNo={tableColumns.length}
              tableRowNo={5}
              tableColumnNo={tableColumns.length}
            />
          </View>
        ) : (
          <View style={styles.container}>
            <CustomUltraTable
              data={lwPointData}
              columns={tableColumns}
              rowHeight={60}
              fontSize={10}
              scrollable={true}
              autoAdjustRowHeight
              maxHeight={tableHeight}
            />
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // paddingHorizontal: 18,
    // paddingVertical: 30,
    padding: 8,
  },
  tableContainer: {
    flex: 1,
    //padding: 12,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
});

export default TYPoint;
