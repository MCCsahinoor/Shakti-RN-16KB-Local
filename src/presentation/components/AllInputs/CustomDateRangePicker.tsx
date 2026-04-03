import React, {useState, useEffect, useRef, memo} from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import moment from 'moment';
import {Colors, Fonts} from '../../theme/theme';
import CustomButton from './CustomButtons';
import DateTimePicker, {
  DateType,
  useDefaultStyles,
} from 'react-native-ui-datepicker';
import {
  useAnimatedStyle,
  withSpring,
  withTiming,
  useSharedValue,
} from 'react-native-reanimated';
import CustomBottomSheet from '../CustomBottomSheet';
import {SafeAreaView} from 'react-native-safe-area-context';

interface CustomDateRangePickerProps {
  label?: string;
  required?: boolean;
  maxDate?: string;
  minDate?: string;
  selectedFromDate?: string;
  selectedToDate?: string;
  onSelectDateRange: (fromDate: string, toDate: string) => void;
  isVisible: boolean;
  setIsVisible: (visible: boolean) => void;
  defaultDateGap?: number;
  paddingHorizontal?: number;
  paddingBottom?: number;
  paddingTop?: number;
  showLabel?: boolean;
  labelInside?: boolean;
  disabled?: boolean;
  errorMessage?: string;
}

type Step = 'from' | 'to';

