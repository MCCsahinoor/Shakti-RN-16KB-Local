import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {REHYDRATE} from 'redux-persist';
import {
  IFilterState,
  FilterStateDTO,
  IDashboardSearchFilter,
  getInitialDashboardSearchFilter,
} from '../types/filter.interface';

const filterSlice = createSlice({
  name: 'filter',
  initialState: JSON.parse(JSON.stringify(FilterStateDTO)) as IFilterState,
  reducers: {
    setFilter: (state, action: PayloadAction<Pick<IFilterState, 'isOpen'>>) => {
      state.isOpen = action.payload.isOpen;
    },
    toggleFilter: state => {
      state.isOpen = !state.isOpen;
    },
    setDashboardSearchFilter: (
      state,
      action: PayloadAction<Partial<IDashboardSearchFilter>>,
    ) => {
      if (!state.dashboardSearch) {
        state.dashboardSearch = JSON.parse(
          JSON.stringify(getInitialDashboardSearchFilter()),
        );
      }
      if (action.payload.selectedValue !== undefined)
        state.dashboardSearch.selectedValue = action.payload.selectedValue;
      if (action.payload.asOnDate !== undefined)
        state.dashboardSearch.asOnDate = action.payload.asOnDate;
      if (action.payload.toDate !== undefined)
        state.dashboardSearch.toDate = action.payload.toDate;
      if (action.payload.selectedType !== undefined)
        state.dashboardSearch.selectedType = action.payload.selectedType;
      if (action.payload.selectedAccount !== undefined)
        state.dashboardSearch.selectedAccount = action.payload.selectedAccount;
    },
    resetDashboardSearchFilter: state => {
      state.dashboardSearch = JSON.parse(
        JSON.stringify(getInitialDashboardSearchFilter()),
      ) as IDashboardSearchFilter;
    },
    resetFilter: () => {
      return JSON.parse(JSON.stringify(FilterStateDTO)) as IFilterState;
    },
  },
  extraReducers: builder => {
    builder.addCase(REHYDRATE, state => {
      if (!state.dashboardSearch) {
        state.dashboardSearch = JSON.parse(
          JSON.stringify(getInitialDashboardSearchFilter()),
        ) as IDashboardSearchFilter;
      }
    });
  },
});

export const {
  setFilter,
  toggleFilter,
  setDashboardSearchFilter,
  resetDashboardSearchFilter,
  resetFilter,
} = filterSlice.actions;
export default filterSlice.reducer;
