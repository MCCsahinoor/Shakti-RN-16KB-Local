// FullPageModal.tsx
import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    Pressable,
} from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import { COMMON_APP_ROUTE_NAME } from '../../../../routes/CommonAppRoutes';

interface EliteCircleCornerCardProps {
    navigation: any;
}

const EliteCircleCornerCard: React.FC<EliteCircleCornerCardProps> = ({ navigation }) => {

    const handlePress = () => {
        navigation.navigate('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.EliteCircleForGold,
        })
    }

    return (
        <Pressable style={styles.eliteCircleCornerContainer} onPress={handlePress}>
            <Image source={require('../../../../assets/images/eliteLogo.png')} style={styles.logoImage} />
            <Image source={require('../../../../assets/images/3Box.png')} style={styles.bg3dImage} />
            <View style={styles.eliteCircleCornerContentGroup}>
                <Text style={styles.eliteCircleCornerHeaderText}>Elite Circle Corner </Text>
                <View style={styles.eliteCircleCornerContent}>
                    <Text style={styles.eliteCircleCornerText}>View your Progress</Text>
                    <Image source={require('../../../../assets/images/arrowCircle.png')} style={styles.rightArrowImage} />
                </View>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    eliteCircleCornerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingHorizontal: 15,
        backgroundColor: '#231f20',
        marginHorizontal: 15,
        borderRadius: 10,
        marginTop: 7,
        borderWidth: 2.5,
        borderColor: '#fdb340',
    },
    bg3dImage: {
        position: 'absolute',
        top: 0,
        right: 0,
        width: '50%',
        height: '100%',
        objectFit: 'contain',
        opacity: 0.7,
    },
    eliteCircleCornerContentGroup: {
        marginLeft: 10,
    },
    eliteCircleCornerHeaderText: {
        color: '#fdb340',
        fontSize: 16,
        fontFamily: Fonts.PoppinsSemiBold,
    },
    eliteCircleCornerText: {
        color: '#f2d57e',
        fontSize: 12,
        fontFamily: Fonts.RobotoMedium,
        marginRight: 10,
    },
    eliteCircleCornerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginTop: 5,
    },
    logoImage: {
        maxWidth: 100,
        maxHeight: 80,
        objectFit: 'contain',
    },
    rightArrowImage: {
        width: 20,
        height: 20,
        objectFit: 'contain',
    },
});

export default EliteCircleCornerCard;
