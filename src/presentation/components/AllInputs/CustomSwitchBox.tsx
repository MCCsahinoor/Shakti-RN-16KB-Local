import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Fonts } from '../../theme/theme';

interface CustomSwitchBoxProps {
  onPress: (value: string) => void;
  defaultTrue?: boolean;
  boxWidth?: number;
  boxheight?: number;
  fontSize?: number;
  elevation?: number;
  disabled?: boolean;
  options?: Array<{
    title: string;
    value: string;
  }>;
  selectedValue: string;
}

const CustomSwitchBox: React.FC<CustomSwitchBoxProps> = ({
  onPress,
  defaultTrue = false,
  boxWidth,
  boxheight = 35,
  fontSize = 13,
  elevation = 4,
  disabled = false,
  options,
  selectedValue
}) => {
  const [selectedIndex, setSelectedIndex] = useState(defaultTrue ? 1 : 0);

  return (
    <View
      style={{
        padding: 2,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: Colors.primary_shades_bg_5,
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.23,
        shadowRadius: 2.62,
        elevation: elevation,
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 10,
        opacity: disabled ? 0.5 : 1,
      }}>
      {options &&
        options.map((option, index) => {
          const isSelected = selectedValue === option.value;
          return (
            <View key={index} style={{ flex: 1 }}>
              <TouchableOpacity
                onPress={
                  disabled
                    ? undefined
                    : () => {
                      onPress(option.value);
                    }
                }
                style={{
                  minHeight: boxheight,
                  backgroundColor: isSelected
                    ? Colors.primary_shades_bg_5
                    : Colors.full_white,
                  paddingHorizontal: 5,
                  borderRadius: 9,
                }}>
                <Text
                  style={{
                    color: isSelected
                      ? Colors.full_white
                      : Colors.color_dark_gray,
                    textAlign: 'center',
                    lineHeight: boxheight,
                    fontSize: fontSize,
                    fontFamily: Fonts.PoppinsMedium,
                  }}>
                  {option.title}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}
    </View>
  );
};

export default CustomSwitchBox;
