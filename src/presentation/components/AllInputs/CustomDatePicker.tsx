import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import moment from 'moment';
import DateTimePicker, {
  DateType,
  useDefaultStyles,
} from 'react-native-ui-datepicker';
import { Colors, Fonts } from '../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomButton from './CustomButtons';
import CustomBottomSheet from '../CustomBottomSheet';

interface CustomDatePickerProps {
  label?: string;
  required?: boolean;
  maxDate?: string;
  minDate?: string;
  selectedDate?: string;
  onSelectDate: (date: string) => void;
  isVisible: boolean;
  setIsVisible: (visible: boolean) => void;
  paddingHorizontal?: number;
  paddingBottom?: number;
  paddingTop?: number;
  showLabel?: boolean;
  labelInside?: boolean;
  disabled?: boolean;
  errorMessage?: string;
}

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({
  label,
  required,
  maxDate,
  minDate,
  selectedDate,
  onSelectDate,
  isVisible,
  setIsVisible,
  paddingHorizontal = 0,
  paddingBottom = 8,
  paddingTop = 0,
  showLabel = true,
  labelInside = true,
  disabled = false,
  errorMessage = '',
}) => {
  const [internalDate, setInternalDate] = useState<Date | null>(null);
  const defaultStyles = useDefaultStyles();

  useEffect(() => {
    if (selectedDate && moment(selectedDate, 'YYYY-MM-DD', true).isValid()) {
      setInternalDate(moment(selectedDate, 'YYYY-MM-DD').toDate());
    } else {
      setInternalDate(null);
    }
  }, [selectedDate]);

  const handleDateChange = ({ date }: { date: DateType }) => {
    if (!date) return;

    // Convert to timestamp first to ensure compatibility
    const timestamp = new Date(date.toString()).getTime();
    const formattedDate = moment(timestamp).format('YYYY-MM-DD');
    setInternalDate(new Date(timestamp));
    onSelectDate(formattedDate);
    setIsVisible(false);
  };

  const formattedDate = internalDate
    ? moment(internalDate).format('DD-MM-YYYY')
    : 'Select';

  const handleClose = () => setIsVisible(false);

  return (
    <View style={{ paddingHorizontal, paddingBottom, paddingTop }}>
      <Pressable
        onPress={() => !disabled && setIsVisible(true)}
        style={{
          borderWidth: 1,
          borderColor: required && errorMessage ? 'red' : Colors.color_gray,
          backgroundColor: disabled ? '#E0E0E0' : Colors.full_white,
          borderRadius: 5,
          shadowColor: 'rgba(0, 0, 0, 0.8)',
          elevation: 2,
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 0.2,
          shadowRadius: 1.41,
        }}
        className={`border rounded-lg w-full flex-row justify-between items-center ${disabled ? 'bg-gray-100' : 'bg-white'
          } ${required && errorMessage ? 'border-red-500' : 'border-gray-400'}`}>
        <View
          className="flex-row justify-between items-center w-full"
          style={{ ...styles.InputValue }}>
          {showLabel && labelInside && (
            <Text
              className="text-sm text-gray-600"
              style={{
                fontSize: 11,
                fontFamily: Fonts.PoppinsMedium,
                color: Colors.color_gray,
              }}>
              {label} {required && <Text className="text-red-500">*</Text>}
            </Text>
          )}
          <View className="flex-row justify-between items-center">
            <Text
              style={{ ...styles.selectedTextStyle }}
              className={`${internalDate ? 'text-gray-900' : 'text-gray-400'
                } text-base`}>
              {formattedDate}
            </Text>
            <View
              style={{
                width: 30,
                minHeight: '100%',
                display: 'flex',
                alignItems: 'center',
                flexDirection: 'column',
                justifyContent: 'center',
                paddingHorizontal: 0,
                borderLeftWidth: 1,
                borderTopRightRadius: 5,
                borderBottomRightRadius: 5,
                borderLeftColor: Colors.color_gray,
              }}>
              <Ionicons
                name="calendar-outline"
                size={16}
                color={Colors.color_dark_gray}
              />
            </View>
          </View>
        </View>
      </Pressable>

      {required && errorMessage && (
        <Text style={styles.errorMsgStyle}>{errorMessage}</Text>
      )}

      <CustomBottomSheet
        isVisible={isVisible}
        onClose={handleClose}
        sheetTitle={label || 'Select Date'}
        hideCloseButton={false}>
        <View style={styles.sheetContent}>
          <DateTimePicker
            mode="single"
            date={internalDate || new Date()}
            minDate={
              minDate ? moment(minDate, 'YYYY-MM-DD').toDate() : undefined
            }
            maxDate={
              maxDate ? moment(maxDate, 'YYYY-MM-DD').toDate() : undefined
            }
            onChange={handleDateChange}
            styles={{
              ...defaultStyles,
              day: {
                backgroundColor: Colors.full_white,
                color: Colors.color_black,
                flex: 1,
              },
              today: {
                borderColor: Colors.primary_shades_bg_5,
                borderWidth: 1,
                borderRadius: 4,
                backgroundColor: Colors.full_white,
                color: Colors.color_black,
                flex: 1,
              },
              selected: {
                backgroundColor: Colors.primary_shades_bg_5,
                borderRadius: 4,
                flex: 1,
              },
              selected_label: {
                color: Colors.full_white,
                fontSize: 14,
                fontFamily: Fonts.RobotoMedium,
              },
              year: {
                backgroundColor: Colors.full_white,
                color: Colors.color_black,
                fontSize: 16,
                fontFamily: Fonts.RobotoMedium,
              },
              month: {
                backgroundColor: Colors.full_white,
                color: Colors.color_black,
                fontSize: 16,
                fontFamily: Fonts.RobotoMedium,
              },
              selected_year: {
                backgroundColor: Colors.primary_shades_bg_5,
                color: Colors.full_white,
              },
              selected_month: {
                backgroundColor: Colors.primary_shades_bg_5,
                color: Colors.full_white,
              },
              disabled: {
                opacity: 0.5,
              },
              disabled_label: {
                color: Colors.color_gray,
              },
            }}
          />
        </View>
      </CustomBottomSheet>
    </View>
  );
};

