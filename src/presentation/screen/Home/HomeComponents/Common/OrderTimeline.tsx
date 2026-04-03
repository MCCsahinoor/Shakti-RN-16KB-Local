// FullPageModal.tsx
import React, { useEffect, useState } from 'react';
import {
    Modal,
    View,
    Text,
    StyleSheet,
    Image,
    Pressable,
    StatusBar,
} from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

interface OrderTimelineProps {
    modalVisible: boolean;
    setModalVisible: (visible: boolean) => void;
    title?: string;
    buttonText?: string;
    modalTitle?: string;
    onOpen?: () => void;
    onClose?: () => void;
    children?: React.ReactNode;
    orderDetails: any;
}


const OrderTimeline: React.FC<OrderTimelineProps> = ({
    modalVisible,
    setModalVisible,
    title,
    buttonText,
    modalTitle,
    onOpen,
    onClose,
    children,
    orderDetails = []
}) => {
    const handleClose = () => {
        setModalVisible(false);
        if (onClose) onClose();
    };

    return (
        <Modal
            visible={modalVisible}
            animationType="slide"
            transparent={true}
            onRequestClose={handleClose}
            statusBarTranslucent={true}
        >
            <StatusBar barStyle="dark-content" />
            {orderDetails && orderDetails.length > 0 && (
                <SafeAreaProvider>
                    <SafeAreaView style={{ flex: 1 }}>
                        <View style={styles.modalContainer}>
                            <Text style={styles.modalTitle}>{modalTitle}</Text>
                            <View style={styles.timelineContainer}>
                                {orderDetails && orderDetails.map((item: any, index: number) => (
                                    <View key={index} style={styles.timelineItem}>
                                        <View style={styles.timelineLeft}>

                                            {index < orderDetails.length - 1 && (
                                                <View
                                                    style={[
                                                        styles.verticalLine,
                                                        item.completed ? styles.lineDone : styles.linePending,
                                                    ]} />
                                            )}
                                            <View style={{ backgroundColor: Colors.primary_tints_bg_10, padding: 12, borderRadius: 100, borderWidth: 1, borderColor: Colors.primary_shades_bg_4, zIndex: 2 }}>
                                                <Image source={{ uri: item.icon }} style={styles.icon} />
                                            </View>
                                        </View>
                                        <View style={styles.timelineRight}>
                                            <View style={styles.card}>
                                                <View style={{ position: 'absolute', bottom: 0, right: 0 }}>
                                                    <Image source={{ uri: item.icon }} style={styles.iconFlotion} />
                                                </View>
                                                <Text style={styles.stageText}>
                                                    <Text style={styles.bold}>Stage:</Text> {item.stage}
                                                </Text>
                                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', alignContent: 'center' }}>
                                                    <Text style={styles.stageText}>
                                                        <Text style={styles.bold}>Status:</Text> {item.status}
                                                    </Text>
                                                    {!!item.time && (
                                                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', alignContent: 'center', }}>
                                                            <Ionicons name={'time-outline'} size={15} color={Colors.color_dark_gray} />
                                                            <Text style={styles.time}>{item.time}</Text>
                                                        </View>
                                                    )}

                                                </View>

                                            </View>
                                        </View>
                                    </View>
                                ))}
                            </View>
                            <View style={styles.modalGroupBtn}>
                                <Pressable
                                    onPress={handleClose}>
                                    <Text style={styles.modalCloseTx}>Close</Text>
                                </Pressable>
                            </View>
                        </View>
                    </SafeAreaView>
                </SafeAreaProvider>
            )}
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 0,
        backgroundColor: Colors.pageBackground,
    },
    modalTitle: {
        fontSize: 18,
        color: Colors.primary_shades_bg_5,
        marginTop: 10,
        fontFamily: Fonts.RobotoBold,
    },
    timelineContainer: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 50,
    },
    timelineItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    timelineLeft: {
        alignItems: 'center',
        marginRight: 15,
        position: 'relative',
        width: 34,
    },
    timelineRight: {
        flex: 1,
    },
    icon: {
        width: 25,
        height: 25,
        resizeMode: 'contain',
        zIndex: 2,
    },
    iconFlotion: {
        width: 50,
        height: 50,
        resizeMode: 'contain',
        zIndex: 2,
        opacity: 0.15,
    },
    card: {
        backgroundColor: Colors.primary_tints_bg_8,
        padding: 15,
        borderRadius: 10,
        minWidth: 250,
    },
    stageText: {
        fontSize: 13,
        color: Colors.color_dark_gray,
        fontFamily: Fonts.RobotoRegular,
    },
    bold: {
        color: Colors.primary_shades_bg_5,
        fontFamily: Fonts.RobotoBold,
    },
    time: {
        fontSize: 12,
        color: Colors.color_dark_gray,
        fontFamily: Fonts.RobotoMedium,
        lineHeight: 18,
        marginLeft: 2,
    },
    verticalLine: {
        width: 3,
        height: 50,
        position: 'absolute',
        top: 34,
        left: 15,
        zIndex: 1,
    },
    lineDone: {
        borderColor: '#4CAF50',
        borderRightWidth: 4,
        borderStyle: 'solid',
        backgroundColor: 'transparent',
    },
    linePending: {
        borderColor: '#ccc',
        borderRightWidth: 2,
        borderStyle: 'dashed',
        backgroundColor: 'transparent',
    },
    modalGroupBtn: {
        backgroundColor: Colors.full_white,
        borderTopWidth: 1,
        borderStyle: 'solid',
        borderColor: Colors.RedColor + '80',
        paddingVertical: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        flexDirection: 'row',
        width: '100%',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: -1,
        },
        shadowOpacity: 0.04,
        shadowRadius: 3,
        elevation: 2,
    },
    modalCloseBtn: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 6,
        borderRadius: 6,
    },
    modalCloseBtnPressed: {
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
    },
    modalCloseTx: {
        color: Colors.RedColor,
        fontSize: 15,
        fontFamily: Fonts.PoppinsMedium,
        letterSpacing: 0.2,
    },
});

export default OrderTimeline;
