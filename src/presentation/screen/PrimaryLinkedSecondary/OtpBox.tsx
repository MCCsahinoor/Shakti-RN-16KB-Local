import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Platform,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  View,
  ViewStyle,
  Pressable,
} from 'react-native';
import { Colors, Fonts } from '../../theme/theme';

type OtpBoxProps = {
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  autoFocus?: boolean;
  error?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  boxStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  selectionColor?: string;
};

const OtpBox = ({
  length = 4,
  value,
  onChange,
  onComplete,
  autoFocus = false,
  error = false,
  containerStyle,
  boxStyle,
  textStyle,
  selectionColor,
}: OtpBoxProps) => {
  const [digits, setDigits] = useState<string[]>(
    Array.from({ length }, (_, i) => value?.[i] ?? ''),
  );
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<TextInput>(null);
  const internalChange = useRef(false);
  // Sync from external value (e.g. SMS autofill) only — skip when
  // the change originated from our own typing to avoid double renders.
  useEffect(() => {
    if (internalChange.current) {
      internalChange.current = false;
      return;
    }
    if (value === undefined) return;

    const joined = digits.join('');
    if (value === joined) return;

    const nextDigits = Array.from({ length }, (_, i) => value[i] ?? '');
    setDigits(nextDigits);
  }, [value, length]);

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
      setFocused(true);
    }
  }, [autoFocus]);

  const emitChange = (nextDigits: string[]) => {
    const nextValue = nextDigits.join('');
    onChange?.(nextValue);

    const isComplete = nextDigits.every(d => d !== '');
    if (isComplete) {
      onComplete?.(nextValue);
    }
  };

  const handleDigitInput = (digit: string) => {
    if (!/^\d$/.test(digit)) return;

    const index = activeIndex;
    const nextDigits = [...digits];
    nextDigits[index] = digit;

    let nextIndex = index;
    if (index < length - 1) {
      nextIndex = index + 1;
    }

    setDigits(nextDigits);
    setActiveIndex(nextIndex);
    internalChange.current = true;
    emitChange(nextDigits);
  };

  const handleBackspace = () => {
    let index = activeIndex;
    const nextDigits = [...digits];

    if (nextDigits[index]) {
      nextDigits[index] = '';
    } else if (index > 0) {
      index = index - 1;
      nextDigits[index] = '';
    }

    setDigits(nextDigits);
    setActiveIndex(index);
    internalChange.current = true;
    emitChange(nextDigits);
  };

  const handleChangeText = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, '');
    if (!cleaned) {
      return;
    }

    // Handle paste or multi-character input (e.g. SMS autofill)
    if (cleaned.length > 1) {
      const nextDigits = [...digits];
      let idx = activeIndex;
      for (let i = 0; i < cleaned.length && idx < length; i++, idx++) {
        nextDigits[idx] = cleaned[i];
      }
      setDigits(nextDigits);
      setActiveIndex(Math.min(idx, length - 1));
      internalChange.current = true;
      emitChange(nextDigits);
      return;
    }

    handleDigitInput(cleaned[0]);
  };

  const handleKeyPress = ({ nativeEvent }: any) => {
    if (nativeEvent.key === 'Backspace') {
      handleBackspace();
    }
  };

  const focusInput = useCallback(() => {
    const input = inputRef.current;
    if (!input) return;

    // On Android, blurring first then focusing after a short delay
    // ensures the soft keyboard reliably reopens.
    if (Platform.OS === 'android') {
      input.blur();
      setTimeout(() => {
        input.focus();
      }, 100);
    } else {
      input.focus();
    }
  }, []);

  const handleBoxPress = (index: number) => {
    setActiveIndex(index);
    focusInput();
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {/* Hidden input wrapped in pointerEvents="none" so it never steals
          touches, but remains focusable programmatically via ref.focus() */}
      <View pointerEvents="none" style={styles.hiddenInputWrapper}>
        <TextInput
          ref={inputRef}
          value=""
          onChangeText={handleChangeText}
          onKeyPress={handleKeyPress}
          keyboardType="number-pad"
          autoCorrect={false}
          autoComplete="sms-otp"
          textContentType="oneTimeCode"
          importantForAutofill="yes"
          caretHidden
          showSoftInputOnFocus={true}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={styles.hiddenInput}
        />
      </View>

      {digits.map((digit, index) => {
        const isActive = focused && index === activeIndex;
        const isFilled = !!digit;

        return (
          <Pressable
            key={index}
            onPress={() => handleBoxPress(index)}
            style={[
              styles.box,
              error && styles.boxError,
              index !== length - 1 && styles.boxSpacing,
              boxStyle,
              isActive && styles.boxActive,
              isFilled && styles.boxFilled,
            ]}
          >
            {digit ? (
              <Text style={[styles.digitText, textStyle]}>
                {digit}
              </Text>
            ) : isActive ? (
              <View
                style={[
                  styles.cursor,
                  { backgroundColor: selectionColor ?? Colors.primary_shades_bg_5 },
                ]}
              />
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  hiddenInputWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  hiddenInput: {
    width: '100%',
    height: '100%',
    opacity: 0,
  },
  box: {
    width: 44,
    height: 52,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: 'rgba(229, 197, 143, 0.6)',
    backgroundColor: '#FFFDF8' + '10',
    justifyContent: 'center',
    alignItems: 'center',
  },
  boxSpacing: {
    marginRight: 6,
  },
  boxActive: {
    borderColor: Colors.primary_shades_bg_5,
    borderWidth: 2,
    backgroundColor: Colors.primary_shades_bg_5 + '08',
  },
  boxFilled: {
    borderColor: Colors.primary_shades_bg_5 + '80',
    backgroundColor: Colors.primary_shades_bg_5 + '06',
  },
  boxError: {
    borderColor: Colors.color_red,
  },
  digitText: {
    fontSize: 20,
    fontFamily: Fonts.RobotoMedium,
    color: Colors.textColor,
    includeFontPadding: false,
    textAlignVertical: 'center',
    padding: 0,
  },
  cursor: {
    width: 2,
    height: 22,
    borderRadius: 1,
  },
});

export default OtpBox;
