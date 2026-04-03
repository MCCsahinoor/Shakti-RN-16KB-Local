import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ViewStyle,
    TextStyle,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors, Fonts } from '../theme/theme';

export interface CustomNumberStepperProps {
    value: number;
    onValueChange: (value: number) => void;
    minValue?: number;
    maxValue?: number;
    step?: number;
    formatValue?: (value: number) => string;
    containerStyle?: ViewStyle;
    buttonStyle?: ViewStyle;
    valueStyle?: TextStyle;
    disabled?: boolean;
    showCurrency?: boolean;
    currencySymbol?: string;
}

const CustomNumberStepper: React.FC<CustomNumberStepperProps> = ({
    value,
    onValueChange,
    minValue = 0,
    maxValue = 999999,
    step = 1,
    formatValue,
    containerStyle,
    buttonStyle,
    valueStyle,
    disabled = false,
    showCurrency = false,
    currencySymbol = '$',
}) => {
    const [isDecrementPressed, setIsDecrementPressed] = useState(false);
    const [isIncrementPressed, setIsIncrementPressed] = useState(false);

    const handleDecrement = useCallback(() => {
        if (disabled) return;
        const newValue = Math.max(minValue, value - step);
        if (newValue !== value) {
            onValueChange(newValue);
        }
    }, [value, step, minValue, onValueChange, disabled]);

    const handleIncrement = useCallback(() => {
        if (disabled) return;
        const newValue = Math.min(maxValue, value + step);
        if (newValue !== value) {
            onValueChange(newValue);
        }
    }, [value, step, maxValue, onValueChange, disabled]);

    const formatDisplayValue = (val: number): string => {
        if (formatValue) {
            return formatValue(val);
        }

        if (showCurrency) {
            return `${currencySymbol} ${val.toFixed(2)}`;
        }

        return val.toString();
    };

    const isDecrementDisabled = disabled || value <= minValue;
    const isIncrementDisabled = disabled || value >= maxValue;

    return (
        <View style={[styles.container, containerStyle]}>
            {/* Decrement Button */}
            <TouchableOpacity
                style={[
                    styles.button,
                    styles.decrementButton,
                    isDecrementPressed && styles.buttonPressed,
                    isDecrementDisabled && styles.buttonDisabled,
                    buttonStyle,
                ]}
                onPress={handleDecrement}
                onPressIn={() => setIsDecrementPressed(true)}
                onPressOut={() => setIsDecrementPressed(false)}
                disabled={isDecrementDisabled}
                activeOpacity={0.7}>
                <Ionicons
                    name="remove"
                    size={20}
                    color={isDecrementDisabled ? Colors.color_gray : Colors.dark_black}
                />
            </TouchableOpacity>

            {/* Value Display */}
            <View style={[styles.valueContainer, valueStyle]}>
                <Text style={[styles.valueText, valueStyle]}>
                    {formatDisplayValue(value)}
                </Text>
            </View>

            {/* Increment Button */}
            <TouchableOpacity
                style={[
                    styles.button,
                    styles.incrementButton,
                    isIncrementPressed && styles.buttonPressed,
                    isIncrementDisabled && styles.buttonDisabled,
                    buttonStyle,
                ]}
                onPress={handleIncrement}
                onPressIn={() => setIsIncrementPressed(true)}
                onPressOut={() => setIsIncrementPressed(false)}
                disabled={isIncrementDisabled}
                activeOpacity={0.7}>
                <Ionicons
                    name="add"
                    size={20}
                    color={isIncrementDisabled ? Colors.color_gray : Colors.dark_black}
                />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.full_white,
        borderRadius: 8,
        shadowColor: Colors.dark_black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        overflow: 'hidden',
        minHeight: 48,
    } as ViewStyle,
    button: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 48,
        backgroundColor: Colors.full_whiteLTwo,
        borderWidth: 1,
        borderColor: Colors.color_light_gray,
    } as ViewStyle,
    decrementButton: {
        borderTopLeftRadius: 8,
        borderBottomLeftRadius: 8,
        borderRightWidth: 0,
    } as ViewStyle,
    incrementButton: {
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
        borderLeftWidth: 0,
    } as ViewStyle,
    buttonPressed: {
        backgroundColor: Colors.color_light_gray,
    } as ViewStyle,
    buttonDisabled: {
        backgroundColor: Colors.full_whiteLThree,
        opacity: 0.6,
    } as ViewStyle,
    valueContainer: {
        flex: 2,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.full_white,
        minHeight: 48,
        paddingHorizontal: 16,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: Colors.color_light_gray,
    } as ViewStyle,
    valueText: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.dark_black,
        textAlign: 'center',
    } as TextStyle,
});

export default CustomNumberStepper; 