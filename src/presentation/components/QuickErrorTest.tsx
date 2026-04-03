import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Fonts } from '../theme/theme';
import CustomButtons from './AllInputs/CustomButtons';

interface QuickErrorTestProps {
  style?: any;
}

const QuickErrorTest: React.FC<QuickErrorTestProps> = ({ style }) => {
  const [shouldThrow, setShouldThrow] = useState(false);

  const triggerError = () => {
    setShouldThrow(true);
  };

  // This will cause an error when shouldThrow is true
  if (shouldThrow) {
    throw new Error('Quick Test Error: This is a test error to verify ErrorBoundary functionality');
  }

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>Quick ErrorBoundary Test</Text>
      <Text style={styles.subtitle}>
        Click the button below to trigger an error and test the ErrorBoundary
      </Text>
      <CustomButtons
        title="Trigger Test Error"
        onPress={triggerError}
        isAPICall={false}
        disabled={false}
        radius={8}
        fontSize={14}
        paddingVertical={12}
        paddingHorizontal={20}
        type="Raised"
        bgColor={Colors.color_red}
        fontFamily={Fonts.PoppinsMedium}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.color_light_gray,
    padding: 16,
    borderRadius: 8,
    margin: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.color_black,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_dark_gray,
    marginBottom: 16,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default QuickErrorTest;
