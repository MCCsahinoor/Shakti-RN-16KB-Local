import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';
import { ConsumerSamplingEntity } from '../../../../domain/entities/ConsumerSampling/ConsumerSampling.entities';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

interface ConsumerSamplingListItemsProps {
  item: ConsumerSamplingEntity;
  navigation: any;
}

const ConsumerSamplingListItems: React.FC<ConsumerSamplingListItemsProps> = ({
  item,
  navigation,
}) => {

  const handlePress = (item: any) => {
    navigation.navigate(COMMON_APP_ROUTE_NAME.ConsumerSamplingDetails, {
      site_id: item.Site_id,
    });
  };

  return (
    <Pressable style={{ marginBottom: 10 }} onPress={() => handlePress(item)}>
      <CustomCards>
        <LinearGradient
          style={{ borderRadius: 8 }}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContainer}>
            <View style={styles.periodContainer}>
              <Text style={styles.periodText}> {item.Display_id} </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <View style={styles.statusContainer}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText} numberOfLines={1}>
                    {(item.Sam_status || '-').toUpperCase()}
                  </Text>
                </View>
              </View>
              <View style={styles.nextIconContainer}>
                <View
                  style={styles.nextIconBackground}>
                  <IonIcon
                    name="arrow-redo-outline"
                    size={14}
                    color={Colors.full_white}
                  />
                </View>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View style={styles.typeContainer}>
            <IonIcon
              name="pin"
              size={12}
              color={Colors.primary_shades_bg_3}
              style={styles.detailIcon}
            />
            <Text style={styles.typeLabel}>Region: </Text>
            <Text style={styles.typeValue}>{item.Regn_new}</Text>
          </View>

          <View style={styles.typeContainer}>
            <IonIcon
              name="locate"
              size={12}
              color={Colors.primary_shades_bg_3}
              style={styles.detailIcon}
            />
            <Text style={styles.typeLabel}>Depot: </Text>
            <Text style={styles.typeValue}>{item.Depot_name}</Text>
          </View>
        </View>

        <View style={styles.typeContainer}>
          <IonIcon
            name="person"
            size={12}
            color={Colors.primary_shades_bg_3}
            style={styles.detailIcon}
          />
          <Text style={styles.typeLabel}>Painter Name: </Text>
          <Text style={styles.typeValue} numberOfLines={2}>{item.Painter_name}</Text>
        </View>

        <View style={styles.typeContainer}>
          <IonIcon
            name="calendar"
            size={12}
            color={Colors.primary_shades_bg_3}
            style={styles.detailIcon}
          />
          <Text style={styles.typeLabel}>Sampling Date: </Text>
          <Text style={styles.typeValue}>{item.Samp_date}</Text>
        </View>

        <View style={styles.typeContainer}>
          <IonIcon
            name="bookmark"
            size={12}
            color={Colors.primary_shades_bg_3}
            style={styles.detailIcon}
          />
          <Text style={styles.typeLabel}>CN Number: </Text>
          <Text style={styles.typeValue}>{item.Credit_note_number}</Text>
        </View>

        <View style={styles.typeContainer}>
          <IonIcon
            name="person"
            size={12}
            color={Colors.primary_shades_bg_3}
            style={styles.detailIcon}
          />
          <Text style={styles.typeLabel}>Customer Name: </Text>
          <Text style={styles.typeValue} numberOfLines={2}>{item.Customer_name}</Text>
        </View>

        <View style={styles.typeContainer}>
          <IonIcon
            name="location"
            size={12}
            color={Colors.primary_shades_bg_3}
            style={styles.detailIcon}
          />
          <Text style={styles.typeLabel}>Customer Address: </Text>
          <Text style={styles.typeValue} numberOfLines={2}>{item.Customer_address}</Text>
        </View>

        <View style={styles.typeContainer}>
          <IonIcon
            name="call"
            size={12}
            color={Colors.primary_shades_bg_3}
            style={styles.detailIcon}
          />
          <Text style={styles.typeLabel}>Customer Mobile: </Text>
          <Text style={styles.typeValue}>{item.Customer_phone_no}</Text>
        </View>
      </CustomCards>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  cardContent: {
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.color_black,
    width: '90%',
    lineHeight: 18,
  },
  badge: {
    backgroundColor: Colors.full_white + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: Colors.full_white + '40',
    minWidth: 'auto',
    marginRight: 10,
  },
  badgeText: {
    color: Colors.full_white,
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    textAlign: 'center',
    lineHeight: 18,
    width: '100%',
  },
  nextIconContainer: {
    marginRight: -3,
  },
  nextIconBackground: {
    width: 30,
    height: 30,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    backgroundColor: Colors.full_white + '20',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    padding: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    alignItems: 'center',
  },
  periodContainer: {
    flex: 6,
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
  },
  refundContainer: {
    flex: 4,
    alignItems: 'center',
  },
  statusContainer: {
    alignItems: 'center',
  },
  periodText: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.full_white,
    width: '85%',
    fontFamily: Fonts.PoppinsSemiBold,
  },
  refundAmount: {
    fontSize: 15,
    fontWeight: 'bold',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
  },
  statusText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
  },
  label: {
    fontSize: 10,
    color: Colors.full_white,
    opacity: 0.8,
    fontFamily: Fonts.PoppinsMedium,
  },
  typeContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 5,
    marginVertical: 5,
    marginHorizontal: 8,
  },
  typeLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    textTransform: 'uppercase',
  },
  typeValue: {
    opacity: 0.8,
    fontSize: 12,
    fontFamily: Fonts.RobotoRegular,
  },
  volumeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginVertical: 10,
    marginHorizontal: 8,
  },
  volumeItem: {
    flex: 1,
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    backgroundColor: Colors.full_white,
    borderWidth: 1,
  },
  targetBox: {
    borderColor: Colors.primary_shades_bg_5,
    backgroundColor: Colors.primary_shades_bg_5 + '10',
  },
  actualBox: {
    borderColor: Colors.color_medium_green,
    backgroundColor: Colors.color_green + '10',
  },
  pendingBox: {
    borderColor: Colors.color_yellow,
    backgroundColor: Colors.color_yellow + '10',
  },
  volumeValue: {
    fontSize: 12,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
  },
  volumeLabel: {
    fontSize: 10,
    color: Colors.textColor,
    opacity: 0.7,
    marginTop: 4,
    fontFamily: Fonts.PoppinsMedium,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.textColor + '20',
  },
  headerIcon: {
    marginRight: 4,
  },
  volumeIcon: {
    marginRight: 2,
  },
  detailIcon: {
    marginRight: 4,
  },
});

export default ConsumerSamplingListItems;
