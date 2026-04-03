import React, {useMemo, useState} from 'react';
import {View, Text, Pressable, TouchableOpacity} from 'react-native';
import {Colors, Fonts} from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';
import SectionHeader from '../../../components/Header/SectionHeader';
import {DetailsIcon} from '../../../components/svg/details';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {useEliteCircle} from '../../../context/EliteCircleContext';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import CustomSwitchBox from '../../../components/AllInputs/CustomSwitchBox';
import {RootState} from '../../../store/rootReducer';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../store';
import {toggleFilter} from '../../../store/reducers/filterSlice';
import {homeStyles} from '../HomeStyle/Home.Style';
import {isRetailerUserGroup} from '../../../utils/userGroupUtils';

export const QuickPendingActions: React.FC<any> = ({
  navigation,
  userDetailsData,
}) => {
  const {eCApplicableGoldOrNot} = useEliteCircle();
  const [isLoading, setIsLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('new');
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch<AppDispatch>();

  const ConsumerSampleList = () => {
    navigation.navigate('DrawerStack', {
      screen: COMMON_APP_ROUTE_NAME.ConsumerSamplingList,
    });
  };

  const premierRetailContractor = () => {
    navigation.navigate('DrawerStack', {
      screen: COMMON_APP_ROUTE_NAME.PremierRetailContractor,
    });
  };

  const executiveAttendanceApproval = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.ExecutiveAttendanceApproval,
    });
  };

  const contractorApproval = () => {
    navigation.navigate('DrawerStack', {
      screen: COMMON_APP_ROUTE_NAME.ContractorApproval,
    });
  };

  return (
    <View>
      <SectionHeader title="Quick pending action" />

      <View style={homeStyles.quickPendingContainer}>
        <CustomCards>
          <View style={homeStyles.quickPendingCardContent}>
            <Pressable
              onPress={() => ConsumerSampleList()}
              style={homeStyles.quickPendingActionItem}>
              <Text style={homeStyles.quickPendingActionText}>
                Consumer Sampling
              </Text>
              <View style={homeStyles.quickPendingCountContainer}>
                {/* <Text style={homeStyles.quickPendingCountText}>05</Text> */}
                <DetailsIcon color={Colors.primary_shades_bg_3} />
              </View>
            </Pressable>

            <Pressable
              onPress={() => premierRetailContractor()}
              style={homeStyles.quickPendingActionItem}>
              <Text style={homeStyles.quickPendingActionText}>
                Premier Retail Contractor
              </Text>
              <View style={homeStyles.quickPendingCountContainer}>
                {/* <Text style={homeStyles.quickPendingCountText}>05</Text> */}
                <DetailsIcon color={Colors.primary_shades_bg_3} />
              </View>
            </Pressable>

            <Pressable
              onPress={() => contractorApproval()}
              style={homeStyles.quickPendingActionItem}>
              <Text style={homeStyles.quickPendingActionText}>
                Contractor Approval
              </Text>
              <View style={homeStyles.quickPendingCountContainer}>
                {/* <Text style={homeStyles.quickPendingCountText}>05</Text> */}
                <DetailsIcon color={Colors.primary_shades_bg_3} />
              </View>
            </Pressable>

            {/* {eCApplicableGoldOrNot && ( */}
            {!isRetailerUserGroup(userDetailsData?.userGroupCode) && (
              <>
                <Pressable
                  onPress={() => executiveAttendanceApproval()}
                  style={[
                    homeStyles.quickPendingActionItem,
                    homeStyles.quickPendingActionItemNoMargin,
                  ]}>
                  <Text style={homeStyles.quickPendingActionText}>
                    Executive Attendance Approval
                  </Text>
                  <View style={homeStyles.quickPendingCountContainer}>
                    <DetailsIcon color={Colors.primary_shades_bg_3} />
                  </View>
                </Pressable>
              </>
            )}

            {/* )} */}
          </View>
        </CustomCards>
      </View>
    </View>
  );
};

export default QuickPendingActions;
