import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../../../theme/theme";
import CustomCards from "../../../../components/CustomCards";
import { maskMobileNumber } from "../../../../utils/maskedMobile";
import { SiteSamplingStyle } from "../../../Miscellaneous/SiteSampling/SiteSamplingStyle";
import LinearGradient from 'react-native-linear-gradient';
import { PainterLinkedIdeaProps } from "../../../../../infrastructure/repositories/Painters/Painter.interface";
import Ionicons from 'react-native-vector-icons/Ionicons';


const PainterInfoCard = ({ infoData }: { infoData: PainterLinkedIdeaProps[] }) => {

    return (
        <View style={{ padding: 5, paddingHorizontal: 0 }}>
            <CustomCards>
                {infoData.map((ele, key) => {
                    if (ele.displayType === 'card-header') {
                        return (
                            <View style={{ marginBottom: 10 }} key={`${ele.label}-${key}`}>
                                <LinearGradient 
                                colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={SiteSamplingStyle.gradientContainer}
                            >
                                <View style={SiteSamplingStyle.headerDetail} key={key}>
                                    <View style={SiteSamplingStyle.titleContainer}>
                                        <Ionicons name={ele.icon} size={18} color={Colors.full_white} style={SiteSamplingStyle.headerIcon} />
                                        <Text style={SiteSamplingStyle.name}> {ele.showHeaderLabel ? `${ele.label}:` : ''}{ele.value}</Text>
                                    </View>
                                </View>
                            </LinearGradient>
                            </View>
                        );
                    }
                    return (
                        <View style={{ ...SiteSamplingStyle.content, padding: 0, paddingHorizontal: 5 }} key={key}>
                            <View style={SiteSamplingStyle.singleLine}>
                                <Ionicons name={ele.icon} size={16} color={Colors.color_dark_gray} style={{ ...SiteSamplingStyle.icon }} />
                                <Text style={SiteSamplingStyle.label}>{ele.label}:</Text>
                                {ele.displayType === 'show' && (
                                    <Text style={{ ...SiteSamplingStyle.value, color: Colors.primary_shades_bg_7 }}>{ele.value || '-'}</Text>
                                )}
                                {ele.displayType === 'numberMasking' && (
                                    <Text style={{ ...SiteSamplingStyle.value, color: Colors.primary_shades_bg_7 }}>{maskMobileNumber(ele.value as string)}</Text>
                                )}
                            </View>
                        </View>
                    )
                })}
            </CustomCards>
        </View>
    );
}

const styles = StyleSheet.create({
    icon: {
        marginRight: 8,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    chip: {
        backgroundColor: Colors.primary_shades_bg_5 + '20',
        borderColor: Colors.primary_shades_bg_5,
        borderWidth: 1,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginRight: 10,
        marginTop: 5,
        marginBottom: 10,
    },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        marginHorizontal: 16,
        marginVertical: 8,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 4,
    },
    infoContainer: {
        flex: 1,
        // width: 100,
    },
    name: {
        fontSize: 14,
        marginLeft: 5,
        fontWeight: '500',
        color: '#222',
    },
    phone: {
        fontSize: 14,
        color: '#555',
        marginLeft: 5,
        marginTop: 4,
    },
    pointsContainer: {
        backgroundColor: Colors.primary_shades_bg_5,
        borderRadius: 10,
        paddingHorizontal: 5,
        paddingVertical: 12,
        borderWidth: 1,
        marginRight: 5,

        borderColor: '#ccc',
    },
    pointsText: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.primary_shades_bg_5,
        textAlign: 'center',
        lineHeight: 18,
    },
});

export default PainterInfoCard;