import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Colors, Fonts } from '../theme/theme';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import { GetMenuStoreDataUseCase } from '../../domain/useCases/UserApplicableMenu/getMenuStoreData.useCase';
import { UserApplicableMenu } from '../../infrastructure/repositories/UserApplicableMenu/UserApplicableMenu';
import DrawerMenuUserInfo from './DrawerMenuUserInfo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COMMON_APP_ROUTE_NAME } from '../routes/CommonAppRoutes';
import { ClearUserTokenUseCase } from '../../domain/useCases/auth/userTokenStore/ClearUserToken.useCase';
import { AuthRepository } from '../../infrastructure/repositories/AuthRepository/AuthRepository';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store';
import { hideAlert, showAlertWithCallbacks } from '../store/reducers/alertSlice';
import { ECApplicableRemoveUseCase } from '../../domain/useCases/EliteCircle/ApplicableDataStore/ECApplicableRemove.useCase';
import { EliteCircleRepository } from '../../infrastructure/repositories/EliteCircle/EliteCircle.repository';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DeviceInformation } from '../../infrastructure/repositories/deviceInfo/DeviceInfo';
import { DeviceInfo } from '../../domain/repositories/IdeviceInfoRepository';
import { GetStoredDeviceInfoUseCase } from '../../domain/useCases/DeviceInfo/GetStoredDeviceInfoUseCase';
import { useQueryClient } from '@tanstack/react-query';
import { clearReactQueryCache } from '../TanstackQueryPersist';
import { Hours24CheckRepository, HOURS_24_KEYS } from '../../infrastructure/repositories/24HoursCheck/24HoursCheck.repositories';
import { ClearApiCallTimeUseCase } from '../../domain/useCases/24HoursCheck/ClearApiCallTime.useCase';

const clearUserTokenUseCase = new ClearUserTokenUseCase(new AuthRepository());
const clearVirtualIDModalTimeUseCase = new ClearApiCallTimeUseCase(
  new Hours24CheckRepository(HOURS_24_KEYS.VirtualIDModal),
);
const eCApplicableRemoveUseCase = new ECApplicableRemoveUseCase(
  new EliteCircleRepository(),
);

interface MenuItemDto {
  mm_menu_code: number;
  mm_menu_name: string | null;
  mm_menu_icon: string;
  mm_web_form_link: string | null;
  mm_web_yn: string;
  mm_menu_link: string;
  mm_menu_icon_app: string;
  sub_child_menu: MenuItemDto[] | null;
}
interface MenuGroupDto {
  child_menu: MenuItemDto[];
  child_group: MenuGroupDto[];
  mm_grp_id: number;
  mm_grp_name: string;
  mm_menu_img_path: string;
}

const NestedDrawerMenu = ({ navigation }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const queryClient = useQueryClient();
  const [userApplicableMenuList, setUserApplicableMenuList] = useState<
    MenuGroupDto[]
  >([]);
  const [expandedMenuId, setExpandedMenuId] = useState<number | null>(null);
  const userApplicableMenu = new UserApplicableMenu();
  const getMenuStoreDataUseCase = new GetMenuStoreDataUseCase(
    userApplicableMenu,
  );
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo | null>(null);
  const deviceInfoRepository = new DeviceInformation();
  const getStoredDeviceInfoUseCase = new GetStoredDeviceInfoUseCase(
    deviceInfoRepository,
  );

  useEffect(() => {
    const initializeDeviceInfo = async () => {
      const updatedInfo = await getStoredDeviceInfoUseCase.execute();
      setDeviceInfo(updatedInfo);
    };
    initializeDeviceInfo();
  }, []);

  useEffect(() => {
    const menuStoreData = getMenuStoreDataUseCase.execute();
    if (
      menuStoreData &&
      menuStoreData.userMenu &&
      menuStoreData.userMenu.length > 0
    ) {
      setUserApplicableMenuList(menuStoreData.userMenu);
    }
  }, []);

  const handleMenuPress = (menuId: number) => {
    setExpandedMenuId(expandedMenuId === menuId ? null : menuId);
  };

  const handleLogout = () => {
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
      navigation && navigation.closeDrawer();
      navigation.replace('AuthStack', {
        screen: COMMON_APP_ROUTE_NAME.SplashScreen,
      });
    }
  };

  return (
    <React.Fragment>
      <SafeAreaView edges={['bottom']} style={styles.nestedDrawer}>
        <View>
          <DrawerMenuUserInfo navigation={navigation} />
        </View>
        <ScrollView nestedScrollEnabled style={styles.nestedDrawerMenu}>
          <View style={styles.scrollContent}>
            <View style={styles.menuContainer}>
              {/* Dynamic Menu Items */}
              {userApplicableMenuList.map((item: MenuGroupDto) => (
                <DynamicMenuItem
                  key={item.mm_grp_id}
                  item={item}
                  isExpanded={expandedMenuId === item.mm_grp_id}
                  onPress={() => handleMenuPress(item.mm_grp_id)}
                />
              ))}

              {/* Static UI Screen Menu Start*/}
              {/* <StaticMenuItem
                title="Redeem Reward"
                iconName="gift-outline"
                routeName={COMMON_APP_ROUTE_NAME.RedeemReward}
              />  */}
              {/* Static UI Screen Menu End*/}
            </View>
          </View>
        </ScrollView>
        <SafeAreaView edges={['bottom']} style={styles.footerWrapper}>
          <View style={styles.divider} />
          <View style={styles.footerContainer}>
            <View style={styles.versionContainer}>
              <Text style={styles.versionText}>Version:</Text>
              <Text style={styles.versionTextVersion}>
                {deviceInfo?.version || '0.0.000'}
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleLogout}
              style={styles.logoutContent}>
              <View style={[styles.iconContainer, styles.logoutIconContainer]}>
                <FontAwesome
                  name="sign-out"
                  size={16}
                  color={Colors.RedColor}
                />
              </View>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </SafeAreaView>
    </React.Fragment>
  );
};

