import React, { useRef } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import LottieView from 'lottie-react-native';
import CustomButton from '../../components/AllInputs/CustomButtons';
import { Colors, Fonts } from '../../theme/theme';
import { COMMON_APP_ROUTE_NAME } from '../../routes/CommonAppRoutes';

const { width } = Dimensions.get('window');

const SubmissionSuccess = ({ navigation }: { navigation: any }) => {
  const animationRef = useRef<LottieView>(null);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <LottieView
          ref={animationRef}
          source={require('../../assets/lotty/greenTick.json')}
          autoPlay
          loop={true}
          style={styles.lottie}
        />
        <Text style={styles.title}>Thanks for your feedback</Text>
        <Text style={styles.subtitle}>
          Your response has been submitted successfully.
        </Text>
        <CustomButton
          title="Back to Home"
          onPress={() => navigation.replace('DrawerStack', {
            screen: COMMON_APP_ROUTE_NAME.HomeScreen,
          })}
          radius={12}
          fontSize={14}
          paddingVertical={14}
          paddingHorizontal={14}
          type="Flat"
          useGradient={true}
          bgColor={Colors.primary_shades_bg_4}
          gradientColors={[Colors.GreenColor, Colors.color_dark_green]} isAPICall={false} disabled={false}        //  iconFamily="FontAwesome"
        // iconName="arrow-left"
        //  iconPosition="left" isAPICall={false} disabled={false}
        />
      </View>
    </View>
  );
};

export default SubmissionSuccess;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.full_white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  card: {
    width: '100%',
    maxWidth: width * 0.9,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    borderRadius: 16,
    backgroundColor: Colors.full_white,
    // borderWidth: 1,
    //borderColor: Colors.color_light_gray,
    // shadowColor: Colors.color_gray,
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 6,
    //elevation: 4,
    gap: 14,
  },
  lottie: {
    width: 180,
    height: 180,
  },
  title: {
    fontFamily: Fonts.PoppinsBold,
    fontSize: 18,
    color: Colors.textColor,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: Fonts.PoppinsRegular,
    fontSize: 13,
    color: Colors.color_medium_gray,
    textAlign: 'center',
    marginBottom: 6,
  },
});
