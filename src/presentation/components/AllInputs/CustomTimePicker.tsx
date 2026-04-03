import React, { useState, useCallback, useRef, memo, useEffect } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment';
import { Colors, Fonts } from '../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomBottomSheet from '../CustomBottomSheet';
import CustomButton from './CustomButtons';

// Constants
const ITEM_HEIGHT = 40;
const VISIBLE_ITEMS = 5;

const amPmItems = [
    { value: 'AM', display: 'AM' },
    { value: 'PM', display: 'PM' },
];

const quickTimes = [
    { label: 'Now', hour: new Date().getHours(), minute: new Date().getMinutes() },
    { label: '9:00 AM', hour: 9, minute: 0 },
    { label: '12:00 PM', hour: 12, minute: 0 },
    { label: '3:00 PM', hour: 15, minute: 0 },
];

interface DateTimePickerProps {
    onConfirm: (date: string) => void;
    isSelectedTime: string;
    initialDate?: Date;
    minimumDate?: Date;
    is24Hour?: boolean;
    showSeconds?: boolean;
    heading?: string;
    subHeading?: string;
    label?: string;
    required?: boolean;
    maxDate?: string;
    minDate?: string;
    selectedTime?: string;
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

const DateTimePicker: React.FC<DateTimePickerProps> = ({
    onConfirm,
    isSelectedTime,
    initialDate = new Date(),
    minimumDate,
    is24Hour = false,
    label,
    required,
    maxDate,
    minDate,
    selectedTime,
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
    // State 
    const [selectedDate, setSelectedDate] = useState<Date>(initialDate);
    const [hours, setHours] = useState<number>(initialDate.getHours());
    const [minutes, setMinutes] = useState<number>(initialDate.getMinutes());
    const [amPm, setAmPm] = useState<'AM' | 'PM'>(initialDate.getHours() >= 12 ? 'PM' : 'AM');
    const [selectedQuickTime, setSelectedQuickTime] = useState<string>('Now');
    const hourItems = is24Hour ? Array.from({ length: 24 }, (_, i) => i) : Array.from({ length: 12 }, (_, i) => i + 1);
    const minuteItems = Array.from({ length: 60 }, (_, i) => i);
    // const minuteItems = Array.from({ length: 12 }, (_, i) => i * 5);



    const updateSelectedDateTime = useCallback(
        (
            newDate?: Date,
            newHours?: number,
            newMinutes?: number,
            newAmPm?: 'AM' | 'PM',
        ) => {
            const updatedDate = newDate || selectedDate;
            let updatedHours =
                newHours !== undefined
                    ? newHours
                    : is24Hour
                        ? hours
                        : hours % 12 === 0
                            ? 12
                            : hours % 12;
            const updatedMinutes = newMinutes !== undefined ? newMinutes : minutes;
            const updatedAmPm = newAmPm !== undefined ? newAmPm : amPm;

            if (!is24Hour) {
                if (updatedAmPm === 'PM') {
                    updatedHours = updatedHours === 12 ? 12 : updatedHours + 12;
                } else {
                    updatedHours = updatedHours === 12 ? 0 : updatedHours;
                }
            }

            const dateWithTime = moment(updatedDate)
                .hour(updatedHours)
                .minute(updatedMinutes)
                .toDate();

            setSelectedDate(dateWithTime);
        },
        [selectedDate, hours, minutes, amPm, is24Hour],
    );

    const handleHourScroll = useCallback(
        (event: any) => {
            const offsetY = event.nativeEvent.contentOffset.y;
            const index = Math.round(offsetY / ITEM_HEIGHT);
            if (index >= 0 && index < hourItems.length) {
                let newHour = hourItems[index];
                if (is24Hour) {
                    if (newHour !== hours) {
                        setHours(newHour);
                        setSelectedQuickTime(''); // Reset quick time selection
                        updateSelectedDateTime(undefined, newHour);
                    }
                } else {
                    if (newHour !== (hours % 12 === 0 ? 12 : hours % 12)) {
                        setHours(newHour);
                        setSelectedQuickTime(''); // Reset quick time selection
                        updateSelectedDateTime(undefined, newHour);
                    }
                }
            }
        },
        [hours, amPm, is24Hour, hourItems, updateSelectedDateTime],
    );

    const handleMinuteScroll = useCallback(
        (event: any) => {
            const offsetY = event.nativeEvent.contentOffset.y;
            const index = Math.round(offsetY / ITEM_HEIGHT);
            if (index >= 0 && index < minuteItems.length) {
                const newMinute = minuteItems[index];
                if (newMinute !== minutes) {
                    setMinutes(newMinute);
                    setSelectedQuickTime(''); // Reset quick time selection
                    updateSelectedDateTime(undefined, undefined, newMinute);
                }
            }
        },
        [minutes, minuteItems, updateSelectedDateTime],
    );

    const handleAmPmScroll = useCallback(
        (event: any) => {
            const offsetY = event.nativeEvent.contentOffset.y;
            const index = Math.round(offsetY / ITEM_HEIGHT);
            if (index >= 0 && index < amPmItems.length) {
                const newAmPm = amPmItems[index].value as 'AM' | 'PM';
                if (newAmPm !== amPm) {
                    setAmPm(newAmPm);
                    setSelectedQuickTime(''); // Reset quick time selection
                    updateSelectedDateTime(undefined, undefined, undefined, newAmPm);
                }
            }
        },
        [amPm, updateSelectedDateTime],
    );

    const handleConfirm = () => {
        let hour = hours;
        let minute = minutes;
        if (!is24Hour) {
            console.log(amPm, hour);
            if (amPm === 'AM' && hour === 12) hour = 0;
            else if (amPm === 'PM' && hour < 12) hour += 12;
        }
        const time = `${hour}:${minute}`;
        onConfirm(time.toString());
        onCancel();
    };


    const onCancel = () => {
        setIsVisible(false);
    };

    function to12Hour(time24h: any) {
        let [hours, minutes] = time24h.split(":");
        hours = parseInt(hours, 10);
        const modifier = hours >= 12 ? "PM" : "AM";
        hours = hours % 12 || 12;
        return `${hours.toString().padStart(2, "0")}:${minutes} ${modifier}`;
    }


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
                className={`border rounded-lg w-full flex-row justify-between items-center ${disabled ? 'bg-gray-100' : 'bg-white'} ${required && errorMessage ? 'border-red-500' : 'border-gray-400'}`}>
                <View className="flex-row justify-between items-center w-full" style={{ ...styles.InputValue }}>
                    {showLabel && labelInside && (
                        <Text className="text-sm text-gray-600"
                            style={{
                                fontSize: 11,
                                fontFamily: Fonts.PoppinsMedium,
                                color: Colors.color_gray,
                            }}>
                            {label} {required && <Text className="text-red-500">*</Text>}
                        </Text>
                    )}
                    <View className="flex-row justify-between items-center">
                        {isSelectedTime && <Text style={{ ...styles.selectedTextStyle }} >{to12Hour(isSelectedTime)}</Text>}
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
                            <Ionicons name="time-outline" size={16} color={Colors.color_dark_gray} />
                        </View>
                    </View>
                </View>
            </Pressable>

            {required && errorMessage && (
                <Text style={styles.errorMsgStyle}>{errorMessage}</Text>
            )}

            <CustomBottomSheet
                isVisible={isVisible}
                onClose={onCancel}
                sheetTitle={label || 'Select Date'}
                hideCloseButton={true}>
                <>
                    <View style={{ flex: 1 }}>
                        <View>
                            <View className="mb-2">
                                <Text className="mb-1" style={{ fontFamily: Fonts.PoppinsMedium, fontSize: 12, color: Colors.color_black, lineHeight: 15 }}> Quick Time Selection </Text>
                                <View className="flex-row flex-wrap">
                                    {quickTimes.map((item, index) => {
                                        const isSelected = selectedQuickTime === item.label;

                                        return (
                                            <Pressable
                                                key={index}
                                                className={`mr-2 mb-2 px-3 py-2 rounded-xl border ${isSelected
                                                    ? 'bg-indigo-600 border-indigo-600'
                                                    : 'bg-gray-100 border-gray-200'
                                                    }`}
                                                onPress={() => {
                                                    setSelectedQuickTime(item.label);

                                                    // For "Now" option, use current time
                                                    const hour = item.label === 'Now' ? new Date().getHours() : item.hour;
                                                    const minute = item.label === 'Now' ? new Date().getMinutes() : item.minute;

                                                    const newDateTime = moment(selectedDate).hour(hour).minute(minute).toDate();
                                                    setSelectedDate(newDateTime);
                                                    setHours(hour);
                                                    setMinutes(minute);
                                                    setAmPm(hour >= 12 ? 'PM' : 'AM');
                                                }}>
                                                <Text className={`${isSelected ? 'text-white' : 'text-gray-700'
                                                    } font-DMSansRegular`}>
                                                    {item.label}
                                                </Text>
                                            </Pressable>
                                        );
                                    })}
                                </View>
                            </View>
                            <View className="mb-3">
                                <Text className="mb-1" style={{ fontFamily: Fonts.PoppinsMedium, fontSize: 12, color: Colors.color_black, lineHeight: 15 }}> Or Select Custom Time </Text>

                                <View
                                    style={{
                                        borderWidth: 1,
                                        borderColor: '#e5e7eb',
                                        borderRadius: 16,
                                        paddingHorizontal: 8,
                                        paddingVertical: 12,
                                        backgroundColor: 'white',
                                    }}>
                                    <View className="flex-row justify-between overflow-hidden relative">
                                        {/* Center indicator */}
                                        <View
                                            className="absolute left-0 right-0"
                                            style={{
                                                height: ITEM_HEIGHT,
                                                marginTop: (ITEM_HEIGHT * VISIBLE_ITEMS) / 2,
                                                backgroundColor: 'rgba(115, 115, 115, 0.02)',
                                                borderRadius: 2,
                                                borderTopWidth: 1,
                                                borderBottomWidth: 1,
                                                borderLeftWidth: 0,
                                                borderRightWidth: 0,
                                                borderColor: 'rgba(115, 115, 115, 0.2)',
                                                zIndex: 2,
                                            }}
                                        />
                                        <LinearGradient
                                            colors={['#ffffff', 'transparent']}
                                            style={{
                                                position: 'absolute',
                                                height: 120,
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                zIndex: 1,
                                            }}
                                            pointerEvents="none"
                                        />
                                        <LinearGradient
                                            colors={['transparent', '#ffffff']}
                                            style={{
                                                position: 'absolute',
                                                height: 120,
                                                bottom: 0,
                                                left: 0,
                                                right: 0,
                                                zIndex: 1,
                                            }}
                                            pointerEvents="none"
                                        />

                                        {/* Hours */}
                                        <PickerColumn
                                            label="Hour"
                                            items={hourItems}
                                            selectedValue={is24Hour ? hours : hours % 12 === 0 ? 12 : hours % 12}
                                            onScroll={handleHourScroll}
                                            formatValue={value => value.toString().padStart(2, '0')}
                                        />

                                        {/* Separator */}
                                        <View className="items-center justify-center px-2"
                                            style={{
                                                height: ITEM_HEIGHT,
                                                marginTop: (ITEM_HEIGHT * VISIBLE_ITEMS) / 2,
                                            }}>
                                            <Text className="text-gray-800 text-xl font-medium"> : </Text>
                                        </View>

                                        {/* Minutes */}
                                        <PickerColumn
                                            label="Minute"
                                            items={minuteItems}
                                            selectedValue={minutes}
                                            onScroll={handleMinuteScroll}
                                            formatValue={value => value.toString().padStart(2, '0')}
                                        />

                                        {/* AM/PM */}
                                        {!is24Hour && (
                                            <PickerColumn
                                                label="AM/PM"
                                                items={[0, 1]}
                                                selectedValue={amPm === 'AM' ? 0 : 1}
                                                onScroll={handleAmPmScroll}
                                                formatValue={value => (value === 0 ? 'AM' : 'PM')}
                                            />
                                        )}
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>
                    <View style={styles.buttonRow}>
                        <View style={{ flex: 1, marginRight: 6 }}>
                            <CustomButton
                                title="Cancel"
                                onPress={() => setIsVisible(false)}
                                type="Stroked"
                                paddingVertical={10}
                                paddingHorizontal={24}
                                fontSize={14}
                                bgColor={Colors.primary_shades_bg_5}
                                fontFamily={Fonts.RobotoMedium}
                                radius={8}
                                isAPICall={false}
                                disabled={false}
                            />
                        </View>
                        <View style={{ flex: 1, marginLeft: 6 }}>
                            <CustomButton
                                title="Apply"
                                onPress={handleConfirm}
                                type="Flat"
                                paddingVertical={10}
                                paddingHorizontal={24}
                                fontSize={14}
                                bgColor={Colors.primary_shades_bg_5}
                                fontFamily={Fonts.RobotoMedium}
                                radius={8}
                                disabled={false}
                                isAPICall={false}
                                useGradient={true}
                                gradientColors={[
                                    Colors.primary_shades_bg_2,
                                    Colors.primary_shades_bg_5,
                                ]}
                            />
                        </View>
                    </View>
                </>
            </CustomBottomSheet>
        </View>

    );
};

interface PickerColumnProps {
    label: string;
    items: number[];
    selectedValue: number;
    onScroll: (event: any) => void;
    formatValue?: (value: number) => string;
}

const PickerColumn: React.FC<PickerColumnProps> = ({
    label,
    items,
    selectedValue,
    onScroll,
    formatValue = value => value.toString().padStart(2, '0'),
}) => {
    const scrollViewRef = useRef<ScrollView>(null);
    const [isUserScrolling, setIsUserScrolling] = useState(false);

    useEffect(() => {
        if (!isUserScrolling) {
            const selectedIndex = items.findIndex(item => item === selectedValue);
            if (selectedIndex !== -1 && scrollViewRef.current) {
                requestAnimationFrame(() => {
                    scrollViewRef.current?.scrollTo({
                        y: selectedIndex * ITEM_HEIGHT,
                        animated: true,
                    });
                });
            }
        }
    }, [selectedValue, items, isUserScrolling]);

    return (
        <View className="flex-1">
            <View
                style={{
                    backgroundColor: '#e4e4e780',
                    paddingHorizontal: 8,
                    borderRadius: 4,
                    zIndex: 1,
                    alignSelf: 'center',
                    paddingTop: 2
                }}>
                <Text
                    className="mb-1 text-center"
                    style={{ zIndex: 1, fontFamily: Fonts.PoppinsMedium, color: Colors.color_black, lineHeight: 15 }}>
                    {label}
                </Text>
            </View>

            <View
                className="rounded-xl overflow-hidden"
                style={{ height: ITEM_HEIGHT * VISIBLE_ITEMS, overflow: 'hidden' }}>
                <ScrollView
                    ref={scrollViewRef}
                    showsVerticalScrollIndicator={false}
                    snapToInterval={ITEM_HEIGHT}
                    decelerationRate="fast"
                    contentContainerStyle={{ paddingVertical: (ITEM_HEIGHT * (VISIBLE_ITEMS - 1)) / 2 }}
                    nestedScrollEnabled={true}
                    directionalLockEnabled={true}
                    bounces={false}
                    scrollEventThrottle={16}
                    onMomentumScrollEnd={onScroll}>
                    {items.map((item, index) => {
                        const isSelected = selectedValue === item;

                        return (
                            <View key={`${label}-${item}`} className="justify-center items-center" style={{ height: ITEM_HEIGHT }}>
                                <Text className={`text-lg font-DMSansMedium ${isSelected ? 'text-gray-800' : 'text-gray-400'}`} style={{ transform: [{ scale: isSelected ? 1.3 : 1 }] }}>
                                    {formatValue(item)}
                                </Text>
                            </View>
                        );
                    })}
                </ScrollView>
            </View>
        </View>
    );
};

export default DateTimePicker;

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
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 6,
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
    },
});
