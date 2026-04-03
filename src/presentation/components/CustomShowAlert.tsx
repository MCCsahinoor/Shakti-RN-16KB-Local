import React from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {RootState} from '../store';
import {
  hideAlert,
  handleConfirm,
  handleSkip,
  handleBackdropPress,
} from '../store/reducers/alertSlice';
import {AppDispatch} from '../store';
import CustomAlertUI from './CustomAlertUI';
import { View, Text } from 'react-native';

const CustomShowAlert: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const alertState = useSelector((state: RootState) => state.alert);

  const onConfirm = () => {
    dispatch(handleConfirm());
  };

  const onSkip = () => {
    dispatch(handleSkip());
  };

  const onBackdropPress = () => {
    dispatch(handleBackdropPress());
  };

  return (
    <CustomAlertUI
      modalVisible={alertState.isVisible}
      headerText={alertState.headerText}
      subHeaderText={alertState.subHeaderText}
      confirmActionButtonText={alertState.confirmActionButtonText}
      skipButtonText={alertState.skipButtonText}
      allowSkip={alertState.allowSkip}
      iconName={alertState.iconName}
      htmlMessage={alertState.htmlMessage}
      confirmAction={onConfirm}
      skipNow={onSkip}
      hideModal={() => dispatch(hideAlert())}
      onBackdropPress={onBackdropPress} 
    />
  );
};

export default CustomShowAlert;
