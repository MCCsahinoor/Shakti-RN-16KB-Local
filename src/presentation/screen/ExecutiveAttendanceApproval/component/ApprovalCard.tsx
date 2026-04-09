import { Keyboard, StyleSheet, Text, View } from "react-native"
import CustomCards from "../../../components/CustomCards";
import { Colors, Fonts, FontSize } from "../../../theme/theme";
import { FC, useEffect, useState } from "react";
import CustomButtons from "../../../components/AllInputs/CustomButtons";
import { AppDispatch } from "../../../store";
import { useDispatch } from "react-redux";
import { showAlertWithCallbacks } from "../../../store/reducers/alertSlice";
import { ExecutiveAttendanceApprovalEntity } from "../../../../domain/entities/executiveAttendanceApproval/executiveAttendanceApproval.entities";
import { useUserDetails } from "../../../hooks/userDetailsHooks";
import React from "react";
import CustomBottomSheet from "../../../components/CustomBottomSheet";
import CustomInputField from "../../../components/AllInputs/CustomInputField";
import CustomButton from "../../../components/AllInputs/CustomButtons";
import { ExecutiveAttendanceApprovalRepository } from "../../../../infrastructure/repositories/ExecutiveAttendanceApproval/ExecutiveAttendanceApproval.repositories";
import { AttendanceApprovalUseCase } from "../../../../domain/useCases/ExecutiveAttendanceApproval/AttendanceApproval.useCase";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { IAttendanceApproveRejectRequest } from "../../../../domain/repositories/IExecutiveAttendanceApprovalRepository";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const executiveAttendanceApprovalRepo = new ExecutiveAttendanceApprovalRepository();
const AttendanceApproval = new AttendanceApprovalUseCase(executiveAttendanceApprovalRepo);

interface IApprovalCardProps {
    data: ExecutiveAttendanceApprovalEntity;
    onRefresh: () => void;
}

