import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../../theme/theme';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import CustomCards from '../../../components/CustomCards';
import IonIcon from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons'
import { PLCGetPainterListDataProps } from '../../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetPainterListData';
import { maskMobileNumber } from '../../../utils/maskedMobile';

interface SchemeListItemProps {
    item: any;
    onPress: (item: any) => void;
    isIconVisible?: boolean;
}

const PLCGetPainterListItem = ({
    item,
    onPress,
    isIconVisible = false,
}: SchemeListItemProps) => {
    return (
        <View style={[styles.schemeCard]}>
            <CustomCards>
                <View style={styles.gradientContainer}>
                    <View style={styles.schemeContent}>
                        <View style={styles.textContainer}>
                            <View style={{ ...styles.nameContainer, gap: 5 }}>
                                <View style={{ display: 'flex', flexDirection: 'row', gap: 5, alignItems: 'center' }}>
                                    <Feather name="user" size={15} />
                                    <Text style={{ fontWeight: 'bold', fontSize: 12.5, }}>Painter:</Text>
                                </View>
                                <View style={{ display: 'flex', flexDirection: 'row', gap: 5, alignItems: 'center' }}>
                                    <View style={{ width: '80%' }}>
                                        <Text
                                            style={{
                                                ...styles.schemeCode,
                                            }}>
                                            {item.PainterDisplayName}
                                        </Text>
                                    </View>
                                    <View style={{ width: '10%' }}>
                                        {isIconVisible ? (
                                            <TouchableOpacity onPress={() => onPress(item)}>
                                                <Ionicons name="arrow-redo-outline" size={20} />
                                            </TouchableOpacity>
                                        ) : null}
                                    </View>
                                </View>
                            </View>
                            <View
                            >
                                <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    gap: 2,
                                    paddingBottom: 8
                                }}>
                                    <View>
                                        <IonIcon name="call-outline" size={15} />
                                    </View>
                                    <Text style={{ fontWeight: 'bold', fontSize: 12.5 }}>Mobile:</Text>
                                    <Text style={[styles.schemeCode]}>
                                        {maskMobileNumber(item.painter_mobile)}
                                    </Text>
                                </View>
                                <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    gap: 2,
                                    paddingBottom: 5,
                                }}>
                                    <View>
                                        <IonIcon name="hourglass-outline" size={15} />
                                    </View>

                                    <View style={{
                                        flexDirection: 'row',
                                        backgroundColor: Colors.yellowColor + 40,
                                        borderRadius: 100,
                                        paddingHorizontal: 10,
                                        paddingVertical: 2,
                                        borderColor: Colors.yellowColor,
                                        borderWidth: 1
                                    }}>
                                        <Text style={{ fontWeight: 'bold', fontSize: 12.5 }}>
                                            Pending Volume(Lt/Kg):
                                        </Text>
                                        <Text style={[styles.schemeCode]}>
                                            {` ${item.pending_vol}`}
                                        </Text>
                                    </View>
                                </View>

                            </View>
                        </View>
                    </View>
                </View>
            </CustomCards>
        </View>
    );
};

const styles = StyleSheet.create({
    schemeCard: {
        borderRadius: 10,
        marginBottom: 10,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        overflow: 'hidden',
    },
    selectedSchemeCard: {
        elevation: 4,
        shadowOpacity: 0.15,
    },
    gradientContainer: {
        borderRadius: 10,
    },
    schemeContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 9,
    },
    textContainer: {
        flex: 1,
        marginRight: 12,
    },
    nameContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        display: 'flex',
        marginBottom: 6,

    },
    schemeIcon: {
        marginRight: 8,
        opacity: 0.85,
        padding: 4,
        borderRadius: 6,
    },
    schemeName: {
        color: Colors.primary_shades_bg_6,
        fontSize: 13,
        fontWeight: '500',
        lineHeight: 18,
        flex: 1,
        marginRight: 6,
    },
    schemeCalender: {
        color: Colors.color_gray,
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 18,
        flex: 1,
        marginRight: 10,
        marginLeft: -5,
    },
    codeButton: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        backgroundColor: Colors.full_white,
        borderRadius: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.12,
        shadowRadius: 2,
        marginLeft: 35,
    },
    schemeCode: {
        color: Colors.color_dark_gray,
        fontSize: 11.5,
        fontWeight: '600',
        letterSpacing: 0.2,

    },
    selectedButton: {
        backgroundColor: Colors.primary_tints_bg_10,
    },

});

export default PLCGetPainterListItem;
