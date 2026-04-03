import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { RetailerList } from '../../../../domain/entities/Dashboard/RetailerList.entities';
import { BillingSessionUseCase } from '../../../../domain/useCases/Dashboard/BillingSession.useCase';
import { DashboardRepository } from '../../../../infrastructure/repositories/Dashboard/Dashboard.repository';
import { IBillingSessionCredentials } from '../../../../domain/repositories/IDashboardRepository';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
const billingSessionUseCase = new BillingSessionUseCase(new DashboardRepository());

interface BookingWiseCN85ItemProps {
    item: RetailerList;
    navigation: any;
}

const RetailerListItems: React.FC<BookingWiseCN85ItemProps> = ({ item, navigation }) => {
    const [isLoading, setIsLoading] = useState(false);

    const handlePress = async (item: RetailerList) => {
        try {
            setIsLoading(true);
            const data: IBillingSessionCredentials = {
                dealerCode: item.RetailerCode,
                depotCode: item.DepotCode,
                app: 'SHAKTI APP',
            }
            const res = await billingSessionUseCase.execute(data);
            if (res && res.ValidUserYN == 'Y' && res.NoOfRecord > 0) {
                const billingSession = res.url;
                navigation.navigate('WebView', { url: billingSession.Billing_URL });
            } else {
                CommonToastModel('error', res.Msg, 5000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Pressable style={{ marginBottom: 10 }} onPress={() => handlePress(item)}>
            <CustomCards>
                <View style={styles.cardContent}>
                    <View style={styles.nameContainer}>
                        <View style={styles.nameIconBackground}>
                            <IonIcon name="card-outline" size={14} color={Colors.GreenColor} />
                        </View>
                        <Text style={styles.cardTitle}>{item.RetailerName}</Text>
                    </View>
                    <View style={styles.nextIconContainer}>
                        <View
                            style={styles.nextIconBackground}>
                            {isLoading ? (
                                <ActivityIndicator size="small" color={Colors.primary_shades_bg_9} />
                            ) : (
                                <IonIcon name="arrow-redo-outline" size={14} color={Colors.primary_shades_bg_9} />
                            )}
                        </View>
                    </View>
                </View>
            </CustomCards>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    cardContent: {
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    nameContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    nameIconBackground: {
        width: 25,
        height: 25,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.GreenColor + '20',
        marginRight: 10,
    },
    cardTitle: {
        fontSize: 14,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.color_black,
        flex: 1,
        lineHeight: 22,
        width: '90%',
    },
    nextIconContainer: {
        marginRight: -3,
    },
    nextIconBackground: {
        width: 25,
        height: 25,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.primary_shades_bg_3 + '20',
    },

});

export default RetailerListItems;