const ApprovalCard: FC<IApprovalCardProps> = ({ data, onRefresh }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
    const [userDetailsData, setUserDetailsData] = useState<any>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [reason, setReason] = useState('');
    const [reasonValid, setReasonValid] = useState("");
    const [keyboardHeight, setKeyboardHeight] = useState(0);


    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', (e) => {
            setKeyboardHeight(e.endCoordinates.height);
        });
        const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
            setKeyboardHeight(0);
        });

        return () => {
            keyboardDidShowListener?.remove();
            keyboardDidHideListener?.remove();
        };
    }, []);

    useEffect(() => {
        if (!userDetailsData) {
            fetchUserDetails();
            setUserDetailsData(userDetails);
        }
    }, [userDetails, isLoading]);



    const getAttendanceStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'approved':
                return Colors.color_green;
            case 'rejected':
                return Colors.color_red;
            default:
                return Colors.color_yellow;
        }
    };

    const onReasonChange = (text: string, item: ExecutiveAttendanceApprovalEntity) => {
        setReason(text);
    }

    const submitReject = () => {
        if (reason.trim() === '') {
            setReasonValid("Please enter the reason for rejection.");
        } else {
            dispatch(
                showAlertWithCallbacks({
                    isVisible: true,
                    headerText: 'Attendance Approval',
                    subHeaderText: `Are you sure you want to reject this attendance?`,
                    confirmActionButtonText: 'Yes, Submit!',
                    allowSkip: true,
                    skipButtonText: 'Close',
                    iconName: 'alert',
                    onConfirm: () => {
                        submitAcceptReject('reject', data, reason);
                    },
                }) as any,
            );
        }
    }

    const onClickAcceptReject = (flag: string, item: ExecutiveAttendanceApprovalEntity) => {
        if (flag === 'reject') {
            setIsVisible(true);
            setReasonValid("");
            setReason("");
        } else {
            dispatch(
                showAlertWithCallbacks({
                    isVisible: true,
                    headerText: 'Attendance Approval',
                    subHeaderText: `Are you sure you want to approve this attendance?`,
                    confirmActionButtonText: 'Yes, Submit!',
                    allowSkip: true,
                    skipButtonText: 'Close',
                    iconName: 'alert',
                    onConfirm: () => {
                        submitAcceptReject('approve', data, reason);
                    },
                }) as any,
            );
        }
    }

    const skipNow = () => {
        setIsVisible(false);
        setReasonValid("");
        setReason("");
    }


    const submitAcceptReject = async (flag: string, item: ExecutiveAttendanceApprovalEntity, reason: string = '') => {
        try {
            const data: IAttendanceApproveRejectRequest = {
                dc_status: flag == 'reject' ? 'N' : 'Y',
                // depot_code: item.DlrDealerCode,
                executive_id: item.AssociateUserId,
                dealer_code: userDetailsData?.default_dlr_code || '',
                dlr_type_id: '0',
                dc_remarks: reason,
                attendance_date: item.AttendanceDateTime
            }
            const res = await AttendanceApproval.execute(data);
            if (res.isValidUser === 'Y') {
                if (res.NoOfRecord > 0) {
                    CommonToastModel('success', res.Msg, 5000);
                    onRefresh();
                } else {
                    CommonToastModel('error', res.Msg, 5000);
                }
            } else {
                CommonToastModel('error', res.Msg, 5000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        }
    }


    return (
        <>
            <View style={{ marginBottom: 10 }}>
                <CustomCards>
                    <KeyboardAwareScrollView
                        enableOnAndroid
                        extraScrollHeight={0}
                        resetScrollToCoords={{ x: 0, y: 0 }}
                        keyboardShouldPersistTaps="handled"
                        contentContainerStyle={{ flexGrow: 1 }}
                    >
                        <View style={{ ...styles.container }}>
                            {/* Header Section */}
                            <View style={styles.headerSection}>
                                <View style={styles.userInfo}>
                                    <Text style={styles.userName}>{data.AssociateUser}</Text>
                                </View>
                                <View style={styles.statusContainer}>
                                    <View
                                        style={[
                                            styles.statusBadge,
                                            { backgroundColor: getAttendanceStatusColor(data.AttendanceYn) + '20' },
                                        ]}>
                                        <Text
                                            style={[
                                                styles.statusText,
                                                { color: getAttendanceStatusColor(data.AttendanceYn) },
                                            ]}>
                                            {data.AttendanceYn}
                                        </Text>
                                    </View>
                                </View>
                            </View>

                            {/* Details Section */}
                            <View style={styles.detailsSection}>
                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>ID: </Text>
                                    <Text style={styles.detailValue}>{data.AssociateUserId}</Text>
                                </View>
                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>Attendance Date:</Text>
                                    <Text style={styles.detailValue}>{data.AttendanceDateTime}</Text>
                                </View>
                            </View>
                            <View style={styles.actionButtonsContainer}>
                                <View style={styles.buttonWrapper}>

                                    <View style={styles.buttonContainer}>
                                        <CustomButtons
                                            title="Reject"
                                            onPress={() => { onClickAcceptReject('reject', data) }}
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
                                            title="Approved"
                                            onPress={() => { onClickAcceptReject('approve', data) }}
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
                        </View>
                    </KeyboardAwareScrollView>
                </CustomCards>
            </View>

            {isVisible && (
                <CustomBottomSheet
                    isVisible={isVisible}
                    onClose={() => setIsVisible(true)}
                    sheetTitle={'Attendance rejection reason'}
                    hideCloseButton={true}>
                    <View style={{ paddingBottom: keyboardHeight }}>
                        <CustomInputField
                            label="Reason"
                            requiredStar={false}
                            placeholder="Enter here..."
                            value={reason}
                            onChangeText={(text: string) => { onReasonChange(text, data) }}
                            error={reasonValid}
                            multiline={true}
                            isFloatingLabel={false}
                        />
                        <View style={styles.fixedButton}>
                            <View style={{ width: '48%' }}>
                                <CustomButton
                                    title={'Cancel'}
                                    onPress={() => skipNow()}
                                    type={'Stroked'}
                                    key={'skip'}
                                    paddingVertical={10}
                                    paddingHorizontal={5}
                                    fontSize={13}
                                    disabled={false}
                                    bgColor={Colors.primary_shades_bg_2}
                                    isAPICall={false}
                                    radius={8}
                                />
                            </View>
                            <View style={{ width: '48%' }}>
                                <CustomButton
                                    title={'Submit'}
                                    onPress={() => submitReject()}
                                    type={'Flat'}
                                    key={'skip'}
                                    paddingVertical={10}
                                    paddingHorizontal={5}
                                    fontSize={13}
                                    disabled={false}
                                    bgColor={Colors.primary_shades_bg_2}
                                    isAPICall={false}
                                    radius={8}
                                />
                            </View>
                        </View>
                    </View>
                </CustomBottomSheet>
            )}
        </>
    )
}

export default ApprovalCard;

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    headerSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.primary_shades_bg_1,
        marginBottom: 4,
    },
    userId: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.textColor,
    },
    statusContainer: {
        marginLeft: 0,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 2,
        borderRadius: 100,
    },
    statusText: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsSemiBold,
        lineHeight: 16,
    },
    detailsSection: {
        marginTop: 10,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    detailLabel: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.textColor,
    },
    detailValue: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.textColor,
    },
    actionButtonsContainer: {
        marginTop: 12,
    },
    buttonWrapper: {
        flexDirection: 'row',
        gap: 8,
        width: '100%',
    },
    buttonContainer: {
        flex: 1,
    },
    fixedButton: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        marginTop: 10,
    }

})
