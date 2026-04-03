import { StyleSheet } from 'react-native';
import { Colors, Fonts, FontSize } from '../../../theme/theme';

export const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: Colors.pageBackground,
    },
    infoData: {
        marginTop: 5,
        fontFamily: Fonts.PoppinsRegular,
        fontSize: 12,
        color: Colors.color_black,
        lineHeight: 18
    },
    formulaCard: {
        marginBottom: 10,
    },
    formulaHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 15,
    },
    formulaTitleContainer: {
        flex: 0.75,
    },
    formulaTitle: {
        fontSize: 14,
        fontFamily: Fonts.RobotoMedium,
        color: Colors.secondary_shades_bg,
    },
    formulaActions: {
        flexDirection: 'row',
        flex: 0.25,
        justifyContent: 'flex-end',
    },
    actionButton: {
        padding: 5,
        marginLeft: 10,
    },
    formulaDetails: {
        paddingHorizontal: 15,
        paddingBottom: 10,
    },
    formulaHeaderRow: {
        flexDirection: 'row',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: Colors.color_light_gray,
    },
    formulaRow: {
        flexDirection: 'row',
        paddingVertical: 8,
        alignItems: 'center',
    },
    colorColumn: {
        flex: 0.2,
        alignItems: 'center',
    },
    colourantColumn: {
        flex: 0.6,
        paddingHorizontal: 10,
    },
    shotColumn: {
        flex: 0.2,
        alignItems: 'center',
    },
    headerText: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_black,
    },
    colorBox: {
        width: 30,
        height: 30,
        borderWidth: 1,
        borderColor: Colors.color_dark_gray + 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
    },
    colorView: {
        width: 20,
        height: 20,
        borderRadius: 5,
    },
    colourantText: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.color_black,
    },
    shotText: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.color_black,
        textAlign: 'center',
    },
    pricingSection: {
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: Colors.color_light_gray,
    },
    pricingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 5,
    },
    pricingLabel: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.color_black,
    },
    pricingValue: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    mrpBadge: {
        backgroundColor: Colors.color_yellow,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 3,
        marginRight: 8,
    },
    tertiaryBadge: {
        backgroundColor: Colors.color_purple,
    },
    mrpText: {
        fontSize: 10,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.full_white,
        letterSpacing: 0.7,
    },
    priceText: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.color_black,
        marginLeft: 2,
    },
    // FormulaAndQuote styles
    progressSection: {
        paddingHorizontal: 10,
        paddingVertical: 10,
    },
    progressLabel: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_black,
        lineHeight: 18,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    progressBar: {
        flex: 1,
        height: 8,
        backgroundColor: Colors.primary_shades_bg_5 + 30,
        borderRadius: 4,
        marginRight: 12,
    },
    progressFill: {
        height: '100%',
        backgroundColor: Colors.color_purple,
        borderRadius: 4,
    },
    progressText: {
        fontSize: FontSize.smallFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_gray,
    },
    contentContainer: {
        flex: 1,
        paddingHorizontal: 10,
        paddingTop: 10,
    },
    footerContainer: {
        flexDirection: 'row',
        backgroundColor: Colors.full_white,
    },
    stepCard: {
        backgroundColor: Colors.full_white,
        borderRadius: 8,
        // padding: 10,
        marginBottom: 15,
        shadowColor: Colors.color_black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    stepHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        // backgroundColor: Colors.primary_shades_bg_5,
        padding: 10,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    stepBadge: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.full_white + 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    stepNumber: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.full_white,
        lineHeight: 22,
    },
    stepBadgeInactive: {
        backgroundColor: Colors.color_gray + 20,
    },
    stepNumberInactive: {
        color: Colors.color_gray,
    },
    stepTitleContainer: {
        flex: 1,
    },
    stepTitle: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.full_white,
        lineHeight: 22,
    },
    stepSubtitle: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.full_white + 98,
        lineHeight: 16,
    },
    stepTitleInactive: {
        color: Colors.color_gray,
    },
    stepSubtitleInactive: {
        color: Colors.color_gray,
    },
    stepContent: {
        backgroundColor: Colors.full_white,
        borderRadius: 8,
        padding: 5,
        borderWidth: 1,
        borderColor: Colors.color_light_gray,
    },
    shadecardSelector: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 10,
        backgroundColor: Colors.color_light_gray,
        marginBottom: 10,
    },
    shadecardIcon: {
        marginRight: 15,
    },
    shadecardTextContainer: {
        flex: 1,
    },
    shadecardTitle: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_black,
        lineHeight: 22,
    },
    shadecardSubtitle: {
        fontSize: FontSize.smallFontsSize,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.color_gray,
        lineHeight: 16,
    },
    disabledSelector: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 10,
        backgroundColor: Colors.color_light_gray + 70,
        opacity: 0.7, // Make it look disabled
    },

    gradientContainer: {
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        overflow: 'hidden',
    },
    footerButton: {
        paddingVertical: 16,
        paddingHorizontal: 20,
    },
    footerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    footerLeft: {
        flex: 1,
    },
    footerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    footerButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsSemiBold,
        marginBottom: 2,
    },
    footerAmount: {
        fontSize: 20,
        fontWeight: '800',
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsBold,
    },
    footerSubText: {
        fontSize: 11,
        color: Colors.full_white + 'CC',
        fontFamily: Fonts.PoppinsRegular,
    },
    cartIconContainer: {
        position: 'relative',
        padding: 8,
        backgroundColor: Colors.full_white + '20',
        borderRadius: 12,
    },
    cartBadge: {
        position: 'absolute',
        top: -6,
        right: -6,
        backgroundColor: Colors.RedColor,
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: Colors.full_white,
    },
    cartBadgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsBold,
    },
});
