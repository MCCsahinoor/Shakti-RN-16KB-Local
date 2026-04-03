import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { SellOutProps } from '../../../../../domain/entities/Miscellaneous/SellOut/SellOut';
import { Colors, Fonts } from '../../../../theme/theme';
import LottieView from 'lottie-react-native';
import CustomCards from '../../../../components/CustomCards';
import { COMMON_APP_ROUTE_NAME } from '../../../../routes/CommonAppRoutes';
import { useNavigation } from '@react-navigation/native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import LinearGradient from 'react-native-linear-gradient';

interface SchemeListItemProps {
  item: SellOutProps;
  isSelected: boolean;
  onPress: (sch_scheme_code: string, doc_url: string) => void;
  isDownloading?: boolean;
  downloadProgress?: number;
  year: string;
  month: string;
  painterGuid?: string;
  schemeCode?: string;
  schemeName?: string;
  schemePeriod: string;
  schemeDoc: string;
}

const SelloutSchemeList = ({
  item,
  isSelected,
  onPress,
  year,
  month,
  painterGuid,
  schemePeriod,
  schemeName,
  schemeCode,
  schemeDoc,
  isDownloading = false,
}: SchemeListItemProps) => {
  const navigation = useNavigation<any>();

  const gotoSchemeDetails = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SellOutDetails,
      params: {
        year: year,
        month: month,
        painetrGuid: painterGuid,
        SchemeCode: item.sch_scheme_code,
        schemeName: schemeName,
        schemePeriod: schemePeriod,
        schemeDoc: schemeDoc,
        onPress: onPress,
        isDownloading: isDownloading,
        // schemeCode:schemeCode
      },
    });
  };

  return (
    <View style={styles.compactContainer}>
      <TouchableOpacity
        onPress={gotoSchemeDetails}
        activeOpacity={0.7}>
        <CustomCards>
          <View style={styles.compactRow}>
            <View style={styles.compactContent}>
              <View style={styles.compactHeader}>
                <Text style={styles.compactTitle}>
                  {item.sch_scheme_name}
                </Text>
              </View>
              <View style={styles.compactCodeRow}>
                <View style={styles.compactCodeChip}>
                  <Text style={styles.compactCode}>{item.sch_scheme_code}</Text>
                </View>
              </View>

              <View style={styles.compactDateRow}>
                <View style={styles.compactCalendarIcon}>
                  <FontAwesome5
                    name="calendar-alt"
                    size={12}
                    color={Colors.primary_shades_bg_4}
                  />
                </View>
                <Text style={styles.compactDate}>{item.period}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.compactDownloadButton,
                isDownloading && styles.compactDownloadingButton,
              ]}
              onPress={() => onPress(item.doc_url, item.sch_scheme_code)}
              disabled={isDownloading}>
              {isDownloading ? (
                <View style={styles.compactDownloadingContainer}>
                  <LottieView
                    source={require('../../../../assets/lotty/downloading.json')}
                    autoPlay
                    style={styles.compactDownloadingAnimation}
                  />
                </View>
              ) : (
                <LinearGradient
                  colors={[Colors.primary_shades_bg, Colors.primary_shades_bg_2]}
                  style={styles.compactDownloadGradient}>
                  <Icon
                    name="download"
                    size={16}
                    color={Colors.full_white}
                  />
                </LinearGradient>
              )}
            </TouchableOpacity>
          </View>
        </CustomCards>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  compactContainer: {
    marginVertical: 6,
  },
  compactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  compactContent: {
    flex: 1,
    marginRight: 12,
  },
  compactHeader: {
    marginBottom: 4,
  },
  compactTitle: {
    fontSize: 15,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
    lineHeight: 20,
  },
  compactCodeRow: {
    marginBottom: 8,
  },
  compactCodeChip: {
    backgroundColor: Colors.primary_tints_bg_9,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: Colors.primary_tints_bg_6,
    alignSelf: 'flex-start',
  },
  compactCode: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_4,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  compactDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  compactCalendarIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.primary_tints_bg_8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  compactDate: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.lightGreyText,
    flex: 1,
  },
  compactDownloadButton: {
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  compactDownloadingButton: {
    opacity: 0.7,
  },
  compactDownloadGradient: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  compactDownloadingContainer: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary_tints_bg_9,
    borderRadius: 10,
  },
  compactDownloadingAnimation: {
    width: 30,
    height: 30,
  },
});

export default SelloutSchemeList;
