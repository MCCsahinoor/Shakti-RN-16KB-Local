import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  ScrollView,
} from 'react-native';
import moment from 'moment';
import {Colors, Fonts} from '../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomBottomSheet from '../CustomBottomSheet';
import CustomButton from './CustomButtons';

interface CustomMonthYearPickerProps {
  value: Date | null;
  onChange: (date: Date) => void;
  placeholder?: string;
  disabled?: boolean;
  requiredStar?: boolean;
  requiredDoubleStar?: boolean;
  label?: string;
  error?: string;
  minimumDate?: Date;
  maximumDate?: Date;
}

const CustomMonthYearPicker: React.FC<CustomMonthYearPickerProps> = ({
  value,
  onChange,
  placeholder = 'Select Month & Year',
  disabled = false,
  requiredStar = false,
  requiredDoubleStar = false,
  label = 'Month & Year',
  error,
  minimumDate = new Date(2000, 0),
  maximumDate = new Date(2030, 11),
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showYearPicker, setShowYearPicker] = useState(false);
  const currentDate = moment();
  const [tempYear, setTempYear] = useState(
    value ? moment(value).year() : currentDate.year(),
  );
  const [tempMonth, setTempMonth] = useState(
    value ? moment(value).month() : currentDate.month(),
  );

  // Set default value if none provided
  React.useEffect(() => {
    if (!value) {
      const newDate = moment().startOf('month');
      onChange(newDate.toDate());
    }
  }, []);

  const handleOpen = () => {
    if (!disabled) {
      setTempYear(value ? moment(value).year() : currentDate.year());
      setTempMonth(value ? moment(value).month() : currentDate.month());
      setShowYearPicker(false);
      setIsVisible(true);
    }
  };

  const handleClose = () => {
    setIsVisible(false);
    setShowYearPicker(false);
  };

  const handleCancel = () => {
    setIsVisible(false);
    setShowYearPicker(false);
  };

  const handleOk = () => {
    const newDate = moment().year(tempYear).month(tempMonth).startOf('month');
    onChange(newDate.toDate());
    setIsVisible(false);
    setShowYearPicker(false);
  };

  const handlePrevYear = () => {
    if (tempYear > moment(minimumDate).year()) {
      setTempYear(tempYear - 1);
    }
  };

  const handleNextYear = () => {
    if (tempYear < moment(maximumDate).year()) {
      setTempYear(tempYear + 1);
    }
  };

  const handlePrevMonth = () => {
    const newMonth = tempMonth - 1;
    if (newMonth < 0) {
      if (tempYear > moment(minimumDate).year()) {
        setTempYear(tempYear - 1);
        setTempMonth(11);
      }
    } else {
      setTempMonth(newMonth);
    }
  };

  const handleNextMonth = () => {
    const newMonth = tempMonth + 1;
    if (newMonth > 11) {
      if (tempYear < moment(maximumDate).year()) {
        setTempYear(tempYear + 1);
        setTempMonth(0);
      }
    } else {
      setTempMonth(newMonth);
    }
  };

  const months = moment.monthsShort(); // ['Jan', 'Feb', ...]

  // Generate years array
  const years = [];
  const startYear = moment(minimumDate).year();
  const endYear = moment(maximumDate).year();
  for (let year = startYear; year <= endYear; year++) {
    years.push(year);
  }

  // 3x4 grid for months
  const monthRows = [];
  for (let i = 0; i < 12; i += 3) {
    monthRows.push(months.slice(i, i + 3));
  }

  // 3x4 grid for years
  const yearRows = [];
  for (let i = 0; i < years.length; i += 3) {
    yearRows.push(years.slice(i, i + 3));
  }

  return (
    <View style={styles.formGroup}>
      <View
        style={[
          styles.formInput,
          disabled && styles.readOnlyInput,
          error && styles.errorInput,
        ]}
        pointerEvents={disabled ? 'none' : 'auto'}>
        <Text
          style={[styles.formLabel, disabled && styles.readOnlyLabel]}
          numberOfLines={1}>
          {label}:{requiredStar && <Text style={styles.requiredStar}>*</Text>}
          {requiredDoubleStar && <Text style={styles.requiredStar}>*</Text>}
        </Text>
        <Pressable style={styles.inputValue} onPress={handleOpen}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[
              value ? styles.selectedTextStyle : styles.placeholderStyle,
              styles.inputText,
              disabled && styles.readOnlyText,
            ]}>
            {value ? moment(value).format('MMM , YYYY') : placeholder}
          </Text>
          <View
            style={[
              styles.iconContainer,
              disabled && styles.readOnlyIconContainer,
            ]}>
            <View style={styles.iconWrapper}>
              <Ionicons
                name={isVisible ? 'chevron-up' : 'chevron-down'}
                size={14}
                color={Colors.color_gray}
              />
            </View>
          </View>
        </Pressable>
      </View>
      {error && <Text style={styles.errorMsgStyle}>{error}</Text>}

      <CustomBottomSheet
        isVisible={isVisible}
        onClose={handleClose}
        sheetTitle={''}
        hideCloseButton={true}>
        {/* Header with navigation */}
        <View style={styles.yearNavRow}>
          <TouchableOpacity
            onPress={showYearPicker ? handlePrevMonth : handlePrevYear}
            disabled={
              showYearPicker
                ? tempMonth === 0 && tempYear <= moment(minimumDate).year()
                : tempYear <= moment(minimumDate).year()
            }
            style={[
              styles.arrowCircle,
              ((showYearPicker &&
                tempMonth === 0 &&
                tempYear <= moment(minimumDate).year()) ||
                (!showYearPicker && tempYear <= moment(minimumDate).year())) &&
                styles.arrowCircleDisabled,
            ]}
            activeOpacity={0.7}>
            <Ionicons
              name="chevron-back"
              size={18}
              color={
                (showYearPicker &&
                  tempMonth === 0 &&
                  tempYear <= moment(minimumDate).year()) ||
                (!showYearPicker && tempYear <= moment(minimumDate).year())
                  ? Colors.primary_shades_bg_5 + '40'
                  : Colors.primary_shades_bg_5
              }
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setShowYearPicker(!showYearPicker)}
            style={styles.yearTextContainer}
            activeOpacity={0.7}>
            <Text style={styles.yearText}>
              {showYearPicker ? months[tempMonth] : tempYear}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={showYearPicker ? handleNextMonth : handleNextYear}
            disabled={
              showYearPicker
                ? tempMonth === 11 && tempYear >= moment(maximumDate).year()
                : tempYear >= moment(maximumDate).year()
            }
            style={[
              styles.arrowCircle,
              ((showYearPicker &&
                tempMonth === 11 &&
                tempYear >= moment(maximumDate).year()) ||
                (!showYearPicker && tempYear >= moment(maximumDate).year())) &&
                styles.arrowCircleDisabled,
            ]}
            activeOpacity={0.7}>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={
                (showYearPicker &&
                  tempMonth === 11 &&
                  tempYear >= moment(maximumDate).year()) ||
                (!showYearPicker && tempYear >= moment(maximumDate).year())
                  ? Colors.primary_shades_bg_5 + '40'
                  : Colors.primary_shades_bg_5
              }
            />
          </TouchableOpacity>
        </View>

        {/* Content grid */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}>
          {!showYearPicker ? (
            <View style={styles.monthGrid}>
              {monthRows.map((row, rowIdx) => (
                <View key={rowIdx} style={styles.monthRow}>
                  {row.map((month, idx) => {
                    const monthIndex = rowIdx * 3 + idx;
                    const isSelected = tempMonth === monthIndex;
                    let isDisabled = false;
                    if (
                      (tempYear === moment(minimumDate).year() &&
                        monthIndex < moment(minimumDate).month()) ||
                      (tempYear === moment(maximumDate).year() &&
                        monthIndex > moment(maximumDate).month())
                    ) {
                      isDisabled = true;
                    }
                    return (
                      <TouchableOpacity
                        key={month}
                        style={[
                          styles.monthBtn,
                          isSelected && styles.selectedMonthBtn,
                          isDisabled && styles.disabledMonthBtn,
                        ]}
                        onPress={() => !isDisabled && setTempMonth(monthIndex)}
                        disabled={isDisabled}>
                        <Text
                          style={[
                            styles.monthLabel,
                            isSelected && styles.selectedMonthLabel,
                            isDisabled && styles.disabledMonthLabel,
                          ]}>
                          {month.toUpperCase()}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.monthGrid}>
              {yearRows.map((row, rowIdx) => (
                <View key={rowIdx} style={styles.monthRow}>
                  {row.map(year => {
                    const isSelected = tempYear === year;
                    let isDisabled = false;
                    if (
                      (year === moment(minimumDate).year() &&
                        tempMonth < moment(minimumDate).month()) ||
                      (year === moment(maximumDate).year() &&
                        tempMonth > moment(maximumDate).month())
                    ) {
                      isDisabled = true;
                    }
                    return (
                      <TouchableOpacity
                        key={year}
                        style={[
                          styles.monthBtn,
                          isSelected && styles.selectedMonthBtn,
                          isDisabled && styles.disabledMonthBtn,
                        ]}
                        onPress={() => !isDisabled && setTempYear(year)}
                        disabled={isDisabled}>
                        <Text
                          style={[
                            styles.monthLabel,
                            isSelected && styles.selectedMonthLabel,
                            isDisabled && styles.disabledMonthLabel,
                          ]}>
                          {year}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              ))}
            </View>
          )}
        </ScrollView>

        {/* Action buttons */}
        <View style={styles.actionRow}>
          <View style={styles.buttonWrapperLeft}>
            <CustomButton
              title="Cancel"
              onPress={handleCancel}
              fontSize={14}
              isAPICall={false}
              radius={10}
              type="Stroked"
              bgColor={Colors.primary_shades_bg_5}
              disabled={false}
              paddingVertical={12}
              paddingHorizontal={0}
            />
          </View>
          <View style={styles.buttonWrapperRight}>
            <CustomButton
              title="OK"
              onPress={handleOk}
              fontSize={14}
              isAPICall={false}
              radius={10}
              type="Flat"
              bgColor={Colors.primary_shades_bg_5}
              disabled={false}
              paddingVertical={12}
              paddingHorizontal={0}
              useGradient={true}
              gradientColors={[
                Colors.primary_shades_bg_2,
                Colors.primary_shades_bg_5,
              ]}
            />
          </View>
        </View>
      </CustomBottomSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  formGroup: {
    marginBottom: 8,
  },
  formInput: {
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 6,
    height: 43,
    shadowColor: 'rgba(0, 0, 0, 0.8)',
    elevation: 2,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    borderWidth: 1,
    borderColor: Colors.color_gray,
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: Colors.full_white,
  },
  formLabel: {
    flex: 0.4,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_gray,
    fontSize: 11,
    paddingHorizontal: 6,
    paddingVertical: 3,
    margin: 0,
    padding: 0,
    maxWidth: '35%',
    textAlign: 'left',
    marginTop: 5,
    flexShrink: 1,
  },
  inputValue: {
    flex: 0.6,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    flexShrink: 1,
  },
  inputText: {
    textAlign: 'right',
    flex: 1,
    marginRight: 5,
    maxWidth: '85%',
  },
  selectedTextStyle: {
    margin: 0,
    padding: 0,
    fontFamily: Fonts.RobotoMedium,
    color: Colors.color_black,
    fontSize: 12,
    lineHeight: 15,
    paddingVertical: 3,
  },
  placeholderStyle: {
    margin: 0,
    padding: 0,
    fontFamily: Fonts.RobotoMedium,
    color: Colors.color_gray,
    fontSize: 12,
    lineHeight: 15,
    paddingVertical: 3,
  },
  iconContainer: {
    position: 'relative',
    right: 0,
    width: 32,
    minHeight: '100%',
    backgroundColor: Colors.full_white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    borderLeftWidth: 1,
    borderLeftColor: Colors.color_light_gray,
  },
  iconWrapper: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    backgroundColor: Colors.color_light_gray + '20',
  },
  requiredStar: {
    color: Colors.color_red,
  },
  readOnlyInput: {
    backgroundColor: Colors.full_white,
    borderColor: Colors.color_light_gray + '80',
    opacity: 1,
    shadowOpacity: 0.1,
    elevation: 1,
  },
  readOnlyLabel: {
    color: Colors.color_gray + '99',
    fontFamily: Fonts.PoppinsRegular,
  },
  readOnlyText: {
    color: Colors.color_gray + '99',
    fontFamily: Fonts.RobotoRegular,
  },
  readOnlyIconContainer: {
    backgroundColor: Colors.full_white,
    borderLeftColor: Colors.color_light_gray + '80',
    opacity: 0.7,
  },
  errorInput: {
    borderColor: Colors.color_red,
  },
  errorMsgStyle: {
    fontSize: 9,
    color: Colors.color_red,
    fontFamily: Fonts.PoppinsMedium,
    marginTop: 3,
    marginLeft: 5,
  },
  yearNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'center',
    marginBottom: 18,
  },
  arrowCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#F5F6FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 1,
  },
  yearText: {
    fontSize: 18,
    fontWeight: '600',
    marginHorizontal: 12,
    marginTop: 4,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
  },
  scrollView: {
    maxHeight: 300, // Fixed height for the scrollable area
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  monthGrid: {
    width: '100%',
    marginBottom: 12,
  },
  monthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  monthBtn: {
    flex: 1,
    marginHorizontal: 2,
    paddingVertical: 8,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: '#F5F6FA',
  },
  selectedMonthBtn: {
    backgroundColor: Colors.primary_shades_bg_5,
  },
  disabledMonthBtn: {
    backgroundColor: Colors.primary_shades_bg_5 + '10',
  },
  monthLabel: {
    fontSize: 15,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
  },
  selectedMonthLabel: {
    color: '#fff',
    fontWeight: 'bold',
  },
  disabledMonthLabel: {
    color: Colors.primary_shades_bg_5 + '40',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: 4,
  },
  buttonWrapperLeft: {
    flex: 1,
    marginRight: 8,
  },
  buttonWrapperRight: {
    flex: 1,
  },
  yearTextContainer: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: Colors.primary_shades_bg_5 + '10',
  },
  arrowCircleDisabled: {
    backgroundColor: Colors.primary_shades_bg_5 + '10',
  },
});

export default CustomMonthYearPicker;
