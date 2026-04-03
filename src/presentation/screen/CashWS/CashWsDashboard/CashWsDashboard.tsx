import React from 'react';
import {View, Text, StyleSheet, Pressable, Dimensions} from 'react-native';
import CashWSHeader from '../../../components/CashWSComponents/CashWSHeader';
import {ScrollView} from 'react-native-gesture-handler';
import {Colors, Fonts} from '../../../theme/theme';
import SectionHeader from '../../../components/Header/SectionHeader';
import HomeBannerSlider from '../../Home/HomeComponents/Common/HomeBannerSlider';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';

const {width: screenWidth} = Dimensions.get('window');

const bannerData = [
  {
    id: '1',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_1.jpg',
  },
  {
    id: '2',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_2.jpg',
  },
  {
    id: '3',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_7.jpg',
  },
  {
    id: '4',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_8.jpg',
  },
  {
    id: '5',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_9.jpg',
  },
  {
    id: '6',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_3.jpg',
  },
  {
    id: '7',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_4.jpg',
  },
  {
    id: '8',
    image:
      'https://bpilmobile.bergerindia.com/BERGERSHAKTI/Content/assets/img/berger_bg_5.jpg',
  },
];

const CashWsDashboard: React.FC = ({navigation}: any) => {
  const cashWSOrderApproval = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CashWsOrderApproval,
    });
  };

  const cashWsSubDealerKyc = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CashWsSubDealerKYC,
    });
  };

  const changePassword = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.ChangePassword,
    });
  };

  return (
    <React.Fragment>
      <CashWSHeader navigation={navigation} />
      <ScrollView style={styles.container}>
        <View style={styles.bannerContainer}>
          <HomeBannerSlider
            data={bannerData}
            height={200}
            autoPlay={true}
            autoPlayInterval={4000}
            showPagination={true}
            showNavigation={true}
          />
        </View>
        <View style={styles.sectionHeaderContainer}>
          <SectionHeader title="Quick Links" />
        </View>
        <View style={styles.quickLinksContainer}>
          {/* First Row */}
          <View style={styles.quickLinksRow}>
            <Pressable
              onPress={() => cashWsSubDealerKyc()}
              style={[styles.quickLinkCard, styles.cardShadow]}
              accessibilityLabel="Sub Dealer KYC"
              accessibilityRole="button">
              <View
                style={[
                  styles.iconContainer,
                  {backgroundColor: Colors.primary_shades_bg_5},
                ]}>
                <Ionicons name="id-card" size={22} color={Colors.full_white} />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.cardText}>Sub Dealer KYC</Text>
              </View>
            </Pressable>
            <Pressable
              onPress={() => cashWSOrderApproval()}
              style={[styles.quickLinkCard, styles.cardShadow]}
              accessibilityLabel="Order Approval"
              accessibilityRole="button">
              <View
                style={[
                  styles.iconContainer,
                  {backgroundColor: Colors.primary_shades_bg_5},
                ]}>
                <Ionicons
                  name="checkmark-done"
                  size={22}
                  color={Colors.full_white}
                />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.cardText}>Order Approval</Text>
              </View>
            </Pressable>
          </View>
          {/* Second Row */}
          <View style={styles.quickLinksRow}>
            <Pressable
              onPress={() => changePassword()}
              style={[styles.quickLinkCard, styles.cardShadow]}
              accessibilityLabel="Change Password"
              accessibilityRole="button">
              <View
                style={[
                  styles.iconContainer,
                  {backgroundColor: Colors.primary_shades_bg_5},
                ]}>
                <Ionicons name="key" size={22} color={Colors.full_white} />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.cardText}>Change Password</Text>
              </View>
            </Pressable>
            {/* Empty space for alignment */}
            <View style={{width: (screenWidth - 40) / 2}} />
          </View>
        </View>
      </ScrollView>
    </React.Fragment>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.pageBackground,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderWidth: 1,
    borderColor: Colors.secondary_shades_bg,
    borderTopWidth: 2,
    borderBottomWidth: 0,
    paddingBottom: 20,
  },
  bannerContainer: {
    marginTop: -28,
    marginBottom: 0,
  },
  sectionHeaderContainer: {
    marginTop: 0,
  },
  quickLinksContainer: {
    paddingHorizontal: 10,
    marginTop: 5,
    gap: 5,
  },
  quickLinksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  quickLinkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 15,
    width: (screenWidth - 40) / 2,
    minHeight: 80,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_9,
  },
  cardShadow: {
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    borderRadius: 30,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  cardText: {
    color: Colors.primary_shades_bg_5,
    fontSize: 13,
    fontFamily: Fonts.PoppinsMedium,
    textAlign: 'left',
    lineHeight: 16,
  },
});

export default CashWsDashboard;
