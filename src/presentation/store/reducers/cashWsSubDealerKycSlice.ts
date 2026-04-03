import {createSlice} from '@reduxjs/toolkit';
import {
  ICashWsSubDealerBankInfo,
  ICashWsSubDealerBasicInfo,
  ICashWsSubDealerIDProofInfo,
  initialCashWsSubDealerBankInfo,
  initialCashWsSubDealerBasicInfo,
  initialCashWsSubDealerIDProofInfo,
} from '../types/cashWsSubDealer.interface';
import {initialSubDealerIDProofInfo} from '../types/subDealer.interface';

interface cashWsSubDealerKycSlice {
  basicInfo: ICashWsSubDealerBasicInfo;
  bankInfo: ICashWsSubDealerBankInfo;
  idProofInfo: ICashWsSubDealerIDProofInfo[];
  selectedTab: string;
  validatedTabs: string[];
}

const cashWsSubDealerKycSlice = createSlice({
  name: 'subDealerKyc',

  initialState: {
    basicInfo: initialCashWsSubDealerBasicInfo,
    bankInfo: initialCashWsSubDealerBankInfo,
    idProofInfo: initialCashWsSubDealerIDProofInfo,
    selectedTab: 'basicInformation',
    validatedTabs: [],
    ifscValidate: false,
  },
  reducers: {
    setCashWsSubDealerKyc: (state, action) => {
      console.log('this is cash ws subdealer action===>>', action.payload);
      return action.payload;
    },

    resetCashWsSubDealerKyc: () => {
      return {
        basicInfo: initialCashWsSubDealerBasicInfo,
        bankInfo: initialCashWsSubDealerBankInfo,
        idProofInfo: initialCashWsSubDealerIDProofInfo,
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

export const {setCashWsSubDealerKyc, resetCashWsSubDealerKyc, setIfscValidate} =
  cashWsSubDealerKycSlice.actions;
export default cashWsSubDealerKycSlice.reducer;
