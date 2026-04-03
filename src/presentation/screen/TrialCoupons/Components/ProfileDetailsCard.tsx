import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { Colors, Fonts } from '../../../theme/theme';
import SectionHeader from '../../../components/Header/SectionHeader';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { styles } from '../ScanTrialCoupons/style';

interface Props {
    resetAction: () => void;
    fnSubmitValueTokenScan: () => void;
    painterName: string;
    painterMobile: string;
    amount: number;
}


const PainterDetailsCard: React.FC<Props> = ({ resetAction, fnSubmitValueTokenScan, painterName, painterMobile, amount }) => {
    return (
        <View style={styles.overlay}>
            <View style={styles.cardContainer}>
                <View style={styles.card}>
                    <LottieView
                        source={require('../../../assets/lotty/Rupee.json')}
                        autoPlay
                        loop
                        style={styles.rupeeLottie}
                    />
                    <Text style={styles.cardTitle}>Painter Details</Text>
                    <View style={[styles.infoRowInline, styles.marginTop8]}>
                        <View>
                            <View style={styles.inlineValueWithIcon}>
                                <FontAwesome
                                    name="user-circle"
                                    size={16}
                                    color={Colors.primary_shades_bg_5}
                                    style={styles.iconMargin}
                                />
                                <Text style={styles.nameValue}>{painterName}</Text>
                            </View>
                            <View style={[styles.inlineValueWithIcon, styles.marginTop4]}>
                                <Ionicons
                                    name="call"
                                    size={16}
                                    color={Colors.primary_shades_bg_5}
                                    style={styles.iconMargin}
                                />
                                <Text style={styles.inlineValue}>{painterMobile}</Text>
                            </View>
                        </View>
                    </View>
                    <SectionHeader title={`Your painter is eligible for: ₹${amount}`} />
                    <View style={styles.buttonRow}>
                        <View style={styles.buttonWrapper}>
                            <CustomButton
                                title={'Reset'}
                                onPress={resetAction}
                                type={'Flat'}
                                paddingVertical={10}
                                paddingHorizontal={15}
                                fontSize={12}
                                bgColor={Colors.color_gray}
                                radius={8}
                                isAPICall={false}
                                disabled={false}
                            />
                        </View>
                        <View style={styles.buttonWrapper}>
                            <CustomButton
                                title={'Confirm Payment'}
                                onPress={fnSubmitValueTokenScan}
                                type={'Flat'}
                                paddingVertical={10}
                                paddingHorizontal={15}
                                fontSize={12}
                                bgColor={Colors.primary_shades_bg_5}
                                radius={8}
                                useGradient={true}
                                gradientColors={[
                                    Colors.primary_shades_bg_2,
                                    Colors.primary_shades_bg_5,
                                ]}
                                isAPICall={false}
                                disabled={false}
                            />
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default PainterDetailsCard;
