import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Pressable, ActivityIndicator, Image } from 'react-native';
import { ConsumerSamplingStyles } from '../../ConsumerSampling/ConsumerSampling.css';
import CustomCards from '../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { Colors, Fonts } from '../../../theme/theme';
import CustomButtons from '../../../components/AllInputs/CustomButtons';
import { PendingListEntity } from '../../../../domain/entities/PremiumRetailsContractor/pendingList.entities';
import { showAlertWithCallbacks } from '../../../store/reducers/alertSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import { PremiumRetailsContractorRepository } from '../../../../infrastructure/repositories/PremiumRetailsContractor/PremiumRetailsContractor.repository';
import { PRCAcceptRejectUseCase } from '../../../../domain/useCases/PremiumRetailsContractor/PRCAcceptReject';
import { IPremiumRetailsContractorAcceptRejectCredentials, IPremiumRetailsContractorAcceptRejectResponse } from '../../../../domain/repositories/IPremiumRetailsContractorRepository';
import { useUserDetails } from '../../../hooks/userDetailsHooks';
import { CommonToastModel } from '../../../utils/ToastMessageModel';

const prcAcceptRejectRes = new PRCAcceptRejectUseCase(new PremiumRetailsContractorRepository());


interface RPCPendingListCardProps {
    item: PendingListEntity;
    navigation: any;
    dlr_code: string;
    isSuccessAcceptAndReject: (isSuccess: boolean) => void;
}

