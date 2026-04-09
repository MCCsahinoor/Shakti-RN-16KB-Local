import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState, store} from '../../../../store';
import {View} from 'react-native';
import {useCallback, useMemo, useRef, useState} from 'react';
import {IOutStandingTypeItem} from '../../../../../domain/entities/OutStandingDetails/OutStandingTypeList';
import {IRetailerTypeItem} from '../../../../../domain/entities/AccountsWithBerger/RetailerTypeList';
import moment from 'moment';
import {GetUserDetailsUseCase} from '../../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {OutStandingTypeListUseCase} from '../../../../../domain/useCases/OutStandingDetails/OutStandingTypeListUseCase';
import {OutStandingDetailsRepository} from '../../../../../infrastructure/repositories/OutstandingDetails/OutStandingDetailsRepository';
import {RetailerTypeListUseCase} from '../../../../../domain/useCases/AccountsWithBerger/RetailerTypeListUseCase';
import {AccountStatementRepository} from '../../../../../infrastructure/repositories/AccountsWithBerger/AccountStatementRepository';
import CustomFilters, {IFilterItem} from '../../../../components/CustomFilters';
import CustomDropdown from '../../../../components/AllInputs/CustomDropdown';
import CustomDateRangePicker from '../../../../components/AllInputs/CustomDateRangePicker';
import CustomDatePicker from '../../../../components/AllInputs/CustomDatePicker';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import {CommonToastModel} from '../../../../utils/ToastMessageModel';
import {IGetRetailerListParams} from '../../../../../domain/repositories/IAccountStatementRepository';
import {useFocusEffect} from '@react-navigation/native';
import {
  setFilter,
  toggleFilter,
  setDashboardSearchFilter,
  resetDashboardSearchFilter,
} from '../../../../store/reducers/filterSlice';
import {
  getInitialDashboardSearchFilter,
  IDashboardSearchFilter,
} from '../../../../store/types/filter.interface';
import CustomSwitchBox from '../../../../components/AllInputs/CustomSwitchBox';
import {Colors} from '../../../../theme/theme';
import React from 'react';

interface CommonDashboardFilterProps {
  onSearch: () => void;
  onReset: () => void;
  isAccountDropdownVisible: boolean;
  minDate?: string;
  isApiCallInProgress?: boolean;
}

