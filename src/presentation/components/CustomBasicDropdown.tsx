import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    StyleSheet,
    FlatList,
} from 'react-native';
import { Colors, Fonts } from '../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface DropdownOption {
    value: string;
    label: string;
}

interface CustomBasicDropdownProps {
    options: DropdownOption[];
    defaultValue?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    containerStyle?: object;
}

const CustomBasicDropdown: React.FC<CustomBasicDropdownProps> = ({
    options,
    defaultValue,
    onChange,
    placeholder = 'Select an option',
    containerStyle,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState(defaultValue || '');

    const handleSelect = (value: string) => {
        setSelectedValue(value);
        setIsOpen(false);
        onChange?.(value);
    };

    const selectedOption = options.find(opt => opt.value === selectedValue);

    return (
        <View style={[styles.container, containerStyle]}>
            <TouchableOpacity
                style={styles.dropdownButton}
                onPress={() => setIsOpen(true)}
            >
                <Text style={styles.buttonText}>
                    {selectedOption ? selectedOption.label : placeholder}
                </Text>
                <Text style={styles.arrow}>▼</Text>
            </TouchableOpacity>

            <Modal
                visible={isOpen}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setIsOpen(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setIsOpen(false)}
                >
                    <View style={styles.modalContent}>
                        <FlatList
                            data={options}
                            keyExtractor={(item) => item.value}
                            renderItem={({ item, index }) => (
                                <TouchableOpacity
                                    style={[
                                        styles.option,
                                        selectedValue === item.value && styles.selectedOption,
                                        index === options.length - 1 && { borderBottomWidth: 0 }
                                    ]}
                                    onPress={() => handleSelect(item.value)}
                                >
                                    <View style={styles.optionRow}>
                                        <Text
                                            style={[
                                                styles.optionText,
                                                selectedValue === item.value && styles.selectedOptionText,
                                            ]}
                                        >
                                            {item.label}
                                        </Text>
                                        <Ionicons
                                            name={selectedValue === item.value ? 'checkmark-done-circle-outline' : 'ellipse-outline'}
                                            size={20}
                                            color={selectedValue === item.value ? Colors.primary_tints_bg_2 : Colors.primary_tints_bg_8} />
                                    </View>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    dropdownButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 5,
        backgroundColor: 'white',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ccc',
    },
    buttonText: {
        fontSize: 13,
        color: '#333',
        fontFamily: Fonts.PoppinsMedium,
        lineHeight: 18,
    },
    arrow: {
        fontSize: 12,
        color: '#666',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: '80%',
        maxHeight: '70%',
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 8,
    },
    option: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    selectedOption: {
        backgroundColor: '#e6f3ff',
    },
    optionText: {
        fontSize: 14,
        color: '#333',
        fontFamily: Fonts.PoppinsMedium,
    },
    selectedOptionText: {
        color: '#007AFF',
    },
    optionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
});

export default CustomBasicDropdown;
