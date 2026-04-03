import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CustomPageHeader from '../../components/Header/CustomPageHeader';
import CustomFabButton from '../../components/AllInputs/CustomFabButton';
import {COMMON_APP_ROUTE_NAME} from '../../routes/CommonAppRoutes';
import CustomFilters, {IFilterItem} from '../../components/CustomFilters';
import CustomInputField from '../../components/AllInputs/CustomInputField';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {RootState} from '../../store/rootReducer';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../store';
import {toggleFilter} from '../../store/reducers/filterSlice';
import {Colors} from '../../theme/theme';
import CustomButton from '../../components/AllInputs/CustomButtons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import CustomCards from '../../components/CustomCards';
// import Icon from "react-native-vector-icons/Feather";
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {ProspectiveSiteRepository} from '../../../infrastructure/repositories/ProspectiveSite/prospectiveSiteRepository';
import {GetProspectiveSiteUseCase} from '../../../domain/useCases/ProspectSite/ProspectSite.usecase';
import {ProspectProps} from '../../../domain/entities/ProspectSite/prospectData';
import React from 'react';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';
import AddressListShimmer from '../AccountsWithBerger/Components/DeliveryLocation/AddressListShimmer';
import {AuthRepository} from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {SubDealerKycRepository} from '../../../infrastructure/repositories/SubDealerKyc/subDealerKycRepository';
import {StateListUseCase} from '../../../domain/useCases/SubDealerKyc/StateListUseCase';
import {useFocusEffect} from '@react-navigation/native';
import NoDataFound from '../../components/NoDataFound';

