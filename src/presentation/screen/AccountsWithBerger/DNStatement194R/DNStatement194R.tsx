import React, {useCallback, useState} from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../store/rootReducer';
import {AppDispatch} from '../../../store';
import {Colors, Fonts} from '../../../theme/theme';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomMonthYearPicker from '../../../components/AllInputs/CustomMonthYearPicker';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import {GetDNDetailsUseCase} from '../../../../domain/useCases/AccountsWithBerger/getDNDetailsUseCase';
import {DNStatement194RRepository} from '../../../../infrastructure/repositories/AccountsWithBerger/DNStatement194RRepository';
import {IDNDetails} from '../../../../domain/entities/AccountsWithBerger/DNDetailsResponse.entities';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import Icon from 'react-native-vector-icons/FontAwesome5';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import NoDataFound from '../../../components/NoDataFound';
import DNRecordCard from '../Components/DNStatement194R/DNRecordCard';
import AccordionShimmer from '../Components/DNStatement194R/AccordionShimmer';
import {useFocusEffect} from '@react-navigation/native';

interface GroupedData {
  grp_title: string;
  grp_sch_scheme_name: string;
  data: IDNDetails[];
}

const DNStatement194R = ({navigation}: {navigation: any}) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [transactionReportAllScheme, setTransactionReportAllScheme] = useState<
    IDNDetails[]
  >([]);
  const [
    transactionReportFilteredBySchemeArray,
    setTransactionReportFilteredBySchemeArray,
  ] = useState<GroupedData[]>([]);
  const [expandedSections, setExpandedSections] = useState<{
    [key: number]: boolean;
  }>({});

  const dnStatement194RRepository = new DNStatement194RRepository();
  const getDNDetailsUseCase = new GetDNDetailsUseCase(
    dnStatement194RRepository,
  );
  const authRepository = new AuthRepository();
  const userDetails = authRepository.getUserDetails();

  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({isOpen: true}));
      getDNDetails();
    }, []),
  );

  const makeGroup = (
    list: IDNDetails[],
    groupByAttrUniq: keyof IDNDetails,
    groupByAttrTitle: keyof IDNDetails,
  ): GroupedData[] => {
    const duplicateDatas: any[] = [];
    const groupedData: GroupedData[] = [];

    list.forEach(item => {
      let data = {
        grp_title: item[groupByAttrUniq],
        grp_sch_scheme_name: item[groupByAttrTitle],
      };
      duplicateDatas.push(data);
    });

    const unique = [
      ...new Map(duplicateDatas.map(item => [item.grp_title, item])).values(),
    ];

    unique.forEach(item => {
      let data = {
        grp_title: item.grp_title,
        grp_sch_scheme_name: item.grp_sch_scheme_name,
        data: list.filter(items => items[groupByAttrUniq] === item.grp_title),
      };
      groupedData.push(data);
    });

    console.log('Grouped Data', groupedData);
    return groupedData;
  };

  const toggleHelper = (index: number) => {
    setExpandedSections(prev => {
      const newState: {[key: number]: boolean} = {};
      // If the clicked accordion is already open, close it
      if (prev[index]) {
        return newState; // All accordions closed
      } else {
        // Close all accordions and open only the clicked one
        newState[index] = true;
        return newState;
      }
    });
  };

  const handleReset = () => {
    setSelectedDate(new Date());
    setTransactionReportAllScheme([]);
    setTransactionReportFilteredBySchemeArray([]);
    setExpandedSections({});
  };

  const handleSearch = () => {
    getDNDetails();
  };

  const getDNDetails = async () => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      if (!userDetails?.default_dlr_code) {
        setIsLoading(false);
        return;
      }
      const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const year = selectedDate.getFullYear();
      const monthYear = `${year}${month}`;
      const params = {
        DealerCode: userDetails?.default_dlr_code || '',
        YearMonth: monthYear,
      };
      const response = await getDNDetailsUseCase.execute(params);
      if (response) {
        const details = response.Details;
        // const details = dummyData;
        if (details && details.length > 0) {
          setTransactionReportAllScheme(details);
          const groupedData = makeGroup(
            details,
            'dnrd_scheme_code',
            'sch_scheme_name',
          );
          setTransactionReportFilteredBySchemeArray(groupedData);
        } else {
          setTransactionReportAllScheme([]);
          setTransactionReportFilteredBySchemeArray([]);
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'monthYear',
      width: 'full',
      component: (
        <CustomMonthYearPicker
          value={selectedDate}
          onChange={setSelectedDate}
          minimumDate={new Date(2001, 0)}
          maximumDate={new Date(2030, 11)}
          placeholder="Select Month & Year"
          requiredStar={true}
          disabled={isLoading}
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

  const renderAccordionSection = (item: GroupedData, index: number) => (
    <View key={index} style={styles.accordionContainer}>
      <TouchableOpacity
        style={styles.accordionTouchable}
        onPress={() => toggleHelper(index)}
        activeOpacity={0.7}>
        <LinearGradient
          style={styles.accordionGradient}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.accordionHeader}>
            <View style={styles.accordionTitleContainer}>
              <Icon
                name="layer-group"
                size={16}
                color={Colors.full_white}
                style={styles.accordionIcon}
              />
              <Text style={styles.accordionTitle}>
                {item.grp_sch_scheme_name}
              </Text>
            </View>
            <View style={styles.accordionActionContainer}>
              <Text style={styles.accordionCount}>
                {item.data.length} items
              </Text>
              <View style={styles.accordionArrowContainer}>
                <Icon
                  name={expandedSections[index] ? 'chevron-up' : 'chevron-down'}
                  size={14}
                  color={Colors.full_white}
                />
              </View>
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {expandedSections[index] && (
        <View style={styles.accordionBody}>
          {item.data.map((record, recordIndex) => (
            <DNRecordCard
              key={recordIndex}
              record={record}
              index={recordIndex}
            />
          ))}
        </View>
      )}
    </View>
  );

  const renderContent = () => {
    if (isLoading) {
      return (
        <ScrollView style={styles.contentContainer}>
          <View style={styles.accordionWrapper}>
            <CustomShimmerEffect
              count={3}
              customComponent={<AccordionShimmer />}
              style={styles.shimmerContainer}
            />
          </View>
        </ScrollView>
      );
    }

    if (transactionReportFilteredBySchemeArray.length === 0) {
      return (
        <View style={styles.noDataContainer}>
          <NoDataFound isApiCall={isApiCall} content="No Data Found" />
        </View>
      );
    }

    return (
      <ScrollView style={styles.contentContainer}>
        <View style={styles.accordionWrapper}>
          {transactionReportFilteredBySchemeArray.map((item, index) =>
            renderAccordionSection(item, index),
          )}
        </View>
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'194(R)-DN Statement'}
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

      {renderContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    marginTop: 10,
  },
  accordionWrapper: {
    paddingHorizontal: 12,
  },
  shimmerContainer: {
    paddingHorizontal: 0,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 50,
  },
  accordionContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    marginBottom: 8,
    elevation: 3,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.15,
    shadowRadius: 6,
    borderWidth: 0,
  },
  accordionTouchable: {
    flex: 1,
  },
  accordionGradient: {
    borderRadius: 8,
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  accordionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  accordionIcon: {
    marginRight: 8,
  },
  accordionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    flex: 1,
    lineHeight: 16,
  },
  accordionActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  accordionCount: {
    fontSize: 10,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    opacity: 0.9,
  },
  accordionArrowContainer: {
    backgroundColor: Colors.full_white + '20',
    borderRadius: 20,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  accordionBody: {
    paddingHorizontal: 0,
    paddingVertical: 8,
  },
});

export default DNStatement194R;
