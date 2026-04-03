import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import { GetSiteSamplingListDataEntities } from '../../../../../domain/entities/SiteSampling/GetSiteSamplingListData.entities';
import { SiteSamplingStyle } from '../SiteSamplingStyle';

interface SiteSamplingListCardProps {
    item: GetSiteSamplingListDataEntities;
    onPressDetails?: (item: GetSiteSamplingListDataEntities) => void;
}

const SiteSamplingListCard: React.FC<SiteSamplingListCardProps> = ({ item, onPressDetails }) => {

    const getBadgeColor = (status: string) => {
        switch (status?.toUpperCase()) {
            case 'EXECUTED':
                return Colors.yellowColor;
            case 'CLOSED':
                return Colors.color_dark_green;
            case 'APPROVED':
                return Colors.GreenColor;
            case 'REJECTED':
                return Colors.RedColor;
            case 'NEW':
                return Colors.color_amber;
            default:
                return Colors.full_white;
        }
    };

    return (
        <View style={{ paddingTop: 10, paddingHorizontal: 10 }}>
            <TouchableOpacity onPress={() => onPressDetails && onPressDetails(item)}>
                <CustomCards>
                    <LinearGradient
                        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
                        style={SiteSamplingStyle.gradientContainer}
                    >
                        <View style={SiteSamplingStyle.headerDetail}>
                            <View style={SiteSamplingStyle.titleContainer}>
                                <FontAwesome5 name="building" size={18} color={Colors.full_white} style={SiteSamplingStyle.headerIcon} />
                                <Text style={SiteSamplingStyle.name}>{item.SampDisplayId}</Text>
                            </View>
                            <View style={[SiteSamplingStyle.statusBadge, { backgroundColor: getBadgeColor(item.SampStatus) }]}>
                                <View style={SiteSamplingStyle.statusDot} />
                                <Text style={SiteSamplingStyle.statusText}>{item.SampStatus}</Text>
                            </View>
                        </View>
                    </LinearGradient>

                    <View style={SiteSamplingStyle.content}>
                        <View style={SiteSamplingStyle.singleLine}>
                            <Icon name="location-outline" size={16} color={Colors.primary_shades_bg_7} style={SiteSamplingStyle.icon} />
                            <Text style={SiteSamplingStyle.label}>Region:</Text>
                            <Text style={{ ...SiteSamplingStyle.value, color: Colors.primary_shades_bg_7 }}>{item.DepotRegn}</Text>
                        </View>
                        <View style={SiteSamplingStyle.singleLine}>
                            <Icon name="location-outline" size={16} color={Colors.primary_shades_bg_7} style={SiteSamplingStyle.icon} />
                            <Text style={SiteSamplingStyle.label}>Depot:</Text>
                            <Text style={{ ...SiteSamplingStyle.value, color: Colors.primary_shades_bg_7 }}>{item.DepotName}</Text>
                        </View>
                        <View style={SiteSamplingStyle.singleLine}>
                            <Icon name="business-outline" size={16} color={Colors.primary_shades_bg_7} style={SiteSamplingStyle.icon} />
                            <Text style={SiteSamplingStyle.label}>Dealer:</Text>
                            <Text style={{ ...SiteSamplingStyle.value, color: Colors.primary_shades_bg_7 }}>{item.DealerName}</Text>
                        </View>
                        <View style={SiteSamplingStyle.singleLineColumn}>
                            <View style={SiteSamplingStyle.labelRow}>
                                <Icon name="calendar-outline" size={16} color={Colors.primary_shades_bg_7} style={SiteSamplingStyle.icon} />
                                <Text style={SiteSamplingStyle.label}>Created On:</Text>
                                <Text style={{ ...SiteSamplingStyle.value, color: Colors.primary_shades_bg_7 }} numberOfLines={1} ellipsizeMode="middle">{item.SampDate}</Text>
                            </View>
                        </View>
                        <View style={SiteSamplingStyle.singleLineColumn}>
                            <View style={SiteSamplingStyle.labelRow}>
                                <Icon name="calendar-outline" size={16} color={Colors.primary_shades_bg_7} style={SiteSamplingStyle.icon} />
                                <Text style={SiteSamplingStyle.label}>Created By:</Text>
                                <Text style={{ ...SiteSamplingStyle.value, color: Colors.primary_shades_bg_7 }} numberOfLines={1} ellipsizeMode="middle">{item.PlannedBy}</Text>
                            </View>
                        </View>
                    </View>
                </CustomCards>
            </TouchableOpacity>

        </View>
    );
};

export default SiteSamplingListCard;
