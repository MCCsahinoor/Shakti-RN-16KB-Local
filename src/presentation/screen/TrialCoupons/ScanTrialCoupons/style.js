import { StyleSheet } from "react-native";
import { Colors, Fonts } from "../../../theme/theme";

export const styles = StyleSheet.create({
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24,
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    line: {
        height: 1,
        width: 70,
        backgroundColor: Colors.color_gray + 90,
    },
    circle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: Colors.color_light_gray,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 10,
    },
    orText: {
        fontSize: 14,
        color: Colors.primary_shades_bg_6,
        fontFamily: Fonts.PoppinsMedium,
    },
    scanContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    lottie: {
        height: 120,
        width: 200,
        transform: [{ scale: 1.2 }],
    },
    scanText: {
        marginTop: 10,
        color: Colors.color_gray,
        fontSize: 14,
        fontFamily: Fonts.PoppinsMedium,
    },
    cardContainer: {
        // marginHorizontal: 10,
        // marginTop: 30,
    },

    card: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        //padding: 15,
        width: '100%',

    },

    infoRowInline: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },

    highlightText: {
        fontSize: 16,
        fontFamily: Fonts.RobotoBold,
        color: Colors.primary_shades_bg_6,
        marginLeft: 8,
        marginTop: 8
    },

    amountText: {
        fontSize: 17,
        fontFamily: Fonts.RobotoBold,
        color: Colors.GreenColor,
        marginLeft: 4,
        marginTop: 8
    },

    inlineLabel: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.color_dark_gray,
        width: 110,
    },

    inlineValue: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.primary_shades_bg_6,
        flexShrink: 1,

    },
    nameValue: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.primary_shades_bg_6,
        flexShrink: 1,
    },

    inlineValueWithIcon: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15
    },

    profileAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.primary_shades_bg_2,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },

    coinIcon: {
        width: 28,
        height: 28,
        resizeMode: 'contain',
    },

    eligibleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        //marginTop: 12,
    },

    buttonRow: {
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        gap: 5
    },

    buttonWrapper: {
        width: 130,
        height: 50,
    },
    eligibleRowGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        //borderRadius: 4,
        // paddingVertical: 3,
        // paddingHorizontal: 6,
        marginTop: 16,
        marginBottom: 10,
        shadowColor: '#000',
        //shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        width: '100%'
    },

    overlay: {
        backgroundColor: Colors.dark_black + '80',
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        bottom: 0,
        justifyContent: 'flex-end',
        display: 'flex',
    },
    cardContainer: {},
    card: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        width: '100%',
    },
    rupeeLottie: {
        width: 110,
        height: 110,
        position: 'absolute',
        top: -50,
        right: 0,
    },
    cardTitle: {
        fontSize: 16,
        fontFamily: Fonts.PoppinsBold,
        paddingTop: 15,
        paddingHorizontal: 15,
        color: Colors.primary_shades_bg_5,
    },
    infoRowInline: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    inlineValueWithIcon: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
    },
    nameValue: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.primary_shades_bg_5,
        flexShrink: 1,
    },
    inlineValue: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.primary_shades_bg_5,
        flexShrink: 1,
    },
    iconMargin: {
        marginRight: 5,
    },
    marginTop4: {
        marginTop: 4,
    },
    marginTop8: {
        marginTop: 8,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        gap: 5,
    },
    buttonWrapper: {
        width: 130,
        height: 50,
    },
});