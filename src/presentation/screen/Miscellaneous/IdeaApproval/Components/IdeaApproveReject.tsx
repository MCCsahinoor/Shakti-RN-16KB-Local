import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useDispatch } from 'react-redux';
import { Colors } from '../../../../theme/theme';
import CustomBottomSheet from '../../../../components/CustomBottomSheet';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import CustomInputField from '../../../../components/AllInputs/CustomInputField';
import { IdeaApproveRejectUseCase } from '../../../../../domain/useCases/IdeaApproval/IdeaApproveRejectUseCase';
import { MiscellaneousRepository } from '../../../../../infrastructure/repositories/Miscellaneous/MiscellaneousRepository';
import { CommonToastModel } from '../../../../utils/ToastMessageModel';
import CustomSubmitModal from '../../../../components/CustomSubmitModal';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../../store/reducers/alertSlice';
import { AppDispatch } from '../../../../store';
import { I_InsertUpdateIdeaApprovReject_Request } from '../../../../../domain/repositories/IMiscellaneousRepository';

interface IdeaApproveRejectProps {
  visible: boolean;
  onDismiss: (success?: boolean) => void;
  ulmId: number;
  actualProjectValue: number;
  approvRejectType: 'accept' | 'reject';
  turnkeyContYn: string;
}

const IdeaApproveReject: React.FC<IdeaApproveRejectProps> = ({
  visible,
  onDismiss,
  ulmId,
  actualProjectValue,
  approvRejectType,
  turnkeyContYn,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [tlvValue, setTlvValue] = useState('');
  const [remarks, setRemarks] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const miscellaneousRepository = new MiscellaneousRepository();
  const ideaApproveRejectUseCase = new IdeaApproveRejectUseCase(
    miscellaneousRepository,
  );

  useEffect(() => {
    if (visible) {
      // Reset form when modal opens - always set TLV to actual project value
      setTlvValue(actualProjectValue.toString());
      setRemarks('');
    }
  }, [visible, actualProjectValue]);

  const handleDismiss = () => {
    setTlvValue('');
    setRemarks('');
    onDismiss();
  };

  const validateForm = (): boolean => {
    if (approvRejectType === 'accept') {
      // TLV value is now always set to actual project value, so validation is simpler
      // if (!tlvValue || tlvValue.trim() === '') {
      //   CommonToastModel('error', 'TLV value (in lakhs) is mandatory.', 2000);
      //   return false;
      // }

      // const tlvNum = parseFloat(tlvValue);
      // if (isNaN(tlvNum) || tlvNum === 0) {
      //   CommonToastModel('error', 'TLV value (in lakhs) must be greater than zero.', 2000);
      //   return false;
      // }
    }

    if (approvRejectType === 'reject') {
      if (!remarks || remarks.trim() === '') {
        CommonToastModel('error', 'Remarks is mandatory.', 2000);
        return false;
      }
    }

    return true;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: `IDEA Site ${approvRejectType !== 'reject' ? 'APPROVAL' : 'REJECTION'}`,
        subHeaderText: 'Are you sure you want to submit?',
        confirmActionButtonText: 'YES, SUBMIT',
        skipButtonText: 'CANCEL',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          finalSubmit();
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const finalSubmit = async () => {
    try {
      setIsLoading(true);
      const postObj: I_InsertUpdateIdeaApprovReject_Request = {
        ulm_id: ulmId,
        actual_project_value: tlvValue ? Number(tlvValue) : 0,
        apprv_yn: approvRejectType === 'accept' ? 'Y' : 'N',
        remarks: remarks || '',
      };
      console.log('postObj===> ', postObj);
      const response = await ideaApproveRejectUseCase.execute(postObj);
      console.log('response===> ', response);

      if (response.ValidUserYN === 'Y') {
        if (response.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            response.Msg || 'Submitted successfully!',
            3000,
          );
          onDismiss(true);
        } else {
          CommonToastModel('error', response.Msg || 'Submission failed.', 3000);
        }
      } else {
        CommonToastModel('error', response.Msg || 'Invalid user', 3000);
      }
    } catch (error) {
      console.log('Error in finalSubmit:', error);
      CommonToastModel('error', 'Error occurred while processing', 3000);
    } finally {
      setIsLoading(false);
      dispatch(hideAlert());
    }
  };

  return (
    <>
      <CustomBottomSheet
        isVisible={visible}
        onClose={handleDismiss}
        sheetTitle={`${approvRejectType !== 'reject' ? 'Approve' : 'Reject'
          } Reason`}
        hideCloseButton={true}>
        <View>
          {/* TLV Value Input - Only for Accept */}
          {approvRejectType === 'accept' && (
            <View style={styles.inputContainer}>
              <CustomInputField
                label="TLV value(in lakhs)"
                requiredStar={true}
                placeholder="Enter TLV value in lakhs."
                value={tlvValue}
                onChangeText={undefined}
                keyboardType="numeric"
                maxLength={10}
                isFloatingLabel={false}
                readOnly={true}
              />
            </View>
          )}

          {/* Remarks Input */}
          <View style={styles.inputContainer}>
            <CustomInputField
              label="Remarks"
              requiredStar={approvRejectType === 'reject'}
              placeholder={
                approvRejectType === 'reject'
                  ? 'Enter rejection remarks...'
                  : 'Enter remarks...'
              }
              value={remarks}
              onChangeText={setRemarks}
              multiline={true}
              maxLength={500}
              isFloatingLabel={false}
            />
          </View>

          {/* Button Container */}
          <View style={styles.buttonContainer}>
            <View style={styles.buttonWrapper}>
              <CustomButton
                title="Cancel"
                onPress={handleDismiss}
                type="Stroked"
                paddingVertical={10}
                paddingHorizontal={5}
                fontSize={13}
                disabled={isLoading}
                isAPICall={false}
                radius={8}
                bgColor={Colors.primary_shades_bg_2}
              />
            </View>
            <View style={styles.buttonWrapper}>
              <CustomButton
                title="Submit"
                onPress={handleSubmit}
                type="Flat"
                paddingVertical={10}
                paddingHorizontal={5}
                fontSize={13}
                disabled={isLoading}
                isAPICall={isLoading}
                radius={8}
                bgColor={Colors.GreenColor}
                useGradient={true}
                gradientColors={[
                  Colors.primary_shades_bg_3,
                  Colors.primary_shades_bg_5,
                ]}
              />
            </View>
          </View>
        </View>
      </CustomBottomSheet>
      <CustomSubmitModal
        visible={isLoading}
        onRequestClose={() => setIsLoading(false)}
        title={`${approvRejectType !== 'reject' ? 'Approve' : 'Reject'
          } Idea`}
        subtitle={`Please wait while we process your ${approvRejectType !== 'reject' ? 'approval' : 'rejection'
          } request`}
      />
    </>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
    marginBottom: 10,
  },
  buttonWrapper: {
    width: '48%',
  },
});

export default IdeaApproveReject;