export default CustomDatePicker;

const styles = StyleSheet.create({
  InputValue: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    flex: 2,
    position: 'relative',
    height: 40,
    paddingLeft: 10,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerButtonStyle: {
    backgroundColor: Colors.primary_shades_bg,
    shadowColor: Colors.color_dark_gray,
    elevation: 8,
    borderRadius: 8,
    marginRight: 11,
    marginLeft: 10,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  headerTextStyle: {
    color: Colors.primary_shades_bg,
    fontSize: 18,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  selectedTextStyle: {
    fontFamily: Fonts.RobotoMedium,
    color: Colors.color_black,
    fontSize: 12,
    lineHeight: 15,
    paddingRight: 8,
  },
  calendarTextStyle: {
    fontFamily: Fonts.PoppinsSemiBold,
  },
  todayContainerStyle: {
    // borderRadius: 100,
    // width: 40,
    // marginLeft: 5
  },
  fixedButton: {
    backgroundColor: Colors.full_white,
    padding: 5,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'space-between',
  },

  errorMsgStyle: {
    fontSize: 9,
    color: Colors.color_red,
    fontFamily: Fonts.PoppinsMedium,
    marginTop: 3,
    marginLeft: 5,
  },
  sheetContent: {
    padding: 8,
    position: 'relative',
    zIndex: 1,
  },
});

{
  /* <CustomDatePicker
  label="DOB"
  required
  // maxDate={moment().format('YYYY-MM-DD')}
  // minDate={moment().subtract(100, 'years').format('YYYY-MM-DD')}
  selectedDate={moment().format('YYYY-MM-DD')}
  onSelectDate={date => console.log('date==>', date)}
  isVisible={isVisible}
  setIsVisible={setIsVisible}
  paddingHorizontal={1}
  paddingBottom={8}
  paddingTop={1}
  showLabel={true}
  /> */
}