const CustomDateRangePicker: React.FC<CustomDateRangePickerProps> = ({
  label,
  required,
  maxDate,
  minDate,
  selectedFromDate,
  selectedToDate,
  onSelectDateRange,
  isVisible,
  setIsVisible,
  defaultDateGap = 7,
  paddingHorizontal = 8,
  paddingBottom = 4,
  paddingTop = 4,
  showLabel = true,
  labelInside = true,
  disabled = false,
  errorMessage = '',
}) => {
  const [fromDate, setFromDate] = useState(selectedFromDate || '');
  const [toDate, setToDate] = useState(selectedToDate || '');
  const [step, setStep] = useState<Step>('from');
  const [calendarDate, setCalendarDate] = useState<Date>(new Date());
  const defaultStyles = useDefaultStyles();
  const pendingField = useRef<Step>('from');
  const translateY = useSharedValue(1000);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (isVisible) {
      opacity.value = withTiming(1, {
        duration: 200,
      });
      translateY.value = withSpring(0, {
        damping: 15,
        stiffness: 100,
        mass: 0.8,
        overshootClamping: false,
        restDisplacementThreshold: 0.01,
        restSpeedThreshold: 0.01,
      });
    } else {
      opacity.value = withTiming(0, {
        duration: 200,
      });
      translateY.value = withTiming(1000, {
        duration: 250,
      });
    }
  }, [isVisible]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{translateY: translateY.value}],
      opacity: opacity.value,
    };
  });

  const overlayStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  // Reset state when component unmounts or when isVisible becomes false
  useEffect(() => {
    if (!isVisible) {
      setFromDate(selectedFromDate || '');
      setToDate(selectedToDate || '');
      setStep('from');
      setCalendarDate(new Date());
    }
  }, [isVisible, selectedFromDate, selectedToDate]);

  // On open: set both pendingField and step to 'from', set calendar to fromDate or today, set both dates from props
  useEffect(() => {
    if (isVisible) {
      pendingField.current = 'from';
      setStep('from');
      setFromDate(selectedFromDate || '');
      setToDate(selectedToDate || '');
      if (selectedFromDate) {
        const fromDateMoment = moment(selectedFromDate, 'DD-MM-YYYY', true);
        if (fromDateMoment.isValid()) {
          setCalendarDate(fromDateMoment.toDate());
        } else {
          setCalendarDate(new Date());
        }
      } else {
        setCalendarDate(new Date());
      }
    }
  }, [isVisible, selectedFromDate, selectedToDate]);

  const getValidDisplayDate = (dateStr: string, fallback: string) => {
    if (!dateStr) return fallback;
    let m = moment(dateStr, 'DD-MM-YYYY', true);
    let year = m.year();
    if (!m.isValid() || year < 1900 || year > 2100) {
      // Try fallback parsing
      m = moment(dateStr, 'DD-MM-YYYY');
      year = m.year();
      if (!m.isValid() || year < 1900 || year > 2100) {
        return fallback;
      }
    }
    return m.format('DD-MM-YYYY');
  };

  const formattedFromDate = React.useMemo(
    () => getValidDisplayDate(fromDate, 'From Date'),
    [fromDate],
  );
  const formattedToDate = React.useMemo(
    () => getValidDisplayDate(toDate, 'To Date'),
    [toDate],
  );

  const handleInputPress = React.useCallback(
    (field: Step) => {
      pendingField.current = field;
      setStep(field);
      if (field === 'from') {
        if (fromDate) {
          const fromDateMoment = moment(fromDate, 'DD-MM-YYYY', true);
          if (fromDateMoment.isValid()) {
            setCalendarDate(fromDateMoment.toDate());
          } else {
            setCalendarDate(new Date());
          }
        } else {
          setCalendarDate(new Date());
        }
      } else if (field === 'to') {
        if (toDate) {
          const toDateMoment = moment(toDate, 'DD-MM-YYYY', true);
          if (toDateMoment.isValid()) {
            setCalendarDate(toDateMoment.toDate());
          } else if (fromDate) {
            const fromDateMoment = moment(fromDate, 'DD-MM-YYYY', true);
            if (fromDateMoment.isValid()) {
              setCalendarDate(fromDateMoment.add(1, 'day').toDate());
            } else {
              setCalendarDate(new Date());
            }
          } else {
            setCalendarDate(new Date());
          }
        } else if (fromDate) {
          const fromDateMoment = moment(fromDate, 'DD-MM-YYYY', true);
          if (fromDateMoment.isValid()) {
            setCalendarDate(fromDateMoment.add(1, 'day').toDate());
          } else {
            setCalendarDate(new Date());
          }
        } else {
          setCalendarDate(new Date());
        }
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    },
    [fromDate, toDate],
  );

  const handleDateChange = React.useCallback(
    ({date}: {date: DateType}) => {
      if (!date) return;
      // Convert the date to a proper Date object first
      const dateObj = date instanceof Date ? date : new Date(date.toString());
      const picked = moment(dateObj).format('DD-MM-YYYY');
      setCalendarDate(moment(picked, 'DD-MM-YYYY').toDate());
      if (pendingField.current === 'from') {
        setFromDate(picked);
        setToDate(prevToDate => {
          if (
            !prevToDate ||
            moment(prevToDate, 'DD-MM-YYYY', true).isBefore(
              moment(picked, 'DD-MM-YYYY', true),
              'day',
            )
          ) {
            return moment(picked, 'DD-MM-YYYY', true)
              .add(defaultDateGap, 'days')
              .format('DD-MM-YYYY');
          }
          return prevToDate;
        });
      } else if (pendingField.current === 'to') {
        setToDate(picked);
      }
    },
    [defaultDateGap],
  );

  const handleApply = React.useCallback(() => {
    if (fromDate && toDate) {
      onSelectDateRange(fromDate, toDate);
      setIsVisible(false);
    }
  }, [fromDate, toDate, onSelectDateRange, setIsVisible]);

  const handleClose = React.useCallback(
    () => setIsVisible(false),
    [setIsVisible],
  );

  return (
    <>
      <Pressable
        onPress={() => !disabled && setIsVisible(true)}
        style={[
          styles.container,
          {
            borderColor: required && errorMessage ? 'red' : Colors.color_gray,
            backgroundColor: disabled ? '#E0E0E0' : Colors.full_white,
          },
        ]}>
        <View style={styles.inputContainer}>
          <View style={styles.singleLineContainer}>
            {showLabel && labelInside && (
              <Text
                className="text-sm text-gray-600"
                style={{
                  fontSize: 11,
                  fontFamily: Fonts.PoppinsMedium,
                  color: Colors.color_gray,
                }}>
                {label} {required && <Text style={styles.requiredStar}>*</Text>}
              </Text>
            )}
            <View style={styles.dateInputsContainer}>
              <View style={styles.dateInputText}>
                <Text
                  className="text-sm text-gray-600"
                  style={{
                    fontSize: 11,
                    fontFamily: Fonts.PoppinsMedium,
                    color: Colors.color_gray,
                  }}>
                  From:
                </Text>
                <Text
                  style={styles.inputValue}
                  className={'text-gray-900 text-base'}>
                  {formattedFromDate}
                </Text>
              </View>
              <Text style={styles.separator}>-</Text>
              <View style={styles.dateInputText}>
                <Text
                  className="text-sm text-gray-600"
                  style={{
                    fontSize: 11,
                    fontFamily: Fonts.PoppinsMedium,
                    color: Colors.color_gray,
                  }}>
                  To:
                </Text>
                <Text
                  style={styles.inputValue}
                  className={'text-gray-900 text-base'}>
                  {formattedToDate}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Pressable>
      <View style={{paddingHorizontal: 8, paddingBottom: 4, paddingTop: 4}}>
        {required && errorMessage && (
          <Text style={styles.errorText}>{errorMessage}</Text>
        )}
        <CustomBottomSheet
          isVisible={isVisible}
          onClose={handleClose}
          sheetTitle={label || 'Select Date Range'}
          hideCloseButton={true}>
          <View style={styles.sheetContent}>
            <View style={styles.dateInputsContainerSheet}>
              <Pressable
                style={[
                  styles.dateInputBox,
                  step === 'from' && styles.activeInputBox,
                ]}
                onPress={() => handleInputPress('from')}>
                <Text style={styles.inputLabel}>From</Text>
                <Text style={styles.inputValue}>{formattedFromDate}</Text>
              </Pressable>
              <Pressable
                style={[
                  styles.dateInputBox,
                  step === 'to' && styles.activeInputBox,
                ]}
                onPress={() => handleInputPress('to')}>
                <Text style={styles.inputLabel}>To</Text>
                <Text style={styles.inputValue}>{formattedToDate}</Text>
              </Pressable>
            </View>
            <DateTimePicker
              mode="single"
              date={calendarDate}
              minDate={
                step === 'to' && fromDate
                  ? moment(fromDate, 'DD-MM-YYYY').toDate()
                  : minDate
                  ? moment(minDate, 'DD-MM-YYYY').toDate()
                  : undefined
              }
              maxDate={
                maxDate ? moment(maxDate, 'DD-MM-YYYY').toDate() : undefined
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
            <View style={styles.buttonRow}>
              <View style={{flex: 1, marginRight: 6}}>
                <CustomButton
                  title="Cancel"
                  onPress={handleClose}
                  type="Stroked"
                  paddingVertical={14}
                  paddingHorizontal={24}
                  fontSize={16}
                  bgColor={Colors.primary_shades_bg_5}
                  fontFamily={Fonts.RobotoMedium}
                  radius={8}
                  isAPICall={false}
                  disabled={false}
                />
              </View>
              <View style={{flex: 1, marginLeft: 6}}>
                <CustomButton
                  title="Apply"
                  onPress={handleApply}
                  type="Flat"
                  paddingVertical={14}
                  paddingHorizontal={24}
                  fontSize={16}
                  bgColor={Colors.primary_shades_bg_5}
                  fontFamily={Fonts.RobotoMedium}
                  radius={8}
                  disabled={!fromDate || !toDate}
                  isAPICall={false}
                  useGradient={true}
                  gradientColors={[
                    Colors.primary_shades_bg_2,
                    Colors.primary_shades_bg_5,
                  ]}
                />
              </View>
            </View>
          </View>
        </CustomBottomSheet>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 5,
    shadowColor: 'rgba(0, 0, 0, 0.8)',
    elevation: 2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    height: 42,
    justifyContent: 'center',
    marginBottom: -8,
  },
  inputContainer: {
    padding: 4,
  },
  singleLineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 8,
  },
  label: {
    marginLeft: 5,
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_gray,
    minWidth: 80,
    lineHeight: 16,
  },
  requiredStar: {
    color: 'red',
  },
  dateInputsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  dateInputText: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  inputLabel: {
    fontSize: 13,
    color: Colors.color_gray,
    fontFamily: Fonts.RobotoMedium,
  },
  inputValue: {
    fontSize: 12,
    color: Colors.color_black,
    fontFamily: Fonts.RobotoMedium,
  },
  separator: {
    fontSize: 14,
    color: Colors.color_gray,
    fontFamily: Fonts.RobotoMedium,
    marginHorizontal: 4,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
  sheetContent: {
    padding: 8,
    position: 'relative',
    zIndex: 1,
  },
  dateInputsContainerSheet: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    gap: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 6,
  },
  dateInputBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.color_gray,
    borderRadius: 8,
    padding: 6,
    marginHorizontal: 2,
    alignItems: 'center',
    backgroundColor: Colors.full_white,
  },
  activeInputBox: {
    borderColor: Colors.primary_shades_bg_5,
    borderWidth: 2,
  },
});

export default memo(CustomDateRangePicker);
