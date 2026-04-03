import React from 'react';
import {View, Text, useWindowDimensions} from 'react-native';
import DeviceInfo from 'react-native-device-info';
import {Colors, Fonts} from '../../../theme/theme';
import {Check} from '../../../components/svg/check';
import {Bar} from '../../../components/svg/bar';
import {IAccountStatusData} from '../../../../domain/repositories/IDashboardRepository';
import {AccountTwoIndicatorLoader} from './loader/AccountIndicatorLoader';
import {homeStyles} from '../HomeStyle/Home.Style';
import {isRetailerUserGroup} from '../../../utils/userGroupUtils';

interface AccountStatusProps {
  accountStatus: IAccountStatusData;
  isLoading: boolean;
  userDetailsData: any;
}

export const AccountTwoIndicator: React.FC<AccountStatusProps> = ({
  accountStatus,
  isLoading,
  userDetailsData,
}) => {
  const isTablet = DeviceInfo.isTablet();
  const {width: screenWidth, height: screenHeight} = useWindowDimensions();

  // Detect if device is a tablet in landscape mode
  const isTabletDevice = Math.min(screenWidth, screenHeight) >= 600;
  const isLandscape = screenWidth > screenHeight;
  const isTabletLandscape = isTabletDevice && isLandscape;

  // Calculate card width based on device and orientation
  const cardWidth = isTabletLandscape
    ? screenWidth / 2 - 25 // Full width with proper spacing in landscape
    : screenWidth / 2 - 20; // Original width for mobile and tablet portrait

  return (
    <View
      style={[
        {
          marginTop: isRetailerUserGroup(userDetailsData?.userGroupCode)
            ? 20
            : isTablet
            ? isLandscape
              ? 160
              : 90
            : 70,
        },
        homeStyles.accountTwoIndicatorContainer,
      ]}>
      {isLoading ? (
        <AccountTwoIndicatorLoader />
      ) : (
        <>
          <View
            style={[homeStyles.accountTwoIndicatorCard, {width: cardWidth}]}>
            <View style={homeStyles.accountTwoIndicatorIconContainer}>
              <Check />
            </View>
            <View>
              <Text
                className="text-large font-medium"
                style={homeStyles.accountTwoIndicatorCardHeader}>
                Chq(s) In Hand
              </Text>
              <Text
                className="text-large font-medium"
                style={homeStyles.accountTwoIndicatorCardAmount}>
                ₹ {accountStatus ? accountStatus.Cheques_in_hand : '0'}
              </Text>
            </View>
          </View>
          <View
            style={[homeStyles.accountTwoIndicatorCard, {width: cardWidth}]}>
            <View style={homeStyles.accountTwoIndicatorIconContainer}>
              <Bar />
            </View>
            <View>
              <Text
                className="text-large font-medium"
                style={homeStyles.accountTwoIndicatorCardHeader}>
                CEI %
              </Text>
              <Text
                className="text-large font-medium"
                style={homeStyles.accountTwoIndicatorCardAmount}>
                ₹ {accountStatus ? accountStatus.Cei : '0'}
              </Text>
            </View>
          </View>
        </>
      )}
    </View>
  );
};
