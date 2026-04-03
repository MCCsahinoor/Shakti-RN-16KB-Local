import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import Icon from 'react-native-vector-icons/MaterialIcons';
import IonIcon from 'react-native-vector-icons/Ionicons';
import IconDrop from 'react-native-vector-icons/FontAwesome5';
import { useNavigation } from '@react-navigation/native';
import { MasterPainterData } from '../../../../../domain/entities/MasterPainter/MasterPainterData';
import { MasterPainterDataProps } from '../../../../../domain/entities/MasterPainter/MasterPainterData';
import { COMMON_APP_ROUTE_NAME } from '../../../../routes/CommonAppRoutes';
import CustomCards from '../../../../components/CustomCards';
import { Colors, Fonts } from '../../../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { IFinYearList } from '../../../../../domain/entities/AMC/FinYearList';
import CustomAlert from '../../../Home/HomeComponents/Common/CustomAlert';
import { homeStyles } from '../../../Home/HomeStyle/Home.Style';
import { GetDashboardPntrWiseLeadDtlsData } from '../../../../../domain/entities/MasterPainter/GetDashboardPntrWiseLeadDtlsData';
import BusinessDetailsData from './BuisnessDetailsData';
import NoDataFound from '../../../../components/NoDataFound';
import BusinessDetailsShimmer from './BusinessDetailsShimmer';

interface PainterGridProps {
  item: MasterPainterDataProps;
  isSelected: boolean;
  selectedYear?: IFinYearList | null
  painterWiseData?: GetDashboardPntrWiseLeadDtlsData[];
  onPress: (guid: string) => void;
  onAccordionToggle: (guid: string) => void;
  isLoading?: boolean;
  // navigation:any
}

