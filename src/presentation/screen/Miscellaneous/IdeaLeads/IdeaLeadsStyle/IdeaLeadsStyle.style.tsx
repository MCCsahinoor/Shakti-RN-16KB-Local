import { StyleSheet } from "react-native";
import { Colors, Fonts } from "../../../../theme/theme";

export const IdeaLeadsStyle = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: Colors.pageBackground,
    },
    container: {
        flex: 1,
        padding: 10,
        paddingTop: 0,
    },
    tableWrapper: {
        // borderWidth: 1,
        // borderColor: 'gray',
        marginTop: 10,
        backgroundColor: 'white',
        marginBottom: 10,
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: Colors.primary_shades_bg_5,
        borderBottomWidth: 1,
        borderBottomColor: 'gray',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,

    },
    headerCell: {
        padding: 10,
        fontSize: 14,
        textAlign: 'center',
        fontFamily: Fonts.PoppinsSemiBold,
        lineHeight: 18,
        color: Colors.full_white
    },
    packColumn: {
        flex: 1,
    },
    nopColumn: {
        flex: 1,
    },
    volColumn: {
        flex: 1,
    },
    valColumn: {
        flex: 1,
    },
    itemContainer: {
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    categoryHeader: {
        backgroundColor: Colors.primary_shades_bg_2,
        padding: 10,
        alignItems: 'center',
    },
    categoryText: {
        fontSize: 12,
        color: Colors.full_white,
        textAlign: 'center',
        fontFamily: Fonts.PoppinsSemiBold,
        lineHeight: 18
    },
    tableRow: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    approvalRow: {
        backgroundColor: Colors.color_accContBg,
    },
    totalRow: {
        backgroundColor: Colors.primary_shades_bg_3,
        borderTopWidth: 2,
        borderTopColor: Colors.primary_shades_bg_5,
    },
    cell: {
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 3
    },
    cellText: {
        fontSize: 12,
        textAlign: 'center',
        fontFamily: Fonts.RobotoThin,
        lineHeight: 20
    },
    totalText: {
        fontSize: 12,
        textAlign: 'center',
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.full_white,
        fontWeight: 'bold'
    },
    pickerContainer: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#efefef',
        backgroundColor: 'transparent',
    },
    picker: {
        width: '100%',
        height: 40,
    },
    input: {
        width: '100%',
        padding: 0,
        borderRadius: 0,
        borderWidth: 1,
        borderColor: '#e2dfdf',
        textAlign: 'center',
        fontSize: 12,
        lineHeight: 16,
        backgroundColor: 'white',
        paddingVertical: 6,
        paddingHorizontal: 2,
        height: 28,
    },
});
