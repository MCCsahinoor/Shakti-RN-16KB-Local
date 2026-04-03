import {createSlice} from '@reduxjs/toolkit';
import {
  IFinalSubmit,
  initialAddressDetails,
  initialBasicInfo,
  initialFinalSubmit,
  initialRequirements,
  ILovData,
  initialLovData,
} from '../types/xpLeadEntry.interface';

interface xpLeadEntrySlice {
  basicInfo: initialBasicInfo;
  addressDetails: initialAddressDetails;
  requirements: initialRequirements;
  finalSubmit: IFinalSubmit;
  selectedTab: string;
  validatedTabs: string[];
  lovData: ILovData;
  isLovDataLoading: boolean;
}

const xpLeadEntrySlice = createSlice({
  name: 'xpLeadEntry',
  initialState: {
    basicInfo: initialBasicInfo,
    addressDetails: initialAddressDetails,
    requirements: initialRequirements,
    finalSubmit: initialFinalSubmit,
    selectedTab: 'BasicInformation',
    validatedTabs: [] as string[],
    lovData: initialLovData,
    isLovDataLoading: false,
  },
  reducers: {
    setLeadEntry: (state, action) => {
      console.log('setLeadEntry');
      console.log('this is action payload', action.payload);
      return action.payload;
    },
    setBasicInfo: (state, action) => {
      state.basicInfo = {...state.basicInfo, ...action.payload};
      state.selectedTab = 'AddressDetails';
      console.log('this is state', state);
      console.log('this is action payload', action.payload);
    },
    updateBasicInfoField: (state, action) => {
      state.basicInfo = {...state.basicInfo, ...action.payload};
    },
    setAddressDetails: (state, action) => {
      state.addressDetails = {...state.addressDetails, ...action.payload};
      state.selectedTab = 'Requirements';
    },
    setRequirements: (state, action) => {
      state.requirements = {...state.requirements, ...action.payload};
      //  state.selectedTab = 'FinalSubmit';
    },
    setFinalSubmit: (state, action) => {
      state.finalSubmit = {...state.finalSubmit, ...action.payload};
    },
    setSelectedTab: (state, action) => {
      state.selectedTab = action.payload;
    },
    addValidatedTab: (state, action: {payload: string}) => {
      if (!state.validatedTabs.includes(action.payload)) {
        state.validatedTabs.push(action.payload);
      }
    },
    setLovData: (state, action) => {
      state.lovData = action.payload;
    },
    setLovDataLoading: (state, action: {payload: boolean}) => {
      state.isLovDataLoading = action.payload;
    },
    resetLeadEntry: () => {
      console.log('resetLeadEntry');
      return {
        basicInfo: initialBasicInfo,
        addressDetails: initialAddressDetails,
        requirements: initialRequirements,
        finalSubmit: initialFinalSubmit,
        selectedTab: 'BasicInformation',
        validatedTabs: [],
        lovData: initialLovData,
        isLovDataLoading: false,
      };
    },
  },
});

export const {
  setLeadEntry,
  setBasicInfo,
  updateBasicInfoField,
  setAddressDetails,
  setRequirements,
  setFinalSubmit,
  setSelectedTab,
  addValidatedTab,
  setLovData,
  setLovDataLoading,
  resetLeadEntry,
} = xpLeadEntrySlice.actions;

export default xpLeadEntrySlice.reducer;
