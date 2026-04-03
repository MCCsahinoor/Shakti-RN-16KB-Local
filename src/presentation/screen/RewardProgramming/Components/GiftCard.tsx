import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    Pressable,
    Image,
    StyleSheet,
    Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../theme/theme';

interface GiftCardProps {
    date: string;
}

const GiftCard: React.FC<GiftCardProps> = ({ date }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(scaleAnim, {
                    toValue: 1.1,
                    duration: 500,
                    useNativeDriver: true,
                }),
                Animated.timing(scaleAnim, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    return (
        <View style={styles.cardWrapper}>
            <LinearGradient
                colors={[Colors.primary_shades_bg_5, Colors.primary_shades_bg_4]}
                style={styles.card}
            >
                <View style={styles.circleContainer}>
                    <View style={[styles.circle, { width: 90, height: 90, opacity: 0.2 }]} />
                    <View style={[styles.circle, { width: 70, height: 70, opacity: 0.3 }]} />
                    <View style={[styles.circle, { width: 50, height: 50, opacity: 0.4 }]} />
                    <Animated.View
                        style={[
                            styles.circle,
                            styles.giftCircle,
                            { transform: [{ scale: scaleAnim }] },
                        ]}
                    >
                        <Image
                            source={require('../../../assets/images/gift.png')}
                            style={styles.giftImage}
                        />
                    </Animated.View>
                </View>

                <Text style={styles.dateText}>{date}</Text>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    cardWrapper: {
        width: '100%',
        aspectRatio: 1,
        borderRadius: 8,
        borderWidth: 1.5,
        borderColor: '#B3D6FF',
        overflow: 'hidden',
    },
    card: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    circleContainer: {
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
        height: 90,
    },
    circle: {
        position: 'absolute',
        backgroundColor: Colors.full_white,
        borderRadius: 100,
    },
    giftCircle: {
        width: 40,
        height: 40,
        opacity: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    giftImage: {
        height: 40,
        width: 40,
        resizeMode: 'contain',
    },
    dateText: {
        textAlign: 'center',
        color: 'white',
        fontFamily: Fonts.PoppinsSemiBold,
        fontSize: 12,
        marginTop: 6,
    },
});

export default GiftCard;