const RPCPendingListCard: React.FC<RPCPendingListCardProps> = ({ item, navigation, dlr_code, isSuccessAcceptAndReject }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { isLoading, userDetails, fetchUserDetails } = useUserDetails();

    useEffect(() => {
        fetchUserDetails();
    }, []);

    const onClickAcceptReject = (flag: string, item: PendingListEntity) => {
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Premier Retail Contractor',
                subHeaderText: `Are you sure you want to ${flag === 'Y' ? 'accept' : 'reject'} this request?`,
                confirmActionButtonText: 'Yes, Submit!',
                allowSkip: true,
                skipButtonText: 'No, Cancel!',
                iconName: 'alert',
                onConfirm: () => {
                    submitAcceptReject(flag, item);
                },
            }) as any,
        );
    }

    const submitAcceptReject = async (flag: string, item: PendingListEntity) => {
        try {
            console.log(userDetails, "userDetails <<<<<");
            const data: IPremiumRetailsContractorAcceptRejectCredentials = {
                painter_guid: item.Painter_guid,
                sf_painter_id: item.Painter_sfid,
                dealer_number: dlr_code ?? '',
                accept_yn: flag,
            }
            const res: IPremiumRetailsContractorAcceptRejectResponse = await prcAcceptRejectRes.execute(data);
            if (res.isValidUser === 'Y') {
                CommonToastModel('success', res.Msg, 5000);
                isSuccessAcceptAndReject(true);
            } else {
                CommonToastModel('error', res.Msg, 5000);
                isSuccessAcceptAndReject(false);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        }

    }

    return (
        <View style={{ marginBottom: 10 }}>
            <CustomCards>
                <LinearGradient style={{ borderRadius: 8 }} colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
                    <View style={ConsumerSamplingStyles.headerContainer}>
                        <View style={ConsumerSamplingStyles.periodContainer}>
                            <Text style={{ ...ConsumerSamplingStyles.periodText, width: '100%' }}> {item.Painter_code} </Text>
                        </View>
                    </View>
                </LinearGradient>

                <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View style={ConsumerSamplingStyles.typeContainer}>
                        <IonIcon name="pin" size={12} color={Colors.primary_shades_bg_3} style={ConsumerSamplingStyles.detailIcon} />
                        <Text style={ConsumerSamplingStyles.typeLabel}>Region:</Text>
                        <Text style={ConsumerSamplingStyles.typeValue}>{item.Region}</Text>
                    </View>
                    <View style={ConsumerSamplingStyles.typeContainer}>
                        <IonIcon name="locate" size={12} color={Colors.primary_shades_bg_3} style={ConsumerSamplingStyles.detailIcon} />
                        <Text style={ConsumerSamplingStyles.typeLabel}>Depot:</Text>
                        <Text style={ConsumerSamplingStyles.typeValue}>{item.Depot}</Text>
                    </View>
                </View>
                <View style={ConsumerSamplingStyles.typeContainer}>
                    <IonIcon name="person" size={12} color={Colors.primary_shades_bg_3} style={ConsumerSamplingStyles.detailIcon} />
                    <Text style={ConsumerSamplingStyles.typeLabel}>Painter Name:</Text>
                    <Text style={ConsumerSamplingStyles.typeValue}>{item.Painter_name}</Text>
                </View>
                <View style={ConsumerSamplingStyles.typeContainer}>
                    <IonIcon name="call" size={12} color={Colors.primary_shades_bg_3} style={ConsumerSamplingStyles.detailIcon} />
                    <Text style={ConsumerSamplingStyles.typeLabel}>Painter Mobile:</Text>
                    <Text style={ConsumerSamplingStyles.typeValue}>{item.Painter_mobile}</Text>
                </View>
                <View style={ConsumerSamplingStyles.typeContainer}>
                    <IonIcon name="checkmark-done" size={12} color={Colors.primary_shades_bg_3} style={ConsumerSamplingStyles.detailIcon} />
                    <Text style={ConsumerSamplingStyles.typeLabel}>Painter Status:</Text>
                    <Text style={ConsumerSamplingStyles.typeValue}>{item.Painter_status}</Text>
                </View>
                <View style={ConsumerSamplingStyles.typeContainer}>
                    <IonIcon name="stats-chart" size={12} color={Colors.primary_shades_bg_3} style={ConsumerSamplingStyles.detailIcon} />
                    <Text style={ConsumerSamplingStyles.typeLabel}>Painter Active Status:</Text>
                    <Text style={ConsumerSamplingStyles.typeValue}>{item.Painter_active_status}</Text>
                </View>
                <View style={styles.actionButtonsContainer}>
                    <View style={styles.buttonWrapper}>

                        <View style={styles.buttonContainer}>
                            <CustomButtons
                                title="Reject"
                                onPress={() => {
                                    onClickAcceptReject('N', item);
                                }}
                                isAPICall={false}
                                disabled={false}
                                radius={6}
                                fontSize={12}
                                paddingVertical={8}
                                paddingHorizontal={12}
                                type="Raised"
                                bgColor={Colors.color_Soft_red}
                                fontFamily={Fonts.PoppinsMedium}
                            />
                        </View>
                        <View style={styles.buttonContainer}>
                            <CustomButtons
                                title="Accept"
                                onPress={() => {
                                    onClickAcceptReject('Y', item);
                                }}
                                isAPICall={false}
                                disabled={false}
                                radius={6}
                                fontSize={12}
                                paddingVertical={8}
                                paddingHorizontal={12}
                                type="Raised"
                                bgColor={Colors.color_medium_green}
                                fontFamily={Fonts.PoppinsMedium}
                            />
                        </View>
                    </View>
                </View>
            </CustomCards>
        </View>
    );
};

export default RPCPendingListCard;


const styles = StyleSheet.create({

    actionButtonsContainer: {
        marginTop: 'auto',
        padding: 12,
    },
    buttonWrapper: {
        flexDirection: 'row',
        gap: 8,
        width: '100%',
    },
    buttonContainer: {
        flex: 1,
    },
    actionButtonText: {
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsMedium,
        fontSize: 12,
    },
    badge: {
        backgroundColor: Colors.full_white + '20',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 100,
        borderWidth: 1,
        borderColor: Colors.full_white + '40',
        minWidth: 'auto',
    },
});
