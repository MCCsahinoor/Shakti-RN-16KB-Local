import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import {Colors, Fonts} from '../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {GetUserDetailsUseCase} from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {COMMON_APP_ROUTE_NAME} from '../../routes/CommonAppRoutes';
import {useEliteCircle} from '../../context/EliteCircleContext';
import {generatePlaceholderName} from '../../utils/generate';

function MainHeader({ navigation, refreshData }: any) {
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [userDetails, setUserDetails] = useState<any>(null);

  // Use the EliteCircle context instead of local state
  const {eCApplicableGoldOrNot} = useEliteCircle();

  useEffect(() => {
    const userDetails = getUserDetailsUseCase.execute();
    setUserDetails(userDetails);
  }, []);

  const goToMyProfile = () => {
    navigation.push('DrawerStack', {
      screen: COMMON_APP_ROUTE_NAME.MyProfile,
    });
  };

  return (
    <View
      style={{
        paddingVertical: Platform.OS === 'ios' ? 40 : 18,
        paddingBottom: 10,
      }}>
      <View style={{...stylesIn.StickyHeader}}>
        <View style={{...stylesIn.dbHeadFung}}>
          <View style={{...stylesIn.TitleNav}}>
            <TouchableOpacity
              style={{...stylesIn.menuIcon}}
              onPress={() => navigation && navigation.openDrawer()}>
              <Ionicons
                name="menu"
                size={25}
                color={Colors.primary_shades_bg_5}
              />
            </TouchableOpacity>
            {userDetails && (
              <TouchableOpacity onPress={() => goToMyProfile()}>
                <View style={{...stylesIn.TitleView}}>
                  {!eCApplicableGoldOrNot ? (
                    <View style={stylesIn.avatar}>
                      <Text
                        style={{
                          color: Colors.full_white,
                          fontSize: 15,
                          fontFamily: Fonts.PoppinsSemiBold,
                          lineHeight: 20,
                        }}>
                        {generatePlaceholderName(
                          userDetails && userDetails.userFullName,
                        )}
                      </Text>
                    </View>
                  ) : (
                    <Image
                      source={require('../../assets/images/gold.png')}
                      style={stylesIn.avatar}
                    />
                  )}

                  <View style={{marginLeft: 5, marginTop: -1}}>
                    <View style={stylesIn.avatarNameContainer}>
                      <Text numberOfLines={1} style={{...stylesIn.Title}}>
                        {userDetails && userDetails.userFullName}{' '} 
                      </Text>
                    </View>
                    <View style={{...stylesIn.userIdArea}}>
                      <Text style={{...stylesIn.SubTitle}}>
                        {userDetails && userDetails.userGroupCode} (
                        {userDetails && userDetails.userId})
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            )} 
          </View>
          <TouchableOpacity
              style={{ ...stylesIn.menuIconRefresh }}
              onPress={() => refreshData()}>
              <Ionicons
                name="refresh-circle-outline"
                size={30}
                color={Colors.primary_shades_bg_5}
              />
            </TouchableOpacity>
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
  menuIconRefresh: { 
    borderRadius: 10,
    padding: 4,
    marginLeft: 15,
    marginTop: 1,
    borderWidth: 0,
    borderColor: Colors.primary_shades_bg_5 + '80',
  },
  StickyHeader: {
    paddingHorizontal: 8,
    marginTop: 22,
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
    justifyContent: 'flex-start',
    flexDirection: 'row', 
    flex: 1,
  },
  TitleView: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    flexDirection: 'row', 
    marginLeft: 10, 
    flex: 1,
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
    maxWidth: 200,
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

export default MainHeader;
