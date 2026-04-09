import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Image, Text, Platform } from 'react-native';
import { Colors, Fonts } from '../../theme/theme';
import { generatePlaceholderName } from '../../utils/generate';
import { AuthRepository } from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COMMON_APP_ROUTE_NAME } from '../../routes/CommonAppRoutes';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../store';
import { hideAlert, showAlertWithCallbacks } from '../../store/reducers/alertSlice';
import { ClearUserTokenUseCase } from '../../../domain/useCases/auth/userTokenStore/ClearUserToken.useCase';
import { ECApplicableRemoveUseCase } from '../../../domain/useCases/EliteCircle/ApplicableDataStore/ECApplicableRemove.useCase';
import { EliteCircleRepository } from '../../../infrastructure/repositories/EliteCircle/EliteCircle.repository';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQueryClient } from '@tanstack/react-query';
import { clearReactQueryCache } from '../../TanstackQueryPersist';
import { Hours24CheckRepository, HOURS_24_KEYS } from '../../../infrastructure/repositories/24HoursCheck/24HoursCheck.repositories';
import { ClearApiCallTimeUseCase } from '../../../domain/useCases/24HoursCheck/ClearApiCallTime.useCase';

const clearVirtualIDModalTimeUseCase = new ClearApiCallTimeUseCase(
  new Hours24CheckRepository(HOURS_24_KEYS.VirtualIDModal),
);

function CashWSHeader({ navigation }: any) {
    const authRepository = new AuthRepository();
    const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
    const [userDetails, setUserDetails] = useState<any>(null);
    const dispatch = useDispatch<AppDispatch>();
    const queryClient = useQueryClient();
    const clearUserTokenUseCase = new ClearUserTokenUseCase(new AuthRepository());
    const eCApplicableRemoveUseCase = new ECApplicableRemoveUseCase(new EliteCircleRepository());

    useEffect(() => {
        const userDetails = getUserDetailsUseCase.execute();
        setUserDetails(userDetails);
    }, []);

    const cashWsLogout = () => {
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Logout!',
                subHeaderText: 'Are you sure you want to logout?',
                confirmActionButtonText: 'Yes, Logout!',
                skipButtonText: 'No',
                allowSkip: true,
                iconName: 'alert',
                onConfirm: () => {
                    logoutApplication();
                },
                onSkip: () => {
                    dispatch(hideAlert());
                },
            }) as any,
        );
    };

    const logoutApplication = () => {
        // Clear React Query cache (both in-memory and persisted storage)
        clearReactQueryCache(queryClient);

        clearVirtualIDModalTimeUseCase.execute();
        const storeUserToken = clearUserTokenUseCase.execute();
        const storeEliteCircleApplicable = eCApplicableRemoveUseCase.execute();
        if (storeUserToken && storeEliteCircleApplicable) {
            dispatch(hideAlert());
            navigation.replace('AuthStack', {
                screen: COMMON_APP_ROUTE_NAME.SplashScreen,
            });
        }
    };

    return (
        <View>
            <Image source={require('../../assets/images/background.png')} style={{ height: 150, width: '100%', position: 'absolute', top: 0, left: 0, objectFit: 'fill', backgroundColor: '#D6F1FF', }} />

                <View style={{ paddingVertical: 18, paddingBottom: 10 }}>
                    <View style={{ ...stylesIn.StickyHeader }}>
                        <View style={{ ...stylesIn.dbHeadFung }}>
                            <View style={{ ...stylesIn.TitleNav }}>
                                <View>
                                    <View style={{ ...stylesIn.TitleView }}>
                                        <View style={stylesIn.avatar}>
                                            <Text style={{ color: Colors.full_white, fontSize: 15, fontFamily: Fonts.PoppinsSemiBold, lineHeight: 20, }}>
                                                {generatePlaceholderName(
                                                    userDetails && userDetails.userFullName,
                                                )}
                                            </Text>
                                        </View>

                                        <View style={{ marginLeft: 5, marginTop: -1 }}>
                                            <View style={stylesIn.avatarNameContainer}>
                                                <Text numberOfLines={1} style={{ ...stylesIn.Title }}>
                                                    {userDetails && userDetails.userFullName}{' '}
                                                </Text>
                                            </View>
                                            <View style={{ ...stylesIn.userIdArea }}>
                                                <Text style={{ ...stylesIn.SubTitle }}>
                                                    {userDetails && userDetails.userGroupCode} (
                                                    {userDetails && userDetails.userId})
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                                <Ionicons onPress={() => cashWsLogout()} name={'power'} size={28} color={Colors.color_red} />
                            </View>
                        </View>
                    </View>
            </View> 
        </View>
    );
}

const stylesIn = StyleSheet.create({
    menuIcon: {
        backgroundColor: Colors.full_white + '60',
        borderRadius: 10,
        padding: 4,
        marginLeft: 7,
        marginTop: 1,
        borderWidth: 2,
        borderColor: Colors.primary_shades_bg_5 + '80',
    },
    StickyHeader: {
        paddingHorizontal: 8,
        marginTop: Platform.OS === 'ios' ? -10 : 22,
        opacity: 1,
    },
    dbHeadFung: {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    TitleNav: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        width: '100%',
    },
    TitleView: {
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        flexDirection: 'row',
        width: 230,
        marginLeft: 10,
    },
    avatarNameContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: Colors.primary_shades_bg_5,
        borderWidth: 2,
        borderColor: Colors.full_white,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: Colors.full_white,
    },
    Title: {
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.primary_shades_bg_5,
        fontSize: 15,
        textTransform: 'capitalize',
    },
    SubTitle: {
        fontFamily: Fonts.RobotoMedium,
        color: Colors.color_dark_gray,
        fontSize: 12,
        lineHeight: 18,
    },
    userIdArea: {
        marginTop: 0,
    },
    dbHeadRightFung: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        flexDirection: 'row',
    },
    visitRun: {
        backgroundColor: Colors.full_white,
        width: 28,
        height: 28,
        borderRadius: 30,
        marginLeft: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    sandClock: {
        width: 25,
        height: 50,
        objectFit: 'contain',
    },
});

export default CashWSHeader;
