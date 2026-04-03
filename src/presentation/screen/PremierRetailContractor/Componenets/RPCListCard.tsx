import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Pressable, ActivityIndicator, Image } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import CustomCards from '../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import { ConsumerSamplingStyles } from '../../ConsumerSampling/ConsumerSampling.css';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { CurrentListEntity } from '../../../../domain/entities/PremiumRetailsContractor/currentList.entities';

interface RPCListCardProps {
    item: CurrentListEntity;
    navigation: any;
}

const RPCListCard: React.FC<RPCListCardProps> = ({ item, navigation }) => {
    const [isLoading, setIsLoading] = useState(false);

    const handlePress = (item: any) => {
        navigation.navigate(COMMON_APP_ROUTE_NAME.ConsumerSamplingDetails, {
            site_id: item.Site_id,
        });
    };

    return (
        <View style={{ marginBottom: 10 }}>
            <CustomCards>
                <LinearGradient style={{ borderRadius: 8 }} colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]} start={{ x: 0, y: 1 }} end={{ x: 1, y: 0 }}>
                    <View style={ConsumerSamplingStyles.headerContainer}>
                        <View style={ConsumerSamplingStyles.periodContainer}>
                            <Text style={{ ...ConsumerSamplingStyles.periodText, width: '100%' }}> {item.Painter_code} </Text>
                        </View>
                    </View>
                </LinearGradient>

                <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View style={ConsumerSamplingStyles.typeContainer}>
                        <IonIcon name="pin" size={12} color={Colors.primary_shades_bg_3} style={ConsumerSamplingStyles.detailIcon} />
                        <Text style={ConsumerSamplingStyles.typeLabel}>Region: </Text>
                        <Text style={ConsumerSamplingStyles.typeValue}>{item.Region}</Text>
                    </View>
                    <View style={ConsumerSamplingStyles.typeContainer}>
                        <IonIcon name="locate" size={12} color={Colors.primary_shades_bg_3} style={ConsumerSamplingStyles.detailIcon} />
                        <Text style={ConsumerSamplingStyles.typeLabel}>Depot: </Text>
                        <Text style={ConsumerSamplingStyles.typeValue}>{item.Depot}</Text>
                    </View>
                </View>
                <View style={ConsumerSamplingStyles.typeContainer}>
                    <IonIcon name="person" size={12} color={Colors.primary_shades_bg_3} style={ConsumerSamplingStyles.detailIcon} />
                    <Text style={ConsumerSamplingStyles.typeLabel}>Painter Name: </Text>
                    <Text style={ConsumerSamplingStyles.typeValue}>{item.Painter_name}</Text>
                </View>
                <View style={ConsumerSamplingStyles.typeContainer}>
                    <IonIcon name="call" size={12} color={Colors.primary_shades_bg_3} style={ConsumerSamplingStyles.detailIcon} />
                    <Text style={ConsumerSamplingStyles.typeLabel}>Painter Mobile: </Text>
                    <Text style={ConsumerSamplingStyles.typeValue}>{item.Painter_mobile}</Text>
                </View>
                <View style={ConsumerSamplingStyles.typeContainer}>
                    <IonIcon name="checkmark-done" size={12} color={Colors.primary_shades_bg_3} style={ConsumerSamplingStyles.detailIcon} />
                    <Text style={ConsumerSamplingStyles.typeLabel}>Painter Status: </Text>
                    <Text style={ConsumerSamplingStyles.typeValue}>{item.Painter_status}</Text>
                </View>
                <View style={ConsumerSamplingStyles.typeContainer}>
                    <IonIcon name="stats-chart" size={12} color={Colors.primary_shades_bg_3} style={ConsumerSamplingStyles.detailIcon} />
                    <Text style={ConsumerSamplingStyles.typeLabel}>Painter Active Status: </Text>
                    <Text style={ConsumerSamplingStyles.typeValue}>{item.Painter_active_status}</Text>
                </View>
                <View style={ConsumerSamplingStyles.typeContainer}>
                    <IonIcon name="calendar" size={12} color={Colors.primary_shades_bg_3} style={ConsumerSamplingStyles.detailIcon} />
                    <Text style={ConsumerSamplingStyles.typeLabel}>Accepted Date: </Text>
                    <Text style={ConsumerSamplingStyles.typeValue}>{item.Accept_reject_date}</Text>
                </View>
                <Image source={require('../../../assets/images/approved.png')} style={{ width: 100, height: 100, position: 'absolute', right: 5, bottom: 10, opacity: 0.2 }} />
            </CustomCards>
        </View>
    );
};

export default RPCListCard;
