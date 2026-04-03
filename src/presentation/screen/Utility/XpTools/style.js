import { StyleSheet } from "react-native";
import { Dimensions, Platform } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
const { width: screenWidth } = Dimensions.get('window');

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 15,
    },
    videoControlButton: {
        backgroundColor: 'rgba(52, 52, 52, 0.5)',
        borderRadius: 100,
        padding: 5,
        width: 50,
        height: 50,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        right: 10,
        bottom: 10,
        borderWidth: 1,
        borderColor: 'white'
    },
    paraText: {
        color: Colors.color_black,
        fontSize: 12,
        fontFamily: Fonts.OpenSans400Regular,
    },
    video: {
        height: 200,
        width: screenWidth - 20,
        borderRadius: 10,
        backgroundColor: 'black',
    },
    xpToolTitle: {
        fontSize: 14,
        fontFamily: Fonts.OpenSans700Bold,
        lineHeight: 17,
        color: '#141B34',
        paddingRight: 10,
        flex: 1,
        flexWrap: 'wrap',
    },
    imgBg: {
        backgroundColor: '#83A9AC',
        borderTopRightRadius: 20,
        borderTopLeftRadius: 20,
        padding: 10,
        width: '100%',
        textAlign: 'center',
    },
    contentBox: {
        backgroundColor: '#fff',
        borderBottomRightRadius: 20,
        borderBottomLeftRadius: 20,
        padding: 10,
    },

    item: {
        width: screenWidth - 60,
        height: screenWidth - 60,
    },
    imageContainer: {
        flex: 1,
        marginBottom: Platform.select({ ios: 0, android: 1 }),
        backgroundColor: 'white',
        borderRadius: 8,
    },
    image: {
        ...StyleSheet.absoluteFillObject,
        resizeMode: 'cover',
    },
    backgroundContainerCover: {
        height: 195,
        width: '100%',
    },
    toolsVideo: {
        fontSize: 14,
        marginBottom: 5,
        fontFamily: Fonts.poppins600SemiBold,
        color: '#141B34',
        marginTop: 19
    },
    centerContent: {
        textAlign: 'center',
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        textAlignVertical: 'center',
        alignContent: 'center',
        width: '100%'
    },
    loaderContainer: {
        width: '100%',
        paddingHorizontal: 20,
        marginTop: 15,
        // marginLeft: 15,
    },
    thumbContainer: {
        borderWidth: 1,
        borderColor: Colors.button_dark_bg,
        borderRadius: 8
    },
    labelInputLeads: {
        color: Colors.color_gray,
    },
    searchIcon: {
        position: 'absolute',
        zIndex: 1,
        top: 10,
        left: 11,
        color: '#686868',
    },
    inputStyles: {
        borderRadius: 100,
        paddingHorizontal: 10,
        height: 40,
        marginTop: 2,
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: '#BBBBBB',
        paddingLeft: 40,
        fontFamily: Fonts.OpenSans500Medium,
        width: '100%',
        fontSize: 15,
        color: Colors.color_black,
        backgroundColor: '#fff',
    },
    anumatedContainer: {
        width: '100%',
        backgroundColor: '#F2F2F2',
        borderBottomWidth: 2,
        borderBottomColor: Colors.ui_dark_bg,
        marginBottom: 20,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        elevation: 5,
        paddingTop: 10,
    },
    filterToggle: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center'
    },
    filterContainerFull: {
        marginBottom: 10,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10
    },
    filterText: {
        color: Colors.ui_dark_bg,
        fontSize: 14,
        fontFamily: Fonts.OpenSans600SemiBold
    },
    radioBox: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    filterlabel: {
        color: Colors.dark_text_color,
        fontSize: 12,
        fontFamily: Fonts.OpenSans500Medium,
        marginLeft: -8,
        marginEnd: 5
    },
});

export default styles;