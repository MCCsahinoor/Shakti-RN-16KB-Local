import React, { useCallback, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { Colors } from '../../../theme/theme';
import { setFilter, toggleFilter } from '../../../store/reducers/filterSlice';
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../store/rootReducer';
import { AppDispatch } from '../../../store';
import { ValueTokenCNRepository } from '../../../../infrastructure/repositories/ValueToken/ValueTokenCNRepository';
import { CNListVr1UseCase } from '../../../../domain/useCases/ValueToken/CNListVr1UseCase';
import { IValueTokenCNParams } from '../../../../domain/repositories/IValueTokenCNRepository';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import CustomFlatList from '../../../components/CustomFlatList';
import { CNListItem } from '../../../../domain/entities/ValueToken/CNListVr1Response.entities';
import ValueTokenCNShimmer from '../Components/ValueTokenCN/ValueTokenCNShimmer';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import ValueTokenCNCard from '../Components/ValueTokenCN/ValueTokenCNCard';
import moment from 'moment';

const ValueTokenCN = ({ navigation }: { navigation: any }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [pendingCN, setPendingCN] = useState<CNListItem[]>([]);
  const [fromDate, setFromDate] = useState(moment().format('DD-MM-YYYY'));
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const valueTokenCNRepository = new ValueTokenCNRepository();
  const cNListVr1UseCase = new CNListVr1UseCase(valueTokenCNRepository);
  const authRepository = new AuthRepository();
  const userDetails = authRepository.getUserDetails();

  useFocusEffect(
    useCallback(() => {
      const initializeData = async () => {
        setIsLoading(true);
        await getCNListVr1();
        setIsLoading(false);
      };
      setFromDate(moment().format('DD-MM-YYYY'));
      setToDate(moment().format('DD-MM-YYYY'));
      initializeData();
      dispatch(setFilter({ isOpen: true }));
      return () => {
        setIsLoading(true);
        setFromDate(moment().format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
        setDateRangeVisible(false);
        setPendingCN([]);
      };
    }, []),
  );

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };

  const handleReset = () => {
    setFromDate(moment().format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setDateRangeVisible(false);
    setPendingCN([]);
  };

  const handleSearch = async () => {
    setIsLoading(true);
    await getCNListVr1();
    setIsLoading(false);
  };

  const getCNListVr1 = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IValueTokenCNParams = {
        Dlr_Code: userDetails.default_dlr_code,
        frm_dt: fromDate,
        to_dt: toDate,
      };
      const response = await cNListVr1UseCase.execute(params);
      setPendingCN(response.CNList || []);
      console.log('PendingCN ===> ', response.CNList);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCardPress = (item: CNListItem) => {
    navigation.navigate('MainStack', {
      screen: 'ValueTokenCNDetails',
      params: {
        ValueTokenCNItem: item,
        from_date: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        to_date: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
      },
    });
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'dateRange',
      width: 'full',
      component: (
        <CustomDateRangePicker
          label="Date Range"
          selectedFromDate={fromDate}
          selectedToDate={toDate}
          onSelectDateRange={onSelectDateRange}
          isVisible={dateRangeVisible}
          setIsVisible={setDateRangeVisible}
          required={true}
          defaultDateGap={7}
          minDate={moment().subtract(1, 'year').format('DD-MM-YYYY')}
          maxDate={moment().format('DD-MM-YYYY')}
        />
      ),
    },
  ];

  const actionButtons = (
    <>
      <CustomButton
        title="Reset"
        onPress={handleReset}
        paddingVertical={8}
        paddingHorizontal={24}
        fontSize={14}
        disabled={isLoading}
        isAPICall={false}
        radius={8}
        type="Stroked"
        bgColor={Colors.primary_shades_bg_5}
        iconName="refresh"
        iconFamily="FontAwesome"
      />
      <CustomButton
        title="Search"
        onPress={handleSearch}
        paddingVertical={8}
        paddingHorizontal={24}
        fontSize={14}
        disabled={isLoading}
        isAPICall={false}
        radius={8}
        type="Flat"
        bgColor={Colors.primary_shades_bg_5}
        useGradient={true}
        gradientColors={[
          Colors.primary_shades_bg_2,
          Colors.primary_shades_bg_5,
        ]}
        iconName="search"
        iconFamily="FontAwesome"
        iconPosition="left"
      />
    </>
  );

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Value Token CN List'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={false}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />

      <View style={styles.contentContainer}>
        {isLoading ? (
          <View>
            <CustomShimmerEffect
              count={8}
              customComponent={<ValueTokenCNShimmer />}
              height={120}
              width="100%"
              borderRadius={12}
            />
          </View>
        ) : (
          <CustomFlatList
            data={pendingCN}
            renderItem={({ item, index }) => (
              <ValueTokenCNCard
                key={index}
                item={item}
                index={index}
                onPress={handleCardPress}
              />
            )}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.listContainer}
            isApiCall={isApiCall}
            showShimmer={true}
            shimmerComponent={<ValueTokenCNShimmer />}
            shimmerHeight={120}
            shimmerWidth="100%"
            shimmerBorderRadius={12}
            shimmerCount={1}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 10,
  },
  listContainer: {
    paddingBottom: 20,
  },
});

export default ValueTokenCN;
