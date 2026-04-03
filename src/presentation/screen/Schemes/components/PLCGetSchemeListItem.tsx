import { StyleSheet, Text, TouchableOpacity, View, Pressable } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';
import IonIcon from 'react-native-vector-icons/Ionicons';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { PLCGetSchemeListDataProps } from '../../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetSchemeListData';
import LinearGradient from 'react-native-linear-gradient';

interface SchemeListItemProps {
    item: PLCGetSchemeListDataProps;
    onPress: (item: PLCGetSchemeListDataProps) => void;
    isIconVisible?: boolean;
}

const PLCGetSchemeListItem = ({
    item,
    onPress,
    isIconVisible = false,
}: SchemeListItemProps) => {
    return (
        <CustomCards>
            <LinearGradient
                style={styles.gradientContainer}
                colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            >
                <View style={styles.headerContainer}>
                    <View style={styles.schemeIdContainer}>
                        <View style={styles.nextIconBackground}>
                            <Icon
                                name="gift"
                                size={14}
                                color={Colors.full_white}
                            />
                        </View>
                        <Text style={styles.schemeIdText} numberOfLines={3}>
                            {item.sch_scheme_name || '--'}
                        </Text>
                    </View>
                    {isIconVisible && (
                        <View style={styles.nextIconContainer}>
                            <Pressable style={styles.nextIconBackground} onPress={() => onPress(item)}>
                                <IonIcon
                                    name="arrow-redo-outline"
                                    size={18}
                                    color={Colors.full_white}
                                />
                            </Pressable>
                        </View>
                    )}
                </View>
            </LinearGradient>

            <View style={styles.cardBody}>
                <View style={styles.infoSection}>
                    <View style={styles.infoRow}>
                        <View style={styles.iconContainer}>
                            <IonIcon
                                name="key-outline"
                                size={14}
                                color={Colors.primary_shades_bg_5}
                            />
                        </View>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>Scheme Code</Text>
                            <Text style={styles.infoValue}>{item.sch_scheme_code}</Text>
                        </View>
                    </View>

                    <View style={styles.infoRow}>
                        <View style={styles.iconContainer}>
                            <IonIcon
                                name="calendar-outline"
                                size={14}
                                color={Colors.primary_shades_bg_5}
                            />
                        </View>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>Period</Text>
                            <Text
                                style={styles.infoValue}
                                numberOfLines={1}
                                ellipsizeMode="tail"
                            >
                                {item.period}
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        </CustomCards>
    );
};

const styles = StyleSheet.create({
    schemeCard: {
        borderRadius: 12,
        marginBottom: 12,
        marginHorizontal: 2,
        elevation: 6,
        shadowColor: Colors.primary_shades_bg_5,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
        overflow: 'hidden',
        backgroundColor: Colors.full_white,
    },

    gradientContainer: {
        borderRadius: 8,
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 0,
        padding: 8,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        alignItems: 'center',
    },
    schemeIdContainer: {
        flex: 4,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    schemeIdText: {
        fontSize: 14,
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsSemiBold,
        lineHeight: 18,
        width: '90%',
    },
    nextIconContainer: {
        marginLeft: 3,
        marginRight: 3,
    },
    nextIconBackground: {
        width: 25,
        height: 25,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.full_white,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        backgroundColor: Colors.full_white + '20',
    },
    cardBody: {
        padding: 14,
        backgroundColor: Colors.full_white,
    },
    infoSection: {
        gap: 12,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    iconContainer: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: Colors.primary_tints_bg_10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    infoContent: {
        flex: 1,
        gap: 1,
    },
    infoLabel: {
        fontSize: 10,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_dark_gray,
        textTransform: 'uppercase',
        letterSpacing: 0.3,
    },
    infoValue: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
        letterSpacing: 0.05,
    },
});

export default PLCGetSchemeListItem;
