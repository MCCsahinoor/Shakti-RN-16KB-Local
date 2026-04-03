import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Platform,
} from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

interface GiftDeliveryAddressHeaderProps {
    title: string;
    subTitle: string;
}

const GiftDeliveryAddressHeader: React.FC<GiftDeliveryAddressHeaderProps> = ({ title, subTitle }) => {

    const height = 80;

    return (
        <LinearGradient
            useAngle={true}
            angle={0}
            locations={[0, 1]}
            colors={[Colors.primary_shades_bg_5, Colors.primary_shades_bg_3]}
            style={{
                shadowColor: '#00000090',
                shadowOffset: {
                    width: 0,
                    height: 5,
                },
                shadowOpacity: 0.34,
                shadowRadius: 6.27,
                elevation: 10,
                borderBottomLeftRadius: 8,
                borderBottomRightRadius: 8,
            }}>
            <View
                style={{
                    minHeight: height
                        ? Platform.OS === 'android'
                            ? height
                            : height + 20
                        : Platform.OS === 'android'
                            ? 100
                            : 120,
                    borderBottomLeftRadius: 8,
                    borderBottomRightRadius: 8,
                }}>
                <View
                    style={{
                        position: 'absolute',
                        alignSelf: 'center',
                        opacity: 0.7,
                    }}>
                    <View
                        style={{
                            width: 200,
                            borderRadius: 50,
                            height: 40,
                            margin: 'auto',
                            backgroundColor: '#ffffff10',
                        }}
                    />
                </View>
                <View
                    style={{
                        position: 'absolute',
                        alignSelf: 'center',
                        opacity: 0.5,
                    }}>
                    <View
                        style={{
                            width: 250,
                            borderRadius: 50,
                            height: 55,
                            margin: 'auto',
                            backgroundColor: '#ffffff10',
                        }}
                    />
                </View>
                <SafeAreaView>
                    <View
                        style={{
                            ...styles.stickyHeader,
                            marginTop: Platform.OS === 'android' ? 22 : -10,
                        }}>
                        <View style={styles.dbHeadFung}>
                            <View style={styles.titleNav}>
                                <View style={styles.titleView}>
                                    <Text style={styles.title}>{title}</Text>
                                    <Text style={styles.subTitle}>{subTitle}</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </SafeAreaView>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.pageBackground,
    },
    stickyHeader: {
        paddingHorizontal: 10,
        opacity: 1,
    },
    dbHeadFung: {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    title: {
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.full_white,
        fontSize: 16,
    },
    titleNav: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        flexDirection: 'row',
        paddingVertical: 20,
    },
    titleView: {
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        flexDirection: 'column',
        marginLeft: 10,
        flex: 1,
    },
    subTitle: {
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.full_white,
        fontSize: 12,
    },
});

export default GiftDeliveryAddressHeader;
