import {IOutStandingTypeItem} from '../../../domain/entities/OutStandingDetails/OutStandingTypeList';
import {IRetailerTypeItem} from '../../../domain/entities/AccountsWithBerger/RetailerTypeList';

export interface IFilterState {
  isOpen: boolean;
  dashboardSearch: IDashboardSearchFilter;
}

export interface IDashboardSearchFilter {
  selectedValue: {label: string; value: string};
  asOnDate: string;
  toDate: string;
  selectedType: IOutStandingTypeItem | null;
  selectedAccount: IRetailerTypeItem | null;
}

const getTodayDDMMYYYY = () => {
  const d = new Date();
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`;
};

const getInitialDashboardSearch = (): IDashboardSearchFilter => {
  return {
    selectedValue: {label: 'MTD', value: 'MTD'},
    asOnDate: getTodayDDMMYYYY(),
    toDate: getTodayDDMMYYYY(),
    selectedType: null,
    selectedAccount: null,
  };
};

export const getInitialDashboardSearchFilter = getInitialDashboardSearch;

export const FilterStateDTO: IFilterState = {
  isOpen: false,
  dashboardSearch: getInitialDashboardSearch(),
};
