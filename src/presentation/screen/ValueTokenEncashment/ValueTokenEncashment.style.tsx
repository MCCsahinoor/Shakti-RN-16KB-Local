import { StyleSheet } from "react-native";
import { Colors, Fonts } from "../../theme/theme";

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.full_white
    },
    loginBg: {
        height: 230,
        padding: 20,
        resizeMode: 'contain'
    },
    hederMain: {
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsBold,
        fontSize: 30,
        marginTop: 50
    },
    menuButton: {
        padding: 10,
        borderRadius: 8,
        backgroundColor: '#ffffff10',
        position: 'absolute',
        top: 25,
        left: 0
    },
    subHederMain: {
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsMedium,
        fontSize: 14,
    },
    curve: {
        position: "absolute",
        bottom: 0,
        left: 0,
    },
    centerContent: {
        paddingHorizontal: 15
    },
    smslogo: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
    },
    centerLogo: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    otpHeader: {
        color: Colors.color_black,
        fontSize: 25,
        fontFamily: Fonts.PoppinsMedium,
        marginTop: 20,
        textAlign: 'center',
    },
    otpSub: {
        color: Colors.color_gray,
        fontSize: 16,
        fontFamily: Fonts.PoppinsMedium,
        textAlign: 'center',
        marginBottom: 20
    },
    otpTimer: {
        color: Colors.color_dark_gray,
        fontSize: 27,
        fontFamily: Fonts.PoppinsBold,
        textAlign: 'center',
    },
    containerOTP: {
        flex: 1,
        paddingBottom: 300,
    },
    resendText: {
        textAlign: 'center',
        marginBottom: 20
    },
    resendButton: {
        color: '#2F6EFF',
        fontFamily: Fonts.PoppinsMedium
    },
    listPainter: {
        borderWidth: 1,
        borderColor: Colors.color_gray,
        backgroundColor: Colors.color_light_gray,
        margin: 5,
        padding: 10,
        borderRadius: 8,
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        alignContent: 'center',
        alignItems: 'center',
        justifyContent: 'flex-start'
    },
    innerlistPainter: {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        alignContent: 'center',
        alignItems: 'center',
        justifyContent: 'flex-start'
    },
    listPainterName: {
        marginLeft: 10,
        fontFamily: Fonts.PoppinsBold,
        fontSize: 14,
        color: Colors.color_black,
        textTransform: 'capitalize',
        display: 'flex',
        alignItems: 'center',
        alignContent: 'center'
    },
    listPainterOthers: {
        fontSize: 11,
        marginLeft: 10,
        color: Colors.color_gray,
    },
    inputSearch: {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        alignContent: 'center',
        alignItems: 'center',
        width: '100%',
        backgroundColor: 'red'
    },
    loaderApicall: {
        position: 'absolute',
        right: 10,
        top: 20,
        transform: 'scale(1.2)'
    },
    header: {
        fontSize: 16,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_black,
        textTransform: 'capitalize',
    },
    isCheck: {
        position: 'absolute',
        right: 10,
        top: '40%',
        width: 24,
        height: 24,
    },
    // Painter Profile Card Styles
    profileCard: {
        padding: 20,
    },
    profileHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        paddingBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    profileAvatar: {
        width: 50,
        height: 50,
        borderRadius: 30,
        backgroundColor: Colors.primary_shades_bg_2,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    profileInfo: {
        flex: 1,
    },
    profileName: {
        fontSize: 18,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.color_black,
        textTransform: 'capitalize',
    },
    profileCode: {
        fontSize: 14,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_gray,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        alignContent: 'center',
    },
    profileDetails: {
        marginBottom: 5,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    detailLabel: {
        fontSize: 14,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_gray,
        marginLeft: 8,
        marginRight: 8,
        minWidth: 80,
    },
    detailValue: {
        fontSize: 14,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_black,
    },
    encashmentButton: {
        backgroundColor: '#2F6EFF',
        borderRadius: 8,
        paddingVertical: 12,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },
    encashmentButtonText: {
        color: Colors.full_white,
        fontSize: 16,
        fontFamily: Fonts.PoppinsMedium,
        marginRight: 8,
    },
    detailRowItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
});

export default styles;