import {createSlice} from '@reduxjs/toolkit';
import {
  IBankInfo,
  IBasicInfo,
  IDProofInfo,
  initialBankInfo,
  initialBasicInfo,
  initialIDProofInfo,
} from '../types/saleTeamDetails.interface';

interface salesTeamDetailsSlice {
  basicInfo: IBasicInfo;
  bankInfo: IBankInfo;
  idProofInfo: IDProofInfo;
  selectedTab: string;
  isValidate: string[];
  submittedChips: string[];
  selectedItems: string[];
}

const salesTeamDetailsSlice = createSlice({
  name: 'salesTeamDetails',

  initialState: {
    basicInfo: initialBasicInfo,
    bankInfo: initialBankInfo,
    idProofInfo: [initialIDProofInfo],
    selectedTab: 'basicInformation',

    validatedTabs: [],
    ifscValidate: false,
  },
  reducers: {
    setSalesTeamDetails: (state, action) => {
      console.log('setSalesTeamDetails');
      console.log('this is action payload', action.payload);

      return action.payload;
    },
    resetSalesTeamDetails: () => {
      console.log('resetSalesTeamDetails');
      return {
        basicInfo: initialBasicInfo,
        bankInfo: initialBankInfo,
        idProofInfo: [initialIDProofInfo],
        selectedTab: 'basicInformation',

        validatedTabs: [],
        ifscValidate: false,
      };
    },
    setIfscValidate: (state, action) => {
      console.log('setIfscValidate');
      return {
        ...state,
        ifscValidate: action.payload,
      };
    },
  },
});

export const {setSalesTeamDetails, resetSalesTeamDetails, setIfscValidate} =
  salesTeamDetailsSlice.actions;
export default salesTeamDetailsSlice.reducer;
