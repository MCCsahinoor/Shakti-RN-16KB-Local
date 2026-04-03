import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';

interface ICustomSwitchBoxElt {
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

const CustomSwitchBoxElt: React.FC<ICustomSwitchBoxElt> = ({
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
        <>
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
                    backgroundColor: '#231f20',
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
                                            ? '#ffffff25'
                                            : '#231f20',
                                        paddingHorizontal: 5,
                                    }}>
                                    <Text
                                        style={{
                                            color: isSelected
                                                ? '#fdb340'
                                                : '#ffffff80',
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
            <View >
                <LinearGradient
                    style={styles.bottomGradient}
                    locations={[0, 0.5, 1]}
                    useAngle={true}
                    angle={90}
                    colors={['#f2d57e10', '#fdb340', '#f2d57e10']}
                />
            </View>
        </>
    );
};

export default CustomSwitchBoxElt;


const styles = StyleSheet.create({
    bottomGradient: {
        width: '100%',
        height: 2,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
})