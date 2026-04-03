import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  KeyboardTypeOptions,
  TextStyle,
  TextInputProps,
} from 'react-native';
import {Colors, Fonts} from '../../theme/theme';

export interface I_Input {
  label?: string;
  placeholder?: string;
  requiredStar: boolean;
  onKeyPress?: Function;
  maxLength?: number;
  data?: any;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
  error?: any;
  value?: any;
  readOnly?: boolean;
  onChangeText?: Function;
  defaultValue?: any;
  indexValue?: number;
  isCapitalize?: boolean;
  isSecureTextEntry?: boolean;
  textAppend?: string;
  requiredDoubleStar?: boolean;
  isNotAllowPaste?: boolean;
  isFloatingLabel: boolean;
  autoCorrect?: boolean;
  autoComplete?: TextInputProps['autoComplete'];
  spellCheck?: boolean;
}
function CustomInputField({
  label,
  requiredStar,
  placeholder,
  onKeyPress,
  maxLength,
  keyboardType,
  value,
  readOnly,
  multiline,
  error,
  onChangeText,
  defaultValue,
  indexValue,
  isCapitalize,
  textAppend,
  isSecureTextEntry,
  requiredDoubleStar,
  isNotAllowPaste,
  isFloatingLabel,
  autoCorrect,
  autoComplete,
  spellCheck,
}: I_Input) {
  const [inputValue, setInputValue] = useState<string>('');
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (value !== undefined && value !== null) {
      setInputValue(value.toString());
    } else if (defaultValue !== undefined && defaultValue !== null) {
      setInputValue(defaultValue.toString());
    }
  }, [value, defaultValue]);

  const labelStyle = {
    ...stylesIn.FormLabel,
    position: isFloatingLabel ? 'absolute' : 'relative',
    top: isFloatingLabel ? (inputValue || isFocused ? -11 : 13) : 0,
    left: isFloatingLabel ? 8 : 6,
    backgroundColor:
      isFloatingLabel && (inputValue || isFocused)
        ? Colors.full_white
        : 'transparent',
    paddingHorizontal: isFloatingLabel ? (inputValue || isFocused ? 4 : 6) : 6,
    paddingVertical: isFloatingLabel && inputValue ? 0 : 0,
    fontSize: isFloatingLabel ? (inputValue || isFocused ? 10 : 11) : 11,
    zIndex: isFloatingLabel ? 1 : 0,
    borderRadius: isFloatingLabel ? 3 : 0,
    lineHeight: 14,
  };

  return (
    <View style={{...stylesIn.FormGroup}}>
      <View
        pointerEvents={readOnly ? 'none' : 'auto'}
        style={{
          ...stylesIn.FormInput,
          borderColor:
            requiredStar && error && inputValue?.length == 0
              ? 'red'
              : Colors.color_gray,
          backgroundColor: readOnly
            ? Colors.color_light_gray
            : Colors.full_white,
          flexDirection: multiline ? 'column' : 'row',
          justifyContent: multiline ? 'flex-start' : 'space-between',
          alignItems: multiline ? 'flex-start' : 'center',
          position: 'relative',
          paddingTop: 8,
          paddingBottom: 8,
        }}>
        <Text style={labelStyle as TextStyle}>
          {isFloatingLabel
            ? isFocused
              ? label
              : `Enter ${label}`
            : `${label}:`}
          {requiredStar && <Text style={stylesIn.RequiredStar}> *</Text>}
          {requiredDoubleStar && <Text style={stylesIn.RequiredStar}>*</Text>}
        </Text>
        <View
          style={{
            ...stylesIn.rightTextSection,
            maxWidth: multiline ? '100%' : '60%',
            flex: 1,
          }}>
          <TextInput
            style={{
              fontFamily: Fonts.PoppinsMedium,
              color: Colors.color_black,
              fontSize: 12,
              paddingHorizontal: 6,
              paddingVertical: 3,
              textAlign: isFloatingLabel ? 'left' : 'right',
              backgroundColor: 'transparent',
              flex: 1,
              minWidth: 0,
              height:
                multiline || (inputValue && inputValue.length > 30)
                  ? undefined
                  : 'auto',
              textAlignVertical:
                multiline || (inputValue && inputValue.length > 30)
                  ? 'top'
                  : 'center',
            }}
            placeholder={placeholder || 'Please enter.'}
            // Debug: Log placeholder and inputValue
            // console.log('Placeholder:', placeholder, 'InputValue:', inputValue, 'Value:', value, 'DefaultValue:', defaultValue)
            placeholderTextColor={Colors.color_gray}
            onKeyPress={e =>
              onKeyPress ? onKeyPress(e, indexValue ?? null) : null
            }
            maxLength={maxLength}
            keyboardType={keyboardType}
            value={inputValue || ''}
            readOnly={readOnly}
            multiline={
              multiline || (inputValue && inputValue.length > 30) ? true : false
            }
            numberOfLines={
              multiline ? 3 : inputValue && inputValue.length > 30 ? 2 : 1
            }
            onChangeText={e => {
              setInputValue(e);
              onChangeText && onChangeText(e, indexValue ?? null);
            }}
            secureTextEntry={isSecureTextEntry}
            autoCapitalize={isCapitalize ? 'characters' : 'none'}
            contextMenuHidden={isNotAllowPaste}
            autoCorrect={autoCorrect}
            autoComplete={autoComplete}
            spellCheck={spellCheck}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}></TextInput>
          {textAppend && (
            <View style={{...stylesIn.extraTextBox}}>
              <View style={{flex: 1}}>
                <Text style={{...stylesIn.extraText}}>{textAppend}</Text>
              </View>
            </View>
          )}
        </View>
      </View>
      {error && <Text style={{...stylesIn.errorMsgStyle}}>{error}</Text>}
    </View>
  );
}

const stylesIn = StyleSheet.create({
  FormGroup: {
    marginBottom: 8,
    width: '100%',
  },
  FormInput: {
    backgroundColor: Colors.full_white,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    minHeight: 38,
    height: 'auto',
    shadowColor: 'rgba(0, 0, 0, 0.8)',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
    borderWidth: 1,
    borderRadius: 6,
    position: 'relative',
    paddingTop: 8,
    paddingBottom: 8,
  },
  FormLabel: {
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_gray,
    fontSize: 11,
    paddingHorizontal: 6,
    paddingVertical: 3,
    margin: 0,
    padding: 0,
    maxWidth: '40%',
    textAlign: 'left',
  },
  rightTextSection: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    maxWidth: '60%',
    flex: 1,
    minWidth: 0,
  },
  selectedTextStyle: {
    margin: 0,
    padding: 0,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_black,
    fontSize: 12,
    paddingHorizontal: 6,
    paddingVertical: 3,
    textAlign: 'left',
    width: '100%',
    flex: 1,
    minWidth: 0,
  },
  extraTextBox: {
    minWidth: 25,
    paddingHorizontal: 3,
    backgroundColor: '#F5F5F5',
    borderLeftWidth: 1,
    borderLeftColor: '#00000010',
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
    verticalAlign: 'middle',
  },
  extraText: {
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_black,
    fontSize: 9,
    margin: 'auto',
    flex: 1,
    verticalAlign: 'middle',
    textAlign: 'center',
  },
  placeholderStyle: {},
  RequiredStar: {
    color: Colors.color_red,
    fontSize: 12,
  },
  errorMsgStyle: {
    fontSize: 9,
    color: Colors.color_red,
    fontFamily: Fonts.PoppinsMedium,
    marginTop: 3,
    marginLeft: 5,
  },
});

export default CustomInputField;
