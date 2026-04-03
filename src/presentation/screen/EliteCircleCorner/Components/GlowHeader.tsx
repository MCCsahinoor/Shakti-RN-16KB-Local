import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../theme/theme';

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    navigation?: any;
    onSwitchChange?: (value: string) => void;
    goDetailsScreen?: () => void;
    requiredStar?: boolean;
}

const GlowHeader: React.FC<SectionHeaderProps> = ({
    title,
    subtitle,
    navigation,
    onSwitchChange,
    goDetailsScreen,
    requiredStar = false,
}) => {
    const slideAnim = useRef(new Animated.Value(0)).current;
    const [selectedSwitchValue, setSelectedSwitchValue] = useState('primary');

    useEffect(() => {
        // Start the sliding border animation loop
        Animated.loop(
            Animated.sequence([
                Animated.timing(slideAnim, {
                    toValue: 350,
                    duration: 5000,
                    useNativeDriver: false,
                }),
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 5000,
                    useNativeDriver: false,
                }),
            ]),
        ).start();
    }, [slideAnim]);

    return (
        <View style={{ paddingVertical: 10, marginTop: 15 }}>
            <View style={[styles.container]}>
                <LinearGradient
                    colors={['#fdb340' + '20', '#f2d57e' + '40']}
                    style={{ width: '100%' }}
                    useAngle={true}
                    angle={90}>
                    <Animated.View
                        style={[
                            { transform: [{ rotate: '15deg' }] },
                            styles.animatedBorder,
                            { left: slideAnim },
                        ]}
                    />
                    <View style={styles.titleContainer}>
                        <View style={{ zIndex: 100 }}>
                            <Text style={styles.title}>
                                {title}
                            </Text>
                        </View>
                    </View>
                </LinearGradient>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
        position: 'relative',
    },
    title: {
        fontFamily: Fonts.PoppinsSemiBold,
        fontSize: 16,
        color: Colors.full_white,
        textAlign: 'center',
        lineHeight: 23,
    },
    subtitle: {
        fontSize: 10,
        color: '#666',
    },
    titleContainer: {
        padding: 15,
        paddingVertical: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    animatedBorder: {
        position: 'absolute',
        width: 50,
        height: 100,
        backgroundColor: Colors.full_white + '50',
        opacity: 0.3,
        zIndex: 5,
        top: -10,
    },
    requiredStar: {
        color: Colors.RedColor,
        fontSize: 12,
        fontFamily: Fonts.PoppinsRegular,
    },
});

export default GlowHeader;
