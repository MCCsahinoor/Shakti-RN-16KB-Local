import React from 'react';
import { View, Text, Pressable, Image, Linking } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';
import { homeStyles } from '../HomeStyle/Home.Style';
import type { IPayUOnboardingURLDsData } from '../../../../domain/repositories/IDashboardRepository';
import { DetailsIcon } from '../../../components/svg/details';
import { Colors } from '../../../theme/theme';
import { Fonts } from '../../../theme/theme';

export interface PayUOnboardingProps {
    data: IPayUOnboardingURLDsData | null;
}

const PayUOnboarding: React.FC<PayUOnboardingProps> = ({ data }) => {
    if (!data || data.VisibleYN !== 'Y') {
        return null;
    }

    const isCompleted = data.OnboardedYN === 'Y';
    const handlePress = () => {
        if (data?.url) {
            Linking.openURL(data.url).catch(() => { });
        }
    };

    return (
        <View style={{ paddingHorizontal: 15 }}>
            <View style={homeStyles.payUOnboardingWrapper}>
                <Pressable
                    onPress={handlePress}
                    style={({ pressed }) => [
                        homeStyles.payUOnboardingContainer,
                        pressed && homeStyles.payUOnboardingContainerPressed,
                    ]}>
                    <View style={homeStyles.payUOnboardingContent}>
                        <View style={homeStyles.payUOnboardingLeftSection}>
                            <View style={homeStyles.payUOnboardingLogoCircle}>
                                <Image
                                    source={require('../../../assets/images/payu.jpeg')}
                                    style={homeStyles.payUOnboardingLogo}
                                    resizeMode="contain"
                                    //size={10}
                                    width={55}
                                    height={55}
                                />
                            </View>
                            <View style={homeStyles.payUOnboardingTextContainer}>
                                <Text style={homeStyles.payUOnboardingLabel}>Onboarding</Text>
                                <View >
                                    <Svg width={120} height={20} viewBox="0 0 120 20">
                                        <Defs>
                                            <LinearGradient id="payuStatusGradientCompleted" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <Stop offset="0%" stopColor="#2FD900" />
                                                <Stop offset="100%" stopColor="#009D00" />
                                            </LinearGradient>
                                            <LinearGradient id="payuStatusGradientPending" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <Stop offset="0%" stopColor="#FFD600" />
                                                <Stop offset="100%" stopColor="#FFA200" />
                                            </LinearGradient>
                                        </Defs>
                                        <SvgText
                                            x={0}
                                            y={16}
                                            fill={isCompleted ? 'url(#payuStatusGradientCompleted)' : 'url(#payuStatusGradientPending)'}
                                            fontSize={16}
                                            fontFamily={Fonts.PoppinsSemiBold}>
                                            {isCompleted ? 'COMPLETED' : 'PENDING'}
                                        </SvgText>
                                    </Svg>
                                </View>
                            </View>
                        </View>
                        <View
                            style={[
                                homeStyles.payUOnboardingButtonContainer,
                                isCompleted && homeStyles.payUOnboardingButtonContainer,
                            ]}>
                            <Text
                                style={[
                                    homeStyles.payUOnboardingButtonText,
                                    isCompleted && homeStyles.payUOnboardingButtonText,
                                ]}>
                                {isCompleted ? 'Re Login' : 'Click To Onboard'}
                            </Text>
                            {/* <Text
                                style={[
                                    homeStyles.payUOnboardingButtonArrow,
                                    isCompleted && homeStyles.payUOnboardingButtonArrow,
                                ]}>
                                →
                            </Text> */}
                            <View style={homeStyles.quickPendingCountContainer}>
                                {/* <Text style={homeStyles.quickPendingCountText}>05</Text> */}
                                <View style={{ marginLeft: 3 }}>
                                    <DetailsIcon color='#4379EE' size={10} />
                                </View>
                            </View>
                        </View>
                    </View>
                </Pressable>
            </View>
        </View>
    );
};

export default PayUOnboarding;
