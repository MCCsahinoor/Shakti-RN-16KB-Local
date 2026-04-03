import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Platform,
    TouchableOpacity,
    Image,
    ScrollView,
} from 'react-native';
import { Colors, Fonts } from '../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { COMMON_APP_ROUTE_NAME } from '../../routes/CommonAppRoutes';
import CustomSwitchBoxElt from './Components/CustomSwitchBoxElt';
import LatestEvents from './Components/LatestEvents';
import MyPerformance from './Components/myPerformance';
import Polls from './Components/polls';
import { SafeAreaView } from 'react-native-safe-area-context';
import Leaderboard from './Components/leaderboard';



const EliteCircleForGold: React.FC<any> = ({ navigation, route }) => {

    const redirect = () => {
        if (navigation.canGoBack()) {
            navigation.goBack();
        } else {
            navigateToDashboard();
        }
    };

    const navigateToDashboard = async (): Promise<void> => {
        navigation.navigate('DrawerStack', {
            screen: COMMON_APP_ROUTE_NAME.HomeScreen,
        });
    };

    const [selectedSwitchValue, setSelectedSwitchValue] = useState('leaderboard');

    return (
        <View style={styles.container}>
            <View>
                <LinearGradient
                    useAngle={true}
                    angle={0}
                    locations={[0, 1]}
                    colors={['#231f20', '#414141']} >
                    <View
                        style={{ borderBottomLeftRadius: 8, borderBottomRightRadius: 8 }}>
                        <View style={{ position: 'absolute', alignSelf: 'center', opacity: 0.7 }}>
                            <View style={{ width: 200, borderRadius: 50, height: 40, margin: 'auto', backgroundColor: '#ffffff10' }} />
                        </View>
                        <View style={{ position: 'absolute', alignSelf: 'center', opacity: 0.5, }}>
                            <View style={{ width: 250, borderRadius: 50, height: 55, margin: 'auto', backgroundColor: '#ffffff10', }} />
                        </View>
                        <SafeAreaView>
                            <View style={{ ...styles.stickyHeader, marginTop: Platform.OS === 'android' ? 0 : -10, }}>
                                <View style={styles.dbHeadFung}>
                                    <View style={styles.titleNav}>
                                        <TouchableOpacity style={styles.menuButton} onPress={redirect}>
                                            <FontAwesome name="reply" size={20} color={'#fdb34095'} />
                                        </TouchableOpacity>
                                        <View style={styles.titleView}>
                                            <Text style={styles.title}>Elite-Club</Text>
                                        </View>
                                        <TouchableOpacity style={styles.homeButton} onPress={navigateToDashboard}>
                                            <FontAwesome name="home" size={18} color={Colors.full_white} />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        </SafeAreaView>
                    </View>
                </LinearGradient>
                <View style={styles.bottomGradientContainer}>
                    <LinearGradient
                        style={styles.bottomGradient}
                        locations={[0, 0.5, 1]}
                        useAngle={true}
                        angle={90}
                        colors={['#f2d57e10', '#fdb340', '#f2d57e10']}
                    />
                </View>
            </View>
            {/* <CustomSwitchBoxElt
                defaultTrue={false}
                onPress={(value) => {
                    setSelectedSwitchValue(value);
                }}
                boxheight={50}
                fontSize={12}
                disabled={false}
                options={[
                    { title: 'Leaderboard', value: 'leaderboard' },
                    { title: 'Latest Events', value: 'latestEvents' },
                    // { title: 'My Performance', value: 'myPerformance' },
                    // { title: 'POLLS', value: 'polls' },
                ]}
                selectedValue={selectedSwitchValue}
            /> */}
            <Image source={require('../../assets/images/eliteLogoE.png')} style={styles.logoImage} />

            <ScrollView>
                {selectedSwitchValue === 'latestEvents' && <LatestEvents />}
                {selectedSwitchValue === 'leaderboard' && <Leaderboard />}
                {selectedSwitchValue === 'myPerformance' && <MyPerformance />}
                {selectedSwitchValue === 'polls' && <Polls />}
            </ScrollView>
        </View>
    )
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#231f20',
    },
    eliteCircleCornerContainer: {
        backgroundColor: '#231f20',
        borderRadius: 8,
        padding: 10,
        height: 200,
        margin: 30
    },
    logoImage: {
        width: 150,
        height: 150,
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: [{ translateX: -75 }, { translateY: -75 }],
        objectFit: 'contain',
        opacity: 0.2,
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
    title: {
        fontFamily: Fonts.PoppinsSemiBold,
        color: '#fdb340',
        fontSize: 16,
    },
    menuButton: {
        padding: 10,
        borderRadius: 8,
        backgroundColor: '#f2d57e20',
    },
    homeButton: {
        marginHorizontal: 5,
        backgroundColor: '#f2d57e20',
        borderRadius: 5,
        padding: 8,
    },
    bottomGradientContainer: {
        borderBottomLeftRadius: 8,
        borderBottomRightRadius: 8
    },
    bottomGradient: {
        width: '100%',
        height: 2,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
});

export default EliteCircleForGold;
