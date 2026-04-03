import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    backgroundImage: {
        width: '100%',
        height: 160,
        opacity: 0.5,
    },
    shimmerTripListContainer: {
        paddingHorizontal: 10, 
    },
    statusBadge: {
        position: 'absolute',
        top: 5,
        right: 5,
        fontSize: 10,
        fontFamily: Fonts.RobotoMedium,
        color: Colors.color_GradBtn_green,
        paddingHorizontal: 10,
        paddingVertical: 2,
        borderRadius: 100
    },
    menuButton: {
        padding: 10,
        borderRadius: 8,
        backgroundColor: '#ffffff50',
        position: 'absolute',
        top: 40,
        left: 10
    },
    title: {
        fontSize: 18,
        color: Colors.TMSYellowColor,
        textAlign: 'left',
        fontFamily: Fonts.PoppinsSemiBold,
        lineHeight: 24,
        textShadowColor: Colors.dark_black,
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
        padding: 10,
        position: 'absolute',
        left: 5,
        bottom: 50,
    },
    taxiCard: {
        backgroundColor: Colors.TMSOrangeColor,
        padding: 10,
    },
    shimmerContainer: {
        width: '50%',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        width: '100%',
    },
    taxiHeaderCardText: {
        fontSize: 16,
        fontFamily: Fonts.RobotoMedium,
        color: Colors.TMSGreenColor,
        marginBottom: 6,
    },
    taxiHeaderCardSubText: {
        fontSize: 12,
        fontFamily: Fonts.RobotoMedium,
        color: Colors.dark_black,
    },
    taxiHeaderCardButton: {
        backgroundColor: Colors.TMSGreenColor,
        borderRadius: 100,
        width: 100,
        padding: 5,
        marginRight: 10,
    },
    taxiHeaderCardButtonText: {
        fontSize: 12,
        fontFamily: Fonts.RobotoMedium,
        color: Colors.full_white,
        lineHeight: 16,
        textAlign: 'center',
    },
    indicatorsContainer: {
        flexDirection: 'row',
        gap: 10,
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        marginTop: 10,
    },
    indicatorIcon: {
        width: 35,
        height: 35,
        backgroundColor: Colors.TMSYellowColorThree,
    },
    dateTimePickerContainer: {
        marginTop: 5,
        paddingHorizontal: 10,
    }, 
    shimmerLoadingContainer: {
        paddingHorizontal: 10,
        marginTop: 20,
    },
    buttonOpacity: {
        opacity: 1,
    },
    buttonOpacityDisabled: {
        opacity: 0.4,
    },
    noDataContainer: { 
        alignItems: 'center',
    },
    tripListContainer: {
        paddingHorizontal: 10,
    },
    tripItemContainer: {
        marginBottom: 10,
    },
    statusBadgeDynamic: {
        position: 'absolute',
        top: 5,
        right: 5,
        fontSize: 10,
        fontFamily: Fonts.RobotoMedium,
        paddingHorizontal: 10,
        paddingVertical: 2,
        borderRadius: 100,
    },
    chevronIcon: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        opacity: 0.5,
    },
    tripCardContent: {
        padding: 10,
    },
    bookingCodeRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    bookingCodeLabel: {
        fontFamily: Fonts.RobotoBold,
        color: Colors.primary_shades_bg_5,
    },
    bookingCodeText: {
        fontFamily: Fonts.RobotoRegular,
        color: Colors.color_dark_grayTwo + '90',
    },
    timeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
        marginLeft: -3,
    },
    timeText: {
        fontSize: 13,
        fontFamily: Fonts.RobotoMedium,
        color: Colors.color_dark_grayTwo + '90',
        marginLeft: 5,
    },
    tripListFilterContainer: {  
        marginBottom: 10,
        paddingHorizontal: 10,
    },
});
