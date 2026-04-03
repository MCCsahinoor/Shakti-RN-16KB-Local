import React, { useCallback, useMemo, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import CustomPageHeader from '../../components/Header/CustomPageHeader';
import { PainterliftingActivationUseCase } from '../../../domain/useCases/PainterliftingActivation/PainterliftingActivation.useCase';
import { PainterliftingActivationRepository } from '../../../infrastructure/repositories/PainterliftingActivation/PainterliftingActivationRepo.repositories';
import { useUserDetails } from '../../hooks/userDetailsHooks';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import CustomSwitchBox from '../../components/AllInputs/CustomSwitchBox';
import CustomFilters, { IFilterItem } from '../../components/CustomFilters';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { toggleFilter } from '../../store/reducers/filterSlice';
import { I_getAccessoriesReqList, I_getAccessoriesReqList_Request } from '../../../domain/repositories/IPainterliftingActivationRepository';
import CustomFlatList from '../../components/CustomFlatList';
import NoDataFound from '../../components/NoDataFound';
import PainterliftingActivationItem from './component/PainterliftingActivationItem';
import PainterliftingActivationShimmer from './component/PainterliftingActivationShimmer';
import { AccessoriesReqListEntity } from '../../../domain/entities/PainterliftingActivation/PainterliftingActivation.entities';

const painterliftingActivationUseCase = new PainterliftingActivationUseCase(new PainterliftingActivationRepository());

const PainterLiftingActivation: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { userDetails, fetchUserDetails } = useUserDetails();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch();
  const [selectedType, setSelectedType] = useState('P');
  const [selectAllChecked, setSelectAllChecked] = useState(false);

  const fetchData = useCallback(async (status?: string) => {
    try {
      setIsLoading(true);
      const details = await fetchUserDetails();
      const dlrCode = details?.default_dlr_code ?? userDetails?.default_dlr_code;
      if (!dlrCode) return;
      const req: I_getAccessoriesReqList_Request = {
        dlr_code: dlrCode,
        status: status ?? selectedType,
      };
      const result: I_getAccessoriesReqList = await painterliftingActivationUseCase.execute(req); 
      setData(result.data?.length ? result.data : []);
    } catch (error: any) {
      CommonToastModel('error', error?.message ?? 'Something went wrong', 5000);
    } finally {
      setIsLoading(false);
    }
  }, [fetchUserDetails, userDetails?.default_dlr_code, selectedType]);

  const filterItems: IFilterItem[] = useMemo(
    () => [
      {
        id: 'status',
        width: 'full',
        component: (
          <CustomSwitchBox
            defaultTrue={false}
            onPress={(value: string) => {
              setSelectedType(value);
              setSelectAllChecked(false);
              fetchData(value);
            }}
            boxheight={40}
            fontSize={13}
            disabled={false}
            options={[
              { title: 'Pending', value: 'P' },
              { title: 'Approved', value: 'A' },
              { title: 'Reject', value: 'R' },
            ]}
            selectedValue={selectedType}
          />
        ),
      },
    ],
    [selectedType, fetchData],
  );

  useFocusEffect(
    useCallback(() => {
      fetchData();
      return () => setData(null);
    }, [fetchData]),
  );



  return (
    <View style={{ flex: 1 }}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle="Painter Lifting Activation"
      />
      <CustomFilters
        filterItems={filterItems}
        showLocalSearch={false}
        disableLocalSearch={true}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />

      {isLoading ? (
        <PainterliftingActivationShimmer />
      ) : data && data.length > 0 ? (
        <View style={styles.listContainer}>
          <CustomFlatList
            data={data}
            renderItem={({ item }) => <PainterliftingActivationItem item={item} selectedType={selectedType} navigation={navigation} />}
            keyExtractor={(item: AccessoriesReqListEntity) => item.PainterCode}
            showsVerticalScrollIndicator={false}
            isApiCall={true}
          />
        </View>
      ) : (
        <NoDataFound isApiCall={true} />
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
  },
  listContainer: {
    flex: 1,
    marginTop: 10
  },
});

export default PainterLiftingActivation;