const CommonDashboardFilter: React.FC<CommonDashboardFilterProps> = ({
  onSearch,
  onReset,
  isAccountDropdownVisible,
  minDate,
  isApiCallInProgress = false,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen, dashboardSearch} = useSelector((state: RootState) => state.filter);
  const dashboardSearchSafe = dashboardSearch ?? getInitialDashboardSearchFilter();
  const {
    selectedValue,
    asOnDate,
    toDate,
    selectedType,
    selectedAccount,
  } = dashboardSearchSafe;
  const [OutStandingTypeList, setOutStandingTypeList] = useState<
    IOutStandingTypeItem[]
  >([]);
  const [retailerList, setRetailerList] = useState<IRetailerTypeItem[]>([]);
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [asOnDateVisible, setAsOnDateVisible] = useState(false);
  const [isTypeLoading, setIsTypeLoading] = useState(false);
  const [isAccountLoading, setIsAccountLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const listsHaveBeenLoadedRef = useRef(false);
  const maxDate = moment().endOf('year').format('YYYY-MM-DD');
  const getUserDetailsUseCase = new GetUserDetailsUseCase(new AuthRepository());
  const getOutStandingTypeListUseCase = new OutStandingTypeListUseCase(
    new OutStandingDetailsRepository(),
  );
  const retailerListUseCase = new RetailerTypeListUseCase(
    new AccountStatementRepository(),
  );

  const onSelectDateRange = (from: string, to: string) => {
    dispatch(setDashboardSearchFilter({asOnDate: from, toDate: to}));
  };

  const filterItems: IFilterItem[] = useMemo(() => {
    const dynamicFields = isAccountDropdownVisible
      ? [
          {
            id: 'type',
            width: 'half' as const,
            component: (
              <View>
                <CustomDropdown
                  label="Type"
                  dataList={OutStandingTypeList}
                  selectedValue={selectedType}
                  setSelectedValue={val =>
                    dispatch(setDashboardSearchFilter({selectedType: val}))
                  }
                  lovValue="lov_value"
                  requiredStar={true}
                  showLoaderContent={isTypeLoading}
                  readOnly={isTypeLoading}
                />
              </View>
            ),
          },
          {
            id: 'account',
            width: 'half' as const,
            component: (
              <View>
                <CustomDropdown
                  label="A/C"
                  dataList={retailerList}
                  selectedValue={selectedAccount}
                  setSelectedValue={val =>
                    dispatch(setDashboardSearchFilter({selectedAccount: val}))
                  }
                  lovValue="RTLR_NAME"
                  requiredStar={true}
                  showLoaderContent={isAccountLoading}
                  readOnly={isAccountLoading}
                />
              </View>
            ),
          },
        ]
      : [
          {
            id: 'type',
            width: 'full' as const,
            component: (
              <View>
                <CustomDropdown
                  label="Type"
                  dataList={OutStandingTypeList}
                  selectedValue={selectedType}
                  setSelectedValue={val =>
                    dispatch(setDashboardSearchFilter({selectedType: val}))
                  }
                  lovValue="lov_value"
                  requiredStar={true}
                  showLoaderContent={isTypeLoading}
                  readOnly={isTypeLoading}
                />
              </View>
            ),
          },
        ];

    const formattedMinDate = minDate
      ? moment(minDate, 'YYYY-MM-DD').format('DD-MM-YYYY')
      : undefined;
    const formattedMaxDate = moment(maxDate, 'YYYY-MM-DD').format('DD-MM-YYYY');

    const dateField =
      selectedValue?.value === 'PERIOD'
        ? {
            id: 'dateRange',
            width: 'full' as const,
            component: (
              <View>
                <CustomDateRangePicker
                  label="Date Range"
                  selectedFromDate={asOnDate}
                  selectedToDate={toDate}
                  onSelectDateRange={onSelectDateRange}
                  isVisible={dateRangeVisible}
                  setIsVisible={setDateRangeVisible}
                  required={true}
                  defaultDateGap={7}
                  minDate={formattedMinDate}
                  maxDate={formattedMaxDate}
                />
              </View>
            ),
          }
        : null;

    return [
      {
        id: 'status',
        width: 'full' as const,
        component: (
          <CustomSwitchBox
            options={[
              {title: 'YTD', value: 'YTD'},
              {title: 'MTD', value: 'MTD'},
              {title: 'TODAY', value: 'TODAY'},
              {title: 'PERIOD', value: 'PERIOD'},
            ]}
            selectedValue={selectedValue?.value}
            onPress={(val: string) => {
              if (val === 'PERIOD') {
                dispatch(
                  setDashboardSearchFilter({
                    selectedValue: {label: val, value: val},
                    asOnDate: moment().startOf('month').format('DD-MM-YYYY'),
                    toDate: moment().format('DD-MM-YYYY'),
                  }),
                );
              } else {
                const today = moment().format('DD-MM-YYYY');
                dispatch(
                  setDashboardSearchFilter({
                    selectedValue: {label: val, value: val},
                    asOnDate: today,
                    toDate: today,
                  }),
                );
                setDateRangeVisible(false);
              }
            }}
            boxheight={28}
            fontSize={12}
          />
        ),
      },
      dateField,
      ...dynamicFields,
    ].filter(Boolean) as IFilterItem[];
  }, [
    selectedValue,
    asOnDate,
    toDate,
    dateRangeVisible,
    asOnDateVisible,
    OutStandingTypeList,
    selectedType,
    retailerList,
    selectedAccount,
    isTypeLoading,
    isAccountLoading,
    isAccountDropdownVisible,
  ]);

  const actionButtons = useMemo(
    () => (
      <React.Fragment>
        <View>
          <CustomButton
            title="Reset"
            onPress={() => {
              dispatch(resetDashboardSearchFilter());
              onReset();
            }}
            paddingVertical={8}
            paddingHorizontal={24}
            fontSize={14}
            disabled={isApiCallInProgress}
            isAPICall={false}
            radius={8}
            type="Stroked"
            bgColor={Colors.primary_shades_bg_5}
            iconName="refresh"
            iconFamily="FontAwesome"
          />
        </View>
        <View>
          <CustomButton
            title="Search"
            onPress={onSearch}
            paddingVertical={8}
            paddingHorizontal={24}
            fontSize={14}
            disabled={isApiCallInProgress}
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
        </View>
      </React.Fragment>
    ),
    [isApiCallInProgress, onReset, onSearch],
  );

  const getOutStandingTypeList = async (): Promise<IOutStandingTypeItem[]> => {
    try {
      setIsTypeLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return [];
      const accountTypeList = await getOutStandingTypeListUseCase.execute();
      if (accountTypeList.isValid) {
        setOutStandingTypeList(accountTypeList.result);
        return accountTypeList.result;
      }
      return [];
    } catch (error) {
      CommonToastModel('error', 'Failed to fetch account types', 3000);
      return [];
    } finally {
      setIsTypeLoading(false);
    }
  };

  const getRetailerList = async (): Promise<IRetailerTypeItem[]> => {
    try {
      setIsAccountLoading(true);
      const user = await getUserDetailsUseCase.execute();
      if (!user) return [];
      const credentials: IGetRetailerListParams = {
        dealerCode: user.default_dlr_code,
      };
      const retailerListResult = await retailerListUseCase.execute(credentials);
      if (retailerListResult.isValid) {
        setRetailerList(retailerListResult.result);
        return retailerListResult.result;
      }
      return [];
    } catch (error) {
      CommonToastModel('error', 'Failed to fetch retailer list', 3000);
      return [];
    } finally {
      setIsAccountLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({isOpen: true}));

      if (!listsHaveBeenLoadedRef.current) {
        listsHaveBeenLoadedRef.current = true;
        const init = async () => {
          setIsLoading(true);
          const [typeList, accountList] = await Promise.all([
            getOutStandingTypeList(),
            getRetailerList(),
          ]);
          setIsLoading(false);
          const current = (store().getState() as RootState).filter.dashboardSearch;
          const updates: Partial<IDashboardSearchFilter> = {};
          if (!current?.selectedType && typeList.length > 0) {
            updates.selectedType = typeList[0];
          }
          if (!current?.selectedAccount && accountList.length > 0) {
            updates.selectedAccount = accountList[0];
          }
          if (Object.keys(updates).length > 0) {
            dispatch(setDashboardSearchFilter(updates));
          }
        };
        init();
      }

      return () => {
        setDateRangeVisible(false);
      };
    }, []),
  );

  return (
    <CustomFilters
      filterItems={filterItems}
      actionButtons={actionButtons}
      showLocalSearch={false}
      isOpen={isOpen}
      onToggle={() => dispatch(toggleFilter())}
      title="Search Filters"
    />
  );
};

export default CommonDashboardFilter;
