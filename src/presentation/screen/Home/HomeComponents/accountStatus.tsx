import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors, ShimmerColors } from '../../../theme/theme';
import { DetailsIcon } from '../../../components/svg/details';
import { IAccountStatusData } from '../../../../domain/repositories/IDashboardRepository';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { homeStyles } from '../HomeStyle/Home.Style';
const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

interface AccountStatusProps {
  accountStatus: IAccountStatusData;
  isLoading: boolean;
  navigation: any;
  userDetailsData: any;
}

const getAccountStatusColor = (status: string) => {
  return status.toLowerCase() === 'open'
    ? Colors.color_green
    : Colors.color_red;
};

const lockUnlockIcon = (status: string) => {
  return status.toLowerCase() === 'open'
    ? 'lock-open-outline'
    : 'lock-closed-outline';
};

export const AccountStatus: React.FC<AccountStatusProps> = ({
  accountStatus,
  isLoading,
  navigation,
  userDetailsData,
}) => {
  const handleDetailsPress = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.StatusDetails,
    });
  };

  const [isDealerGroup, setIsDealerGroup] = useState('');

  useEffect(() => {
    if (userDetailsData) {
      setIsDealerGroup(userDetailsData.userGroupCode);
    } else {
      setIsDealerGroup('');
    }
  }, [userDetailsData]);

  return (
    <>
      <View style={homeStyles.accountStatusContainer}>
        <View style={homeStyles.accountStatusLeftContainer}>
          {isLoading ? (
            <ActivityIndicator size="large" color={Colors.color_gray} />
          ) : (
            <Ionicons
              name={lockUnlockIcon(accountStatus?.AC_status || '')}
              size={25}
              color={getAccountStatusColor(accountStatus?.AC_status || '')}
            />
          )}
          <View style={homeStyles.accountStatusTextContainer}>
            <Text style={homeStyles.accountStatusLabelText}>
              Account Status:
            </Text>

            {isLoading ? (
              <ShimmerPlaceholder
                style={homeStyles.accountStatusShimmerIcon}
                shimmerColors={ShimmerColors}
              />
            ) : (
              <Text
                style={[
                  homeStyles.accountStatusValueText,
                  {
                    color: getAccountStatusColor(
                      accountStatus?.AC_status || '',
                    ),
                  },
                ]}>
                {accountStatus ? accountStatus.AC_status : '--'}
              </Text>
            )}
          </View>
        </View>
        {['DIST'].includes(isDealerGroup) && (
          <Pressable
            style={homeStyles.accountStatusDetailsContainer}
            onPress={handleDetailsPress}>
            <Text style={homeStyles.accountStatusDetailsText}>Details</Text>
            <DetailsIcon />
          </Pressable>
        )}
      </View>
      <View style={homeStyles.accountStatusSpacer}></View>
    </>
  );
};