const PainterGrid: React.FC<PainterGridProps> = ({ item, selectedYear, painterWiseData, onPress, onAccordionToggle, isLoading }) => {
  const painterData = new MasterPainterData(item);
  const gridItems = painterData.getAllGridData();
  const navigation = useNavigation<any>();
  const painterCode = item.painter_code;
  const [isColorApp, setIsColorApp] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState<React.ReactNode>(null);
  const [accordionOpen, setAccordionOpen] = useState(false);


  const goToNextPage = (nextPage: string) => {
    switch (nextPage) {
      case 'LY L & W Point':
        navigation.navigate('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.LYPoint,
          params: { painterCode },
        });
        break;
      case 'TY L & W Point':
        navigation.navigate('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.TYPoint,
          params: {
            painterCode,
            finYr: selectedYear?.fin_year ?? ''
          },
        });
        break;
      case 'Tools Purchased':
        navigation.navigate('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.ToolPurchased,
          params: { painterCode },
        });
        break;
      case 'Linked Idea':
        navigation.navigate('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.PainterLinkedIdea,
          params: { item },
        });
        break;
      case 'Accessories':
        navigation.navigate('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.PainterAccessoriesList,
          params: { item }
        });
        break;
      case 'Gift':
        navigation.navigate('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.PainterSelloutGift,
          params: { ...item, fin_year: selectedYear?.fin_year ?? '' }
        })
        break;
      case 'My Color App':
        setIsColorApp(true);
        showAlert(
          'My Color App Info',
          <View>
            <Text style={homeStyles.debitNoteAlertText}>
              <Text style={homeStyles.debitNoteAlertBoldText}>First Log in Date:</Text> {painterData.MasterPainterFirstLoginDate}
            </Text>
            <Text style={homeStyles.debitNoteAlertText}>
              <Text style={homeStyles.debitNoteAlertBoldText}>Last Log in Date:</Text> {painterData.MasterPainterLastLoginDate}
            </Text>
          </View>
        );
        break;
      case 'No. of Palettes Shared':
        navigation.navigate('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.PaletteSharedList,
          params: { item }
        })
        break;
      case 'DBT':
        navigation.navigate('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.PainterSelloutPayment,
          params: { ...item, fin_year: selectedYear?.fin_year ?? '' }
        })
        break;
      default:
        break;
    }
  };

  const showAlert = (title: string, message: React.ReactNode) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertVisible(true);
  };

  useEffect(() => {
    console.log("selectedYear", selectedYear?.fin_year);
  }, [selectedYear])



  return (
    <>
      <View style={styles.wrapper}>
        <CustomCards>
          <LinearGradient
            style={{ borderRadius: 8 }}
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0 }}>
            <View style={styles.headerContainer}>
              <Text style={{ color: '#fff' }}>{item.dlr_dealer_name}</Text>
            </View>
          </LinearGradient>

          <View style={styles.typeContainer}>
            <Icon
              name="person"
              size={16}
              color={Colors.primary_shades_bg_5}
              style={styles.icon}
            />
            <Text style={styles.typeLabel}>{item.painter_name}</Text>
          </View>
          {[0, 3, 6, 9, 12, 15].map((startIndex) => (
            <View key={startIndex}>
              <View style={styles.volumeContainer}>
                {gridItems.slice(startIndex, startIndex + 3).map((entry: any, idx: number) => (
                  <Pressable
                    onPress={() => goToNextPage(entry.label || '0')}
                    key={entry.label || idx}
                    style={styles.volumeItem}
                  >
                    {entry.clickable && (
                      <Ionicons
                        name="arrow-redo-circle-outline"
                        size={17}
                        style={{ position: 'absolute', right: 0, top: 0, opacity: 0.5 }}
                        color={Colors.primary_shades_bg_5}
                      />
                    )}
                    <Text
                      style={{
                        ...styles.volumeValue,
                        color:
                          entry.value === 'COMPLETED' || entry.value === 'YES'
                            ? Colors.color_medium_green
                            : entry.value === 'NO' || entry.value === 'No'
                              ? Colors.color_red
                              : Colors.textColor,
                      }}
                    >
                      {entry.value || '0'}
                    </Text>
                    <Text style={styles.volumeLabel}>{entry.label || '0'}</Text>
                  </Pressable>
                ))}
              </View>
              {startIndex === 15 && (
                <View style={{ marginBottom: 10 }}>
                  <TouchableOpacity
                    onPress={() => {
                      setAccordionOpen(!accordionOpen);
                      onAccordionToggle(item.painter_guid);
                    }}
                    style={{ paddingHorizontal: 8, marginTop: 8 }}
                  >
                    <LinearGradient
                      style={styles.accordionGradient}
                      colors={[Colors.GreenColor, Colors.color_dark_green]}
                    >
                      <View style={styles.accordionHeader}>
                        <View style={styles.accordionTitleContainer}>
                          <IconDrop
                            name="layer-group"
                            size={16}
                            color={Colors.full_white}
                            style={styles.accordionIcon}
                          />
                          <Text style={styles.accordionTitle}>
                            Lead Details
                          </Text>
                        </View>
                        <View style={styles.accordionActionContainer}>
                          <View style={styles.accordionArrowContainer}>
                            <IconDrop
                              name={accordionOpen ? 'chevron-up' : 'chevron-down'}
                              size={14}
                              color={Colors.full_white}
                            />
                          </View>
                        </View>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                  {accordionOpen && (
                    <View style={{ padding: 8 }}>
                      {isLoading ? (
                        <BusinessDetailsShimmer />
                      ) : Array.isArray(painterWiseData) && painterWiseData.length > 0 ? (
                        <BusinessDetailsData painterWiseData={painterWiseData} />
                      ) : (
                        <NoDataFound isApiCall={true} />
                      )}
                    </View>
                  )}

                </View>
              )}
            </View>
          ))}
        </CustomCards>
        {isColorApp && (
          <CustomAlert
            visible={alertVisible}
            title={alertTitle}
            message={alertMessage}
            onClose={() => setAlertVisible(false)}
          />
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  tools: {
    marginLeft: 10,
  },
  icon: {
    marginRight: 8,
  },
  wrapper: {
    marginBottom: 16,
    flex: 1,
  },
  container: {
    // backgroundColor: Colors.full_white,
    // borderRadius: 8,
    // padding: 0,
    // elevation: 2,
    // shadowColor: Colors.textColor,
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 4,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    padding: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    alignItems: 'center',
    // backgroundColor: '#fff',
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
    flex: 2,
    alignItems: 'center',
  },
  periodText: {
    fontSize: 12,
    lineHeight: 15,
    color: Colors.full_white,
    fontWeight: '500',
    width: '85%',
    fontFamily: Fonts.PoppinsMedium,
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
    marginVertical: 4,
    marginHorizontal: 8,
  },
  volumeItem: {
    flex: 1,
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    backgroundColor: Colors.full_white,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
    elevation: 3,
    shadowColor: Colors.textColor + '70',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    justifyContent: 'center',
    alignContent: 'center',
  },
  targetBox: {
    borderColor: Colors.primary_shades_bg_5,
  },
  actualBox: {
    borderColor: Colors.color_medium_green,
  },
  pendingBox: {
    borderColor: Colors.color_yellow,
  },
  volumeValue: {
    fontSize: 11,
    color: Colors.textColor,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsSemiBold,
  },
  volumeLabel: {
    fontSize: 10,
    color: Colors.textColor,
    opacity: 0.7,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 12,
  },
  divider: {
    // height: 1,
    // backgroundColor: Colors.textColor + '20',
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
  nextIconContainer: {
    marginRight: -3,
  },
  nextIconBackground: {
    width: 25,
    height: 25,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  nextIcon: {
    marginLeft: 2,
  },
  accordionToggle: {
    padding: 10,
    backgroundColor: Colors.primary_tints_bg_8,
    borderRadius: 4,
    marginTop: 10,
  },
  accordionToggleText: {
    fontWeight: '600',
    color: Colors.primary_shades_bg_5,
    textAlign: 'center',
  },
  accordionContent: {
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 4,
    marginTop: 8,
  },
  leadItem: {
    marginBottom: 10,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 4,
    elevation: 1,
  },
  leadLabel: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  leadData: {
    fontSize: 12,
    color: '#444',
  },
  accordionTouchable: {
    flex: 1,
  },
  accordionGradient: {
    borderRadius: 8,
    padding: 5,
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  accordionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  accordionIcon: {
    marginRight: 8,
  },
  accordionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    flex: 1,
    lineHeight: 16,
  },
  accordionActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  accordionCount: {
    fontSize: 10,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    opacity: 0.9,
  },
  accordionArrowContainer: {
    backgroundColor: Colors.full_white + '20',
    borderRadius: 20,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  accordionBody: {
    paddingHorizontal: 0,
    paddingVertical: 8,
  },

});

export default PainterGrid;