const ProspectSiteList = ({navigation, route}: any) => {
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(true);
  const [prospectSiteList, setProspectSiteList] = useState<ProspectProps[]>([]);

  const procpectiveSiteRepository = new ProspectiveSiteRepository();
  const ApprovalContratorUseCase = new GetProspectiveSiteUseCase(
    procpectiveSiteRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [isApiCall, setIsApiCall] = useState(false);
  const subDealerKycRepository = new SubDealerKycRepository();
  const stateListUseCase = new StateListUseCase(subDealerKycRepository);
  const [stateList, setStateList] = useState<any>([]);
  const [keyword, setKeyword] = useState('');

  const goToDetailsScreen = (item?: any | null) => {
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.ProspectSiteDetails,
      params: {
        prospectItem: item ? item : null,
      },
    });
  };

  const handleSearch = () => {
    fetchProspectSite();
  };

  const filterItems: IFilterItem[] = useMemo(
    () => [
      {
        id: 'keyword',
        width: 'full',
        component: (
          <CustomInputField
            requiredStar={false}
            isFloatingLabel={false}
            label="Keyword"
            value={keyword}
            onChangeText={setKeyword}
          />
        ),
      },
    ],
    [],
  );

  const actionButtons = (
    <>
      <CustomButton
        title="Search"
        onPress={() => handleSearch()}
        paddingVertical={8}
        paddingHorizontal={16}
        fontSize={14}
        disabled={false}
        isAPICall={false}
        radius={8}
        type="Flat"
        bgColor={Colors.primary_shades_bg_5}
        useGradient={true}
        gradientColors={[
          Colors.primary_shades_bg_2,
          Colors.primary_shades_bg_5,
        ]}
        iconName="search"
        iconFamily="FontAwesome"
        iconPosition="left"
      />
    </>
  );

  const fetchProspectSite = async () => {
    try {
      setIsLoading(true);
      const ProspectiveSiteData = await ApprovalContratorUseCase.execute({
        searchKey: keyword,
      });
      const siteData = ProspectiveSiteData.data;
      setProspectSiteList(siteData);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchProspectSite();
      fetchSubDealerKycList();
    }, []),
  );

  const fetchSubDealerKycList = async () => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      const SubDealerKycData = await stateListUseCase.execute();
      const SubKYC = SubDealerKycData.data;
      setStateList(SubKYC);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStateNameFromCode = (code: string): string => {
    const state = stateList.find((item: any) => item.state_code === code);
    return state?.state_name || '';
  };

  const getBadgeColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'converted':
        return Colors.color_medium_green;
      case 'new':
        return Colors.primary_shades_bg_1;
      case 'lost':
        return Colors.color_Soft_red;
      default:
        return Colors.secondary_tint_bg_4;
    }
  };

  return (
    <View style={{flex: 1}}>
      <CustomPageHeader
        headerTitle={'Prospect Site'}
        navigation={navigation}
        height={100}
      />
      <CustomFilters
        filterItems={filterItems}
        showLocalSearch={false}
        disableLocalSearch={true}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        actionButtons={actionButtons}
        title="Search Filters"
      />
      {isLoading ? (
        <View style={styles.shimmerWrapper}>
          <CustomShimmerEffect
            count={3}
            customComponent={<AddressListShimmer />}
            height={80}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : prospectSiteList.length === 0 ? (
        <View style={{flex: 1, alignItems: 'center', marginTop: 100}}>
          <NoDataFound isApiCall={true} />
        </View>
      ) : (
        <ScrollView
          style={styles.container}
          contentContainerStyle={{paddingBottom: 32}}>
          {prospectSiteList.map((item, index) => (
            <React.Fragment key={index}>
              <TouchableOpacity onPress={() => goToDetailsScreen(item)}>
                <View style={{marginBottom: 15}}>
                  <CustomCards>
                    <LinearGradient
                      colors={[
                        Colors.primary_shades_bg_3,
                        Colors.primary_shades_bg_5,
                      ]}
                      start={{x: 0, y: 0}}
                      end={{x: 1, y: 0}}
                      style={styles.gradientContainer}>
                      <View style={styles.header}>
                        <View style={styles.titleContainer}>
                          <FontAwesome5
                            name="building"
                            size={18}
                            color={Colors.full_white}
                            style={styles.headerIcon}
                          />
                          <Text style={styles.name}>{item.plDisplayId}</Text>
                        </View>
                        <View style={styles.headerRight}>
                          <View
                            style={[
                              styles.statusBadge,
                              {
                                backgroundColor: getBadgeColor(item.plStatus),
                              },
                            ]}>
                            <View style={[styles.statusDot]} />
                            <Text style={[styles.statusText]}>
                              {item.plStatus}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </LinearGradient>
                    <View style={styles.content}>
                      <View style={styles.infoRow}>
                        <View style={styles.infoItem}>
                          <View style={styles.labelContainer}>
                            <Icon
                              name="location-outline"
                              size={16}
                              color={Colors.primary_shades_bg_7}
                              style={styles.icon}
                            />
                            <Text style={styles.label}>Address:</Text>
                          </View>
                          <Text style={styles.value}>{item.plAddress}</Text>
                        </View>
                      </View>
                      <View style={styles.infoRow}>
                        <View style={styles.infoItem}>
                          <View style={styles.labelContainer}>
                            <Icon
                              name="business-outline"
                              size={16}
                              color={Colors.primary_shades_bg_7}
                              style={styles.icon}
                            />
                            <Text style={styles.label}>City:</Text>
                          </View>
                          <Text style={styles.value}>{item.plTown}</Text>
                        </View>

                        <View style={styles.infoItem}>
                          <View style={styles.labelContainer}>
                            <Icon
                              name="map-outline"
                              size={16}
                              color={Colors.primary_shades_bg_7}
                              style={styles.icon}
                            />
                            <Text style={styles.label}>Pincode:</Text>
                          </View>
                          <Text style={styles.value}>{item.plPin}</Text>
                        </View>
                      </View>
                      <View style={styles.infoRow}>
                        <View style={styles.infoItem}>
                          <View style={styles.labelContainer}>
                            <Icon
                              name="mail-outline"
                              size={16}
                              color={Colors.primary_shades_bg_7}
                              style={styles.icon}
                            />
                            <Text style={styles.label}>State:</Text>
                          </View>
                          <Text style={styles.value}>
                            {getStateNameFromCode(item.plState)}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </CustomCards>
                </View>
              </TouchableOpacity>
            </React.Fragment>
          ))}
        </ScrollView>
      )}

      <CustomFabButton onPress={() => goToDetailsScreen(null)} name="plus" />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    marginHorizontal: 12,
    shadowRadius: 5,
    shadowOffset: {width: 0, height: 2},
    elevation: 3,
    marginTop: 5,
  },

  depot: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 4,
    marginLeft: 6,
  },

  container: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
    padding: 16,
  },
  gradientContainer: {
    borderRadius: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerIcon: {
    marginRight: 12,
    opacity: 0.85,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.full_white,
    flex: 1,
  },
  deleteButton: {
    padding: 8,
  },
  content: {
    padding: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 12,
  },
  infoItem: {
    flex: 1,
    flexDirection: 'row',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.color_dark_gray,
  },
  value: {
    fontSize: 12,
    color: Colors.textColor,
    marginLeft: 10,
    marginTop: 1.5,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: Colors.primary_tints_bg_10,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusIcon: {
    marginRight: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    color: Colors.primary_tints_bg_10,
    marginRight: 5,
  },
  cardSeparator: {
    height: 8,
    backgroundColor: 'transparent',
  },
  shimmerWrapper: {
    marginHorizontal: 14,
    marginTop: 10,
  },
  premiumDeleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.RedColor + '50',
    backgroundColor: Colors.primary_tints_bg_10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.12,
    shadowRadius: 4,
    marginLeft: 8,
  },
});

export default ProspectSiteList;
