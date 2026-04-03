import React, { useState, useRef, useEffect, KeyboardEvent, ClipboardEvent } from 'react';
import { View, TextInput } from 'react-native';

interface CustomOtpInputProps {
  length?: number;
  onComplete?: (otp: string) => void;
  disabled?: boolean;
}

const CustomOtpInput: React.FC<CustomOtpInputProps> = ({
  length = 4,
  onComplete,
  disabled = false,
}) => {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(''));
  const inputRefs = useRef<(HTMLInputElement | null | any)[]>([]);

  // Initialize refs array
  if (inputRefs.current.length !== length) {
    inputRefs.current = Array(length).fill(null);
  }

  // Auto focus first input when component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputRefs.current[0] && !disabled) {
        inputRefs.current[0].focus();
      }
    }, 300); // Small delay to ensure modal is fully rendered

    return () => clearTimeout(timer);
  }, [disabled]);

  const handleChange = (index: number, value: any) => {
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Move to next input if value is entered
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Call onComplete when all digits are filled
    if (newOtp.every(digit => digit !== '')) {
      onComplete?.(newOtp.join(''));
    }
  };

  const handleKeyDown = (index: number, e: any) => {
    const key = e.nativeEvent.key;

    if (key === 'Backspace' && !otp[index] && index > 0) {
      // Move to previous input on backspace if current input is empty
      inputRefs.current[index - 1]?.focus();
    } else if (/^\d$/.test(key) && index < length - 1) {
      // Move to next input when typing a number
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    // e.preventDefault();
    // const pastedData = e.clipboardData.getData('text/plain');
    // const pastedNumbers = pastedData.replace(/[^0-9]/g, '').slice(0, length);
    // const newOtp = [...otp];
    // pastedNumbers.split('').forEach((digit: string, index: number) => {
    //   newOtp[index] = digit;
    // });
    // setOtp(newOtp);
    // // Focus last input or first empty input
    // const lastFilledIndex = newOtp.findIndex(digit => !digit);
    // const focusIndex = lastFilledIndex === -1 ? length - 1 : lastFilledIndex;
    // inputRefs.current[focusIndex]?.focus();
    // if (newOtp.every(digit => digit !== '')) {
    //   onComplete?.(newOtp.join(''));
    // }
  };

  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      {otp.map((digit, index) => (
        <TextInput
          key={index}
          ref={el => {
            inputRefs.current[index] = el;
          }}
          keyboardType="numeric"
          maxLength={1}
          value={digit}
          editable={!disabled}
          autoFocus={index === 0}
          onChangeText={value => handleChange(index, value)}
          onKeyPress={e => handleKeyDown(index, e)}
          style={{
            width: 48,
            height: 48,
            textAlign: 'center',
            borderWidth: 1,
            borderRadius: 8,
            borderColor: '#000',
          }}
        />
      ))}
    </View>
  );
};

export default CustomOtpInput;