const DynamicMenuItem = ({
  item,
  isExpanded,
  onPress,
}: {
  item: MenuGroupDto;
  isExpanded: boolean;
  onPress: () => void;
}) => {
  const navigation = useNavigation<any>();
  const [imageError, setImageError] = useState(false);
  const [expandedChildGroupId, setExpandedChildGroupId] = useState<
    number | null
  >(null);

  const hasChildMenu = item.child_menu && item.child_menu.length > 0;
  const hasChildGroup = item.child_group && item.child_group.length > 0;

  const handleChildPress = (childItem: MenuItemDto, parentMenuName: string) => {
    console.log('childItem', childItem);
    console.log('parentMenuName', parentMenuName);
    if (childItem.mm_menu_link) {
      navigation.navigate('DrawerStack', {
        screen: childItem.mm_menu_link,
      });
    } else {
      navigation.navigate('DrawerStack', {
        screen: COMMON_APP_ROUTE_NAME.HomeScreen,
      });
    }
  };

  const handleChildGroupToggle = (groupId: number) => {
    setExpandedChildGroupId(prevId => (prevId === groupId ? null : groupId));
  };

  return (
    <View style={styles.menuGroup}>
      <TouchableOpacity
        onPress={onPress}
        style={[styles.menuHeader, isExpanded && styles.menuHeaderActive]}>
        <View style={styles.menuHeaderContent}>
          <View style={styles.iconContainer}>
            {item.mm_menu_img_path && !imageError ? (
              <Image
                source={{ uri: item.mm_menu_img_path }}
                style={styles.menuImage}
                resizeMode="contain"
                onError={() => setImageError(true)}
              />
            ) : (
              <Ionicons
                name="folder-outline"
                size={18}
                color={
                  isExpanded ? Colors.primary_shades_bg_5 : Colors.textColor
                }
              />
            )}
          </View>
          <Text
            style={[styles.menuTitle, isExpanded && styles.menuTitleActive]}>
            {item.mm_grp_name}
          </Text>
        </View>
        {(hasChildMenu || hasChildGroup) && (
          <FontAwesome
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={12}
            color={isExpanded ? Colors.primary_shades_bg_5 : Colors.textColor}
          />
        )}
      </TouchableOpacity>
      {isExpanded && (hasChildMenu || hasChildGroup) && (
        <View style={styles.childContentWrapper}>
          {hasChildMenu && (
            <ChildMenuItems
              menuItems={item.child_menu}
              parentMenuName={item.mm_grp_name}
              onPress={handleChildPress}
            />
          )}
          {hasChildGroup && (
            <View style={styles.childGroupContainer}>
              {item.child_group.map(childGroup => (
                <ChildGroupItem
                  key={`${item.mm_grp_id}-${childGroup.mm_grp_id}`}
                  group={childGroup}
                  parentMenuName={item.mm_grp_name}
                  onChildPress={handleChildPress}
                  parentGroupId={item.mm_grp_id}
                  isExpanded={expandedChildGroupId === childGroup.mm_grp_id}
                  onToggle={() => handleChildGroupToggle(childGroup.mm_grp_id)}
                />
              ))}
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const ChildGroupItem = ({
  group,
  parentMenuName,
  onChildPress,
  parentGroupId,
  isExpanded,
  onToggle,
}: {
  group: MenuGroupDto;
  parentMenuName: string;
  onChildPress: (childItem: MenuItemDto, parentMenuName: string) => void;
  parentGroupId: number;
  isExpanded: boolean;
  onToggle: () => void;
}) => {
  const [imageError, setImageError] = useState(false);
  const [expandedNestedGroupId, setExpandedNestedGroupId] = useState<
    number | null
  >(null);

  const hasChildMenu = group.child_menu && group.child_menu.length > 0;
  const hasChildGroup = group.child_group && group.child_group.length > 0;

  const handleNestedGroupToggle = (groupId: number) => {
    setExpandedNestedGroupId(prevId => (prevId === groupId ? null : groupId));
  };

  return (
    <View
      style={[
        styles.childGroupWrapper,
        isExpanded && styles.childGroupWrapperActive,
      ]}>
      <TouchableOpacity
        onPress={onToggle}
        style={[
          styles.childGroupHeader,
          isExpanded && styles.childGroupHeaderActive,
        ]}>
        <View style={styles.childGroupHeaderContent}>
          <View style={styles.childGroupIconContainer}>
            {group.mm_menu_img_path && !imageError ? (
              <Image
                source={{ uri: group.mm_menu_img_path }}
                style={styles.childGroupImage}
                resizeMode="contain"
                onError={() => setImageError(true)}
              />
            ) : (
              <Ionicons
                name="albums-outline"
                size={14}
                color={
                  isExpanded ? Colors.primary_shades_bg_3 : Colors.textColor
                }
              />
            )}
          </View>
          <View style={styles.childGroupTitleWrapper}>
            <Text
              style={[
                styles.childGroupTitle,
                isExpanded && styles.childGroupTitleActive,
              ]}>
              {group.mm_grp_name}
            </Text>
          </View>
        </View>
        {(hasChildMenu || hasChildGroup) && (
          <View style={styles.childGroupArrow}>
            <Ionicons
              name={isExpanded ? 'chevron-up' : 'chevron-down'}
              size={14}
              color={
                isExpanded
                  ? Colors.primary_shades_bg_5
                  : Colors.primary_shades_bg_4
              }
            />
          </View>
        )}
      </TouchableOpacity>
      {isExpanded && (
        <View style={styles.childGroupContent}>
          {hasChildMenu && (
            <View style={styles.childMenuWrapper}>
              <ChildMenuItems
                menuItems={group.child_menu}
                parentMenuName={group.mm_grp_name || parentMenuName}
                onPress={onChildPress}
              />
            </View>
          )}
          {hasChildGroup && (
            <View style={styles.childGroupNestedContainer}>
              {group.child_group.map(childGroup => (
                <ChildGroupItem
                  key={`${parentGroupId}-${group.mm_grp_id}-${childGroup.mm_grp_id}`}
                  group={childGroup}
                  parentMenuName={group.mm_grp_name}
                  onChildPress={onChildPress}
                  parentGroupId={group.mm_grp_id}
                  isExpanded={expandedNestedGroupId === childGroup.mm_grp_id}
                  onToggle={() => handleNestedGroupToggle(childGroup.mm_grp_id)}
                />
              ))}
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const ChildMenuItems = ({
  menuItems,
  parentMenuName,
  onPress,
}: {
  menuItems: MenuItemDto[];
  parentMenuName: string;
  onPress: (childItem: MenuItemDto, parentMenuName: string) => void;
}) => {
  const filteredMenuItems = menuItems.filter(childItem => {
    const menuName = childItem.mm_menu_name ?? '';
    return menuName.trim().length > 0;
  });

  if (filteredMenuItems.length === 0) {
    return null;
  }

  return (
    <View style={styles.childMenuList}>
      {filteredMenuItems.map((childItem: MenuItemDto) => (
        <TouchableOpacity
          key={childItem.mm_menu_code}
          onPress={() => onPress(childItem, parentMenuName)}
          style={styles.childMenuItem}>
          <View style={styles.childMenuContent}>
            <View style={styles.childIconContainer}>
              <Ionicons
                name={childItem.mm_menu_icon_app || 'folder-open-outline'}
                size={14}
                color={Colors.primary_shades_bg_5}
              />
            </View>
            <Text style={styles.childMenuTitle}>
              {childItem.mm_menu_name ?? ''}
            </Text>
          </View>
          <View style={styles.childMenuMeta}>
            <View style={styles.childMenuArrow}>
              <Ionicons
                name="arrow-redo-outline"
                size={12}
                color={Colors.primary_shades_bg_4}
              />
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const StaticMenuItem = ({
  title,
  routeName,
  iconName,
}: {
  title: string;
  routeName: string;
  iconName: string;
}) => {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.menuGroup}>
      <TouchableOpacity
        onPress={() =>
          navigation.navigate('DrawerStack', {
            screen: routeName,
          })
        }
        style={styles.menuHeader}>
        <View style={styles.menuHeaderContent}>
          <View style={styles.iconContainer}>
            <Ionicons name={iconName} size={18} color={Colors.textColor} />
          </View>
          <Text style={styles.menuTitle}>{title}</Text>
        </View>
        <Ionicons
          name="arrow-redo-sharp"
          size={16}
          color={Colors.color_gray}
          style={{ opacity: 0.5 }}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  nestedDrawer: {
    flex: 1,
    backgroundColor: Colors.full_white,
    width: '100%',
  },
  nestedDrawerMenu: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    flexGrow: 1,
    width: '100%',
  },
  menuContainer: {
    paddingBottom: 50,
    width: '100%',
  },
  menuGroup: {
    marginBottom: 1,
    backgroundColor: Colors.full_white,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  menuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: Colors.full_white,
    width: '100%',
  },
  menuHeaderActive: {
    backgroundColor: Colors.primary_tints_bg_10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.primary_shades_bg_5,
  },
  menuHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  iconContainer: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    overflow: 'hidden',
  },
  menuImage: {
    width: '100%',
    height: '100%',
  },
  menuTitle: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsMediumItalic,
    color: Colors.textColor,
    lineHeight: 20,
    flex: 1,
  },
  menuTitleActive: {
    color: Colors.primary_shades_bg_5,
  },
  childContentWrapper: {
    backgroundColor: Colors.primary_tints_bg_10 + '12',
    width: '100%',
    paddingLeft: 15,
    paddingRight: 10,
    paddingBottom: 8,
    paddingTop: 4,
  },
  childGroupContainer: {
    width: '100%',
  },
  childMenuWrapper: {
    paddingLeft: 15,
  },
  childGroupWrapper: {
    marginTop: 4,
    borderRadius: 10,
    backgroundColor: Colors.full_white,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '40',
  },
  childGroupWrapperActive: {
    borderColor: Colors.primary_shades_bg_5 + '40',
  },
  childGroupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 8,
    width: '100%',
    backgroundColor: Colors.full_white,
    borderRadius: 10,
  },
  childGroupHeaderActive: {
    backgroundColor: Colors.full_white,
  },
  childGroupHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  childGroupIconContainer: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: Colors.primary_shades_bg_3,
    borderWidth: 1,
  },
  childGroupIconContainerActive: {
    backgroundColor: Colors.primary_tints_bg_8,
  },
  childGroupImage: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
  },
  childGroupTitleWrapper: {
    flex: 1,
  },
  childGroupTitle: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsMediumItalic,
    color: Colors.textColor,
    lineHeight: 20,
  },
  childGroupTitleActive: {
    color: Colors.primary_shades_bg_3,
  },
  childGroupArrow: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: Colors.primary_shades_bg_3,
    borderWidth: 1,
  },
  childGroupContent: {
    paddingHorizontal: 10,
    paddingBottom: 8,
    paddingTop: 4,
    backgroundColor: Colors.primary_shades_bg_2 + '20',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  childGroupNestedContainer: {
    marginTop: 4,
  },
  childMenuList: {
    width: '100%',
    gap: 4,
    marginTop: 6,
  },
  childMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: Colors.full_white,
    width: '100%',
    borderRadius: 10,
    borderWidth: 0,
  },
  childMenuContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  childIconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary_tints_bg_8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  childMenuTitle: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_5,
    lineHeight: 16,
    flex: 1,
  },
  childMenuMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  childMenuArrow: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary_tints_bg_10,
  },
  footerWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.full_white,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.primary_shades_bg_5 + '30',
  },
  versionTextVersion: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_5,
    lineHeight: 16,
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  versionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  versionText: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.textColor + '80',
    letterSpacing: 0.2,
    lineHeight: 16,
  },
  logoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    gap: 8,
  },
  logoutIconContainer: {
    backgroundColor: '#FF3B3008',
    width: 30,
    height: 30,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.RedColor + '10',
  },
  logoutText: {
    color: Colors.RedColor,
    fontSize: 13,
    fontFamily: Fonts.PoppinsMedium,
    letterSpacing: 0.3,
  },
});

export default NestedDrawerMenu;
