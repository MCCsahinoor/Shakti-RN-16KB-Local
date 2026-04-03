import React from 'react';
import {Modal, View, Text, TextInput, StyleSheet} from 'react-native';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import {Colors} from '../../../../theme/theme';
import CustomToastUI from '../../../../components/CustomToastUI';

interface CustomRemarksModalProps {
  visible: boolean;
  isRequired: boolean;
  title?: string;
  subtitle?: string;
  value: string;
  onChangeText: (text: string) => void;
  onCancel: () => void;
  onSubmit: () => void;
}

const CustomRemarksModal: React.FC<CustomRemarksModalProps> = ({
  visible,
  isRequired = false,
  title = 'Rejection Remarks',
  subtitle = 'Please provide remarks for rejection',
  value,
  onChangeText,
  onCancel,
  onSubmit,
}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onCancel}
      statusBarTranslucent={true}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {title}{' '}
            <Text style={styles.modalTitleRequired}>
              {isRequired ? '*' : ''}
            </Text>
          </Text>
          {!!subtitle && <Text style={styles.modalSubtitle}>{subtitle}</Text>}
          <TextInput
            style={styles.remarksInput}
            placeholder="Enter remarks..."
            value={value}
            onChangeText={onChangeText}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
          <View style={styles.modalButtonContainer}>
            <CustomButton
              title="Cancel"
              onPress={onCancel}
              paddingVertical={8}
              paddingHorizontal={16}
              fontSize={12}
              radius={8}
              type="Stroked"
              bgColor={Colors.primary_shades_bg_5}
              isAPICall={false}
              disabled={false}
            />
            <CustomButton
              title="Submit"
              onPress={onSubmit}
              paddingVertical={8}
              paddingHorizontal={16}
              fontSize={12}
              disabled={false}
              radius={8}
              type="Flat"
              bgColor={Colors.primary_shades_bg_5}
              useGradient={true}
              gradientColors={[
                Colors.primary_shades_bg_2,
                Colors.primary_shades_bg_5,
              ]}
              isAPICall={false}
            />
          </View>
        </View>
      </View>
      <CustomToastUI />
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    width: '85%',
    maxWidth: 340,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 6,
  },
  modalSubtitle: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 10,
  },
  remarksInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 10,
    fontSize: 13,
    minHeight: 80,
    marginBottom: 14,
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  modalTitleRequired: {
    color: Colors.RedColor,
  },
});

export default CustomRemarksModal;
