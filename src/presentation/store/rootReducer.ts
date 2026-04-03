import { combineReducers } from '@reduxjs/toolkit';
import filterReducer from './reducers/filterSlice';
import alertReducer from './reducers/alertSlice';
import salesTeamDetailsReducer from './reducers/salesTeamDetailsSlice';
import subDealerKycReducer from './reducers/subDealerKycSlice';
import cashWsSubDealerKycReducer from './reducers/cashWsSubDealerKycSlice';
import xpLeadEntryReducer from './reducers/xpLeadEntrySlice';
import cartReducer from './reducers/cartSlice';
import feedbackSectionReducer from './reducers/feedbackSectionSlice';

const rootReducer = combineReducers({
  filter: filterReducer,
  alert: alertReducer,
  salesTeamDetails: salesTeamDetailsReducer,
  subDealerKycDetails: subDealerKycReducer,
  cashWssubDealerKycDetails: cashWsSubDealerKycReducer,
  XpLeadEntryDetails: xpLeadEntryReducer,
  cart: cartReducer,
  feedbackSection: feedbackSectionReducer,
});

export default rootReducer;

export type RootState = ReturnType<typeof rootReducer>;
