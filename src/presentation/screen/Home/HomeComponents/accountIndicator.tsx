import React, {useEffect} from 'react';
import {View, Text, useWindowDimensions, ActivityIndicator} from 'react-native';
import {
  Canvas,
  Fill,
  Image,
  BackdropBlur,
  useImage,
} from '@shopify/react-native-skia';
import {UpperCircuit} from '../../../components/svg/upperCircuit';
import {DownCircuit} from '../../../components/svg/downCircuit';
import {Wallet} from '../../../components/svg/wallet';
import {IAccountStatusData} from '../../../../domain/repositories/IDashboardRepository';
import AccountIndicatorLoader from './loader/AccountIndicatorLoader';
import {homeStyles} from '../HomeStyle/Home.Style';

interface AccountIndicatorProps {
  accountStatus: IAccountStatusData;
  isLoading: boolean;
}

export const AccountIndicator: React.FC<AccountIndicatorProps> = ({
  accountStatus,
  isLoading,
}) => {
  const image = useImage(require('../../../assets/images/blueImg.png'));
  const {width: screenWidth, height: screenHeight} = useWindowDimensions();

  // Detect if device is a tablet
  const isTablet = Math.min(screenWidth, screenHeight) >= 600;

  // Calculate box width and height based on device type
  const horizontalPadding = 30; // Container padding
  const gapBetweenBoxes = 20; // Total gap between 3 boxes
  const boxWidth = (screenWidth - horizontalPadding - gapBetweenBoxes) / 3;

  // For tablets: reduce height to 50% of width, for mobile: keep square (height = width)
  const boxHeight = isTablet ? boxWidth * 0.5 : boxWidth;

  return (
    <View style={homeStyles.accountIndicatorCanvasContainer}>
      {isLoading ? (
        <AccountIndicatorLoader />
      ) : (
        <>
          <View
            style={{
              ...homeStyles.accountIndicatorBoxContainer,
              width: boxWidth,
              height: boxHeight,
            }}>
            <Canvas
              style={{
                ...homeStyles.accountIndicatorCanvas,
                width: boxWidth,
                height: boxHeight,
              }}>
              <Image
                image={image}
                x={0}
                y={0}
                width={boxWidth}
                height={boxHeight}
                fit="cover"
              />
              <BackdropBlur
                blur={10}
                clip={{x: 0, y: 0, width: boxWidth, height: boxHeight}}>
                <Fill color="rgba(255, 255, 255, 0.3)" />
              </BackdropBlur>
            </Canvas>
            <View style={homeStyles.accountIndicatorContentContainer}>
              <View
                style={[
                  homeStyles.accountIndicatorIconContainer,
                  homeStyles.accountIndicatorGreenShadow,
                ]}>
                <UpperCircuit />
              </View>
              <Text
                style={[
                  homeStyles.accountIndicatorLabelText,
                  homeStyles.accountIndicatorGreenText,
                ]}>
                Credit Limit
              </Text>
              <Text
                style={[
                  homeStyles.accountIndicatorValueText,
                  homeStyles.accountIndicatorGreenText,
                ]}>
                ₹ {accountStatus ? accountStatus.Credit_limit : '0'}
              </Text>
            </View>
          </View>
          <View
            style={{
              ...homeStyles.accountIndicatorBoxContainer,
              width: boxWidth,
              height: boxHeight,
            }}>
            <Canvas
              style={{
                ...homeStyles.accountIndicatorCanvas,
                width: boxWidth,
                height: boxHeight,
              }}>
              <Image
                image={image}
                x={0}
                y={0}
                width={boxWidth}
                height={boxHeight}
                fit="cover"
              />
              <BackdropBlur
                blur={10}
                clip={{x: 0, y: 0, width: boxWidth, height: boxHeight}}>
                <Fill color="rgba(255, 255, 255, 0.3)" />
              </BackdropBlur>
            </Canvas>
            <View style={homeStyles.accountIndicatorContentContainer}>
              <View
                style={[
                  homeStyles.accountIndicatorIconContainer,
                  homeStyles.accountIndicatorRedShadow,
                ]}>
                <DownCircuit />
              </View>
              <Text
                style={[
                  homeStyles.accountIndicatorLabelText,
                  homeStyles.accountIndicatorRedText,
                ]}>
                OS
              </Text>
              <Text
                style={[
                  homeStyles.accountIndicatorValueText,
                  homeStyles.accountIndicatorRedText,
                ]}>
                ₹ {accountStatus ? accountStatus.Os : '0'}
              </Text>
            </View>
          </View>
          <View
            style={{
              ...homeStyles.accountIndicatorBoxContainer,
              width: boxWidth,
              height: boxHeight,
            }}>
            <Canvas
              style={{
                ...homeStyles.accountIndicatorCanvas,
                width: boxWidth,
                height: boxHeight,
              }}>
              <Image
                image={image}
                x={0}
                y={0}
                width={boxWidth}
                height={boxHeight}
                fit="cover"
              />
              <BackdropBlur
                blur={10}
                clip={{x: 0, y: 0, width: boxWidth, height: boxHeight}}>
                <Fill color="rgba(255, 255, 255, 0.3)" />
              </BackdropBlur>
            </Canvas>
            <View style={homeStyles.accountIndicatorContentContainer}>
              <View
                style={[
                  homeStyles.accountIndicatorIconContainer,
                  homeStyles.accountIndicatorBlueShadow,
                ]}>
                <Wallet />
              </View>
              <Text
                style={[
                  homeStyles.accountIndicatorLabelText,
                  homeStyles.accountIndicatorBlueText,
                ]}>
                Available Balance
              </Text>
              <Text
                style={[
                  homeStyles.accountIndicatorValueText,
                  homeStyles.accountIndicatorBlueText,
                ]}>
                ₹ {accountStatus ? accountStatus.Available_balance : '0'}
              </Text>
            </View>
          </View>
        </>
      )}
    </View>
  );
};

export default AccountIndicator;
