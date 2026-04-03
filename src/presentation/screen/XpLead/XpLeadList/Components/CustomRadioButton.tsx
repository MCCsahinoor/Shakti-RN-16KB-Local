import {Text, TouchableOpacity, View} from 'react-native';
import {Colors, Fonts} from '../../../../theme/theme';

interface RadioButtonProps {
  label: string;
  value: string;
  selectedValue: string;
  onChange: (value: string) => void;
}

const CustomRadioButton: React.FC<RadioButtonProps> = ({
  label,
  value,
  selectedValue,
  onChange,
}) => {
  return (
    <TouchableOpacity
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 4,
      }}
      onPress={() => onChange(value)}>
      <View
        style={{
          height: 18,
          width: 18,
          borderRadius: 10,
          borderWidth: 1.5,
          borderColor: Colors.primary_shades_bg_5,
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 8,
        }}>
        {selectedValue === value && (
          <View
            style={{
              height: 12,
              width: 12,
              borderRadius: 6,
              backgroundColor: Colors.primary_shades_bg_5,
            }}
          />
        )}
      </View>
      <Text
        style={{fontFamily: Fonts.PoppinsMedium, fontSize: 11, lineHeight: 16}}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};
export default CustomRadioButton;
