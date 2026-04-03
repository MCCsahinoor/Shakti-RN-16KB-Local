import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  currentSection: 1,
  totalSections: 1,
};

const feedbackSectionSlice = createSlice({
  name: 'feedbackSection',
  initialState,
  reducers: {
    nextSection: state => {
      if (state.currentSection < state.totalSections) {
        state.currentSection += 1;
      }
    },
    prevSection: state => {
      if (state.currentSection > 1) {
        state.currentSection -= 1;
      }
    },
    setSection: (state, action) => {
      const target = action.payload;
      if (target >= 1 && target <= state.totalSections) {
        state.currentSection = target;
      }
    },
    setTotalSections: (state, action) => {
      const total = Math.max(1, action.payload || 1);
      state.totalSections = total;
      if (state.currentSection > total) {
        state.currentSection = total;
      }
    },
    resetInitialState: state => {
      state.currentSection = initialState.currentSection;
      state.totalSections = initialState.totalSections;
    },
  },
});

export const {nextSection, prevSection, setSection, setTotalSections, resetInitialState} =
  feedbackSectionSlice.actions;
export default feedbackSectionSlice.reducer;

