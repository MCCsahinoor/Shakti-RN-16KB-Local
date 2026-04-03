import React from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import {MultiUserListEntities} from '../../../../../domain/entities/MultiUser/MultiUserList.entities';
import CustomCards from '../../../../components/CustomCards';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Colors, Fonts} from '../../../../theme/theme';
import {COMMON_APP_ROUTE_NAME} from '../../../../routes/CommonAppRoutes';

interface UserListComponentsProps {
  item: MultiUserListEntities;
  navigation: any;
}

const UserListComponents: React.FC<UserListComponentsProps> = ({
  item,
  navigation,
}) => {
  const handlePress = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.AddMultiUser,
      params: {data: item},
    });
  };

  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.cardContainer}>
        <Pressable onPress={handlePress} style={styles.pressableContainer}>
          <View style={styles.leftContent}>
            {/* User Info */}
            <View style={styles.userInfo}>
              <View style={styles.avatarContainer}>
                <Ionicons
                  name="person"
                  size={16}
                  color={Colors.primary_shades_bg_6}
                />
              </View>
              <View style={styles.nameSection}>
                <Text
                  style={styles.userName}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {item.ReqName}
                </Text>
              </View>
            </View>

            {/* Contact Information */}
            <View style={styles.contactSection}>
              <View style={styles.contactItem}>
                <View style={styles.iconWrapper}>
                  <Ionicons
                    name="mail"
                    size={12}
                    color={Colors.primary_shades_bg_6}
                  />
                </View>
                <Text
                  style={styles.contactText}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {item.ReqEmail}
                </Text>
              </View>

              <View style={styles.contactItem}>
                <View style={styles.iconWrapper}>
                  <Ionicons
                    name="call"
                    size={12}
                    color={Colors.primary_shades_bg_6}
                  />
                </View>
                <Text
                  style={styles.contactText}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {item.ReqMobileNo}
                </Text>
              </View>
            </View>
          </View>

          {/* Action Arrow */}
          <View style={styles.actionContainer}>
            <Ionicons
              name="arrow-redo-outline"
              size={20}
              color={Colors.primary_shades_bg_6}
            />
          </View>
        </Pressable>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 8,
  },
  cardContainer: {
    borderRadius: 12,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 4,
    backgroundColor: Colors.full_white,
    borderWidth: 0.5,
    borderColor: Colors.primary_tints_bg_9,
  },
  pressableContainer: {
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftContent: {
    flex: 1,
    marginRight: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatarContainer: {
    marginRight: 10,
    backgroundColor: Colors.primary_tints_bg_10,
    borderRadius: 16,
    padding: 4,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 1,
    shadowColor: Colors.primary_shades_bg_6,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  nameSection: {
    flex: 1,
    justifyContent: 'center',
  },
  userName: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
    letterSpacing: 0.2,
    lineHeight: 18,
  },
  contactSection: {
    gap: 6,
    paddingLeft: 2,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconWrapper: {
    width: 20,
    height: 20,
    borderRadius: 5,
    backgroundColor: Colors.primary_tints_bg_9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactText: {
    flex: 1,
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.textColor + 'CC',
    lineHeight: 16,
    letterSpacing: 0.1,
  },
  actionContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 2,
  },
});

export default UserListComponents;
