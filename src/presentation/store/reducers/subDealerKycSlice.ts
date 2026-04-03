import {createSlice} from '@reduxjs/toolkit';
import {
  initialSubDealerBankInfo,
  initialSubDealerBasicInfo,
  initialSubDealerIDProofInfo,
  ISubDealerBankInfo,
  ISubDealerBasicInfo,
  ISubDealerIDProofInfo,
} from '../types/subDealer.interface';

interface subDealerKycSlice {
  basicInfo: ISubDealerBasicInfo;
  bankInfo: ISubDealerBankInfo;
  idProofInfo: ISubDealerIDProofInfo[];
  selectedTab: string;
  validatedTabs: string[];
}

const subDealerKycSlice = createSlice({
  name: 'subDealerKyc',

  initialState: {
    basicInfo: initialSubDealerBasicInfo,
    bankInfo: initialSubDealerBankInfo,
    idProofInfo: initialSubDealerIDProofInfo,
    selectedTab: 'basicInformation',
    validatedTabs: [],
    ifscValidate: false,
  },
  reducers: {
    setSubDealerKyc: (state, action) => {
      return action.payload;
    },
    resetSubDealerKyc: () => {
      return {
        basicInfo: initialSubDealerBasicInfo,
        bankInfo: initialSubDealerBankInfo,
        idProofInfo: initialSubDealerIDProofInfo,
        selectedTab: 'basicInformation',
        validatedTabs: [],
        ifscValidate: false,
      };
    },
    setIfscValidate: (state, action) => {
      return {
        ...state,
        ifscValidate: action.payload,
      };
    },
  },
});

export const {setSubDealerKyc, resetSubDealerKyc, setIfscValidate} =
  subDealerKycSlice.actions;
export default subDealerKycSlice.reducer;
