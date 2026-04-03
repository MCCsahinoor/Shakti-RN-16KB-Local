import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '../../store';

export interface IAlertState {
  isVisible: boolean;
  headerText: string;
  subHeaderText?: string;
  confirmActionButtonText: string;
  skipButtonText?: string;
  allowSkip: boolean;
  iconName?: string;
  htmlMessage?: boolean;
  confirmPayload?: any;
  hideModal?: () => void;
}

// Separate interface for alert options that includes callbacks
export interface IAlertOptions extends IAlertState {
  onConfirm?: () => void;
  onSkip?: () => void;
  onBackdropPress?: () => void;
}

const initialState: IAlertState = {
  isVisible: false,
  headerText: '',
  subHeaderText: '',
  confirmActionButtonText: 'OK',
  skipButtonText: 'Skip for now',
  allowSkip: false,
  iconName: 'alert',
  htmlMessage: false,
  confirmPayload: null,
};

// Store callbacks outside of Redux state
let currentCallbacks: {
  onConfirm?: () => void;
  onSkip?: () => void;
  onBackdropPress?: () => void;
  customComponents?: React.ReactNode;
} = {};

const alertSlice = createSlice({
  name: 'alert',
  initialState,
  reducers: {
    showAlert: (
      state,
      action: PayloadAction<Omit<IAlertOptions, 'onConfirm' | 'onSkip' | 'onBackdropPress'>>,
    ) => {
      return {
        ...state,
        ...action.payload,
        isVisible: true,
      };
    },
    hideAlert: state => {
      currentCallbacks = {};
      return {
        ...initialState,
      };
    },
  },
});

// Action creators for handling confirm and skip
export const handleConfirm = () => {
  return (dispatch: AppDispatch) => {
    if (currentCallbacks.onConfirm) {
      currentCallbacks.onConfirm();
    }
    dispatch(hideAlert());
  };
};

export const handleSkip = () => {
  return (dispatch: AppDispatch) => {
    if (currentCallbacks.onSkip) {
      currentCallbacks.onSkip();
    }
    dispatch(hideAlert());
  };
};

export const handleBackdropPress = () => {
  return (dispatch: AppDispatch) => {
    if (currentCallbacks.onBackdropPress) {
      currentCallbacks.onBackdropPress();
    } else {
      dispatch(hideAlert());
    }
  };
};

// Helper function to show alert with callbacks
export const showAlertWithCallbacks =
  (options: IAlertOptions) => (dispatch: AppDispatch) => {
    const { onConfirm, onSkip, onBackdropPress, ...alertState } = options;
    currentCallbacks = { onConfirm, onSkip, onBackdropPress };
    dispatch(showAlert({ ...alertState }));
  };

export const { showAlert, hideAlert } = alertSlice.actions;
export default alertSlice.reducer;
