import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../theme/theme';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainer: {
        flex: 1,
    },
    scrollContentContainer: {
        paddingVertical: 20,
    },
    webview: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    timerContainer: {
        position: 'absolute',
        bottom: 100,
        alignSelf: 'center',
    },
    centeredSkipContainer: {
        position: 'absolute',
        bottom: 50,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    advertisementText: {
        color: Colors.full_white,
        fontSize: 14,
        fontFamily: Fonts.PoppinsMedium,
        textAlign: 'justify',
        paddingHorizontal: 20,
    },
    progressContainer: {
        alignItems: 'center',
        marginTop: 20,
    },
    skipText: {
        color: Colors.full_white,
        fontSize: 12,
        fontFamily: Fonts.PoppinsMedium,
        textAlign: 'center',
        marginTop: 10,
    },
    backgroundImage: {
        height: '200%',
        width: '100%',
        position: 'absolute',
        bottom: -180,
        left: 0,
        objectFit: 'cover',
        opacity: 0.05,
    },
    contentWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 50,
        // paddingBottom: 100,
    },
    bottomContainer: {
        marginTop: 2,
        marginBottom: 2,
    },
    nextButton: {
        position: 'absolute',
        top: 0,
        right: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
        alignContent: 'center',
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.GreenColor
    },
    nextText: {
        color: Colors.color_green,
        fontSize: 15,
        fontFamily: Fonts.PoppinsBold,
    },
    nextIcon: {
        marginTop: -2,
        color: Colors.color_green,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative'
    },
    loadingText: {
        color: Colors.full_white,
        fontSize: 16,
        fontFamily: Fonts.PoppinsMedium,
        textAlign: 'center',
    },
    imageSize: {
        width: '100%', 
        backgroundColor: Colors.dark_black + 90,
        borderRadius: 10,
    },
    imageContainer: {
        width: '100%',
        paddingHorizontal: 15,
        position: 'relative'
    }
});
