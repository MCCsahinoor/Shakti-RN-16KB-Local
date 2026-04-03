import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  TextInput,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { Colors, Fonts } from '../../../theme/theme';
import { ValueTokenCNRepository } from '../../../../infrastructure/repositories/ValueToken/ValueTokenCNRepository';
import { CNDetailsUseCase } from '../../../../domain/useCases/ValueToken/CNDetailsUseCase';
import { useFocusEffect } from '@react-navigation/native';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { CNListItem } from '../../../../domain/entities/ValueToken/CNListVr1Response.entities';
import { ICNDetailsParams } from '../../../../domain/repositories/IValueTokenCNRepository';
import { CNDetailsItem } from '../../../../domain/entities/ValueToken/CNDetailsResponse.entities';
import Icon from 'react-native-vector-icons/FontAwesome5';
import NoDataFound from '../../../components/NoDataFound';
import ValueTokenCNDetailsShimmer from '../Components/ValueTokenCN/ValueTokenCNDetailsShimmer';

interface GroupedTokenData {
  name: string | null;
  tokenData: CNDetailsItem[];
  amount: number;
}

const windowHeight = Dimensions.get('window').height;

const ValueTokenCNDetails = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const {
    ValueTokenCNItem,
    from_date,
    to_date,
  }: { ValueTokenCNItem: CNListItem; from_date: string; to_date: string } =
    route.params;
  const [isLoading, setIsLoading] = useState(false);
  const [groupedData, setGroupedData] = useState<GroupedTokenData[]>([]);
  const [expandedSections, setExpandedSections] = useState<{
    [key: number]: boolean;
  }>({});
  const [isApiCall, setIsApiCall] = useState(false);
  const [searchStates, setSearchStates] = useState<{ [index: number]: string }>(
    {},
  );
  const [pageStates, setPageStates] = useState<{ [index: number]: number }>({});
  const itemsPerPage = 5;
  const valueTokenCNRepository = new ValueTokenCNRepository();
  const cndetailsuseCase = new CNDetailsUseCase(valueTokenCNRepository);
  const authRepository = new AuthRepository();
  const userDetails = authRepository.getUserDetails();

  useFocusEffect(
    React.useCallback(() => {
      if (ValueTokenCNItem) {
        getCNDetails();
      }
    }, [ValueTokenCNItem]),
  );

  const getCNDetails = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: ICNDetailsParams = {
        cn_id: ValueTokenCNItem.CNId.toString(),
        Dlr_Code: userDetails.default_dlr_code,
        // cn_id: '12301',
        // Dlr_Code: '1000246',
      };
      const res = await cndetailsuseCase.execute(params);
      const details: CNDetailsItem[] = res?.Details || [];
      if (details.length === 0) {
        setGroupedData([]);
        setIsLoading(false);
        return;
      }
      setGroupedData(groupingCNLinst(details));
    } catch (error) {
      setGroupedData([]);
    } finally {
      setIsLoading(false);
    }
  };

  const groupingCNLinst = (arr: CNDetailsItem[]): GroupedTokenData[] => {
    const group: { [key: string]: number } = {};
    let count = 0;
    const cnDTtlList: GroupedTokenData[] = [];
    if (arr && arr.length > 0) {
      arr.forEach(element => {
        const consumedBy = element.ConsumedBy;
        if (group.hasOwnProperty(consumedBy || '')) {
          const idx = group[consumedBy || ''];
          cnDTtlList[idx].tokenData.push(element);
          cnDTtlList[idx].amount += element.Amt;
        } else {
          const data: GroupedTokenData = {
            name: consumedBy,
            tokenData: [element],
            amount: element.Amt,
          };
          group[consumedBy || ''] = count;
          count = count + 1;
          cnDTtlList.push(data);
        }
      });
    }
    return cnDTtlList;
  };

  const toggleHelper = (index: number) => {
    setExpandedSections(prev => {
      const newState: { [key: number]: boolean } = {};
      if (prev[index]) {
        return newState;
      } else {
        newState[index] = true;
        return newState;
      }
    });
  };

  const getFilteredData = (
    tokenData: CNDetailsItem[],
    search: string,
    page: number,
  ) => {
    let filtered = tokenData;
    if (search) {
      filtered = tokenData.filter(token => {
        const paymentDate = token.PaymentDate?.toString().toLowerCase() || '';
        const productName = token.ProductName?.toString().toLowerCase() || '';
        const tokenValue = token.Token?.toString().toLowerCase() || '';
        const searchLower = search.toLowerCase();
        return (
          paymentDate.includes(searchLower) ||
          productName.includes(searchLower) ||
          tokenValue.includes(searchLower)
        );
      });
    }
    return {
      data: filtered.slice(0, page * itemsPerPage),
      hasMore: filtered.length > page * itemsPerPage,
    };
  };

  const handleSearch = (index: number, text: string) => {
    setSearchStates(prev => ({ ...prev, [index]: text }));
    setPageStates(prev => ({ ...prev, [index]: 1 }));
  };

  const handleLoadMore = (index: number) => {
    setPageStates(prev => ({ ...prev, [index]: (prev[index] || 1) + 1 }));
  };

  const renderAccordionSection = (item: GroupedTokenData, index: number) => {
    const search = searchStates[index] || '';
    const page = pageStates[index] || 1;
    const { data: filteredData, hasMore } = getFilteredData(
      item.tokenData,
      search,
      page,
    );
    return (
      <View key={index} style={styles.accordionContainer}>
        <TouchableOpacity
          style={styles.accordionTouchable}
          onPress={() => toggleHelper(index)}
          activeOpacity={0.7}>
          <LinearGradient
            style={styles.accordionGradient}
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
            <View style={styles.accordionHeader}>
              <View style={styles.accordionTitleContainer}>
                <Icon
                  name="layer-group"
                  size={16}
                  color={Colors.full_white}
                  style={styles.accordionIcon}
                />
                <Text style={styles.accordionTitle}>{item.name || '--'}</Text>
              </View>
              <View style={styles.accordionVerticalDivider} />
              <View style={styles.accordionActionContainer}>
                <Text style={styles.accordionCount}>
                  Total:{' '}
                  <Icon name="rupee-sign" size={12} color={Colors.full_white} />{' '}
                  {item.amount || 0}
                </Text>
                <View style={styles.accordionArrowContainer}>
                  <Icon
                    name={
                      expandedSections[index] ? 'chevron-up' : 'chevron-down'
                    }
                    size={18}
                    color={Colors.full_white}
                  />
                </View>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>
        {expandedSections[index] && (
          <View style={styles.accordionBody}>
            {/* Search input with clear icon */}
            <View style={{ position: 'relative', marginBottom: 10 }}>
              <TextInput
                value={search}
                onChangeText={text => handleSearch(index, text)}
                placeholder="Search by date, product, or token..."
                style={{
                  backgroundColor: '#f3f6fa',
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderWidth: 1,
                  borderColor: '#e0e7ef',
                  fontSize: 14,
                  paddingRight: 36, // space for the icon
                }}
                placeholderTextColor="#888"
              />
              {search.length > 0 && (
                <TouchableOpacity
                  onPress={() => handleSearch(index, '')}
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: 0,
                    bottom: 0,
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '100%',
                  }}>
                  <Icon name="times-circle" size={18} color={Colors.RedColor} />
                </TouchableOpacity>
              )}
            </View>
            <View style={{ height: windowHeight * 0.57 }}>
              <ScrollView nestedScrollEnabled={true}>
                {filteredData.map((token, tokenIndex) => (
                  <React.Fragment key={tokenIndex}>
                    <View style={styles.tokenCard}>
                      <View style={{ flex: 1 }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginBottom: 2,
                          }}>
                          <Icon
                            name="calendar-alt"
                            size={13}
                            color={Colors.primary_shades_bg_3}
                            style={{ marginRight: 6 }}
                          />
                          <Text style={styles.paymentDate}>
                            {token.PaymentDate || '--'}
                          </Text>
                        </View>
                        <View
                          style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Icon
                            name="tag"
                            size={13}
                            color={Colors.primary_shades_bg_3}
                            style={{ marginRight: 6 }}
                          />
                          <Text style={styles.productName}>
                            {token.ProductName || '--'}
                          </Text>
                        </View>
                      </View>
                      <View style={{ alignItems: 'flex-end', minWidth: 80 }}>
                        <View
                          style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Icon
                            name="key"
                            size={12}
                            color={Colors.primary_shades_bg_3}
                            style={{ marginRight: 4 }}
                          />
                          <Text style={styles.tokenText}>
                            {token.Token || '--'}
                          </Text>
                        </View>
                        <Text style={styles.amountText}>
                          <Icon name="rupee-sign" size={14} color="#171515" />{' '}
                          {token.Amt || 0}
                        </Text>
                      </View>
                    </View>
                  </React.Fragment>
                ))}
                {hasMore && (
                  <TouchableOpacity
                    onPress={() => handleLoadMore(index)}
                    style={{ alignItems: 'center', marginVertical: 8 }}>
                    <Text
                      style={{
                        color: Colors.primary_shades_bg_3,
                        backgroundColor: Colors.primary_shades_bg_3 + '20',
                        paddingHorizontal: 10,
                        paddingVertical: 5,
                        borderRadius: 15,
                        fontWeight: 'bold',
                        borderWidth: 1,
                        borderColor: Colors.primary_shades_bg_3,
                        lineHeight: 20,
                      }}>
                      Load More
                    </Text>
                  </TouchableOpacity>
                )}
              </ScrollView>
            </View>
          </View>
        )}
      </View>
    );
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <View style={styles.accordionWrapper}>
          {[...Array(3)].map((_, idx) => (
            <ValueTokenCNDetailsShimmer key={idx} />
          ))}
        </View>
      );
    }
    if (groupedData.length === 0) {
      return (
        <View style={styles.noDataContainer}>
          <NoDataFound isApiCall={isApiCall} content="No Record Found" />
        </View>
      );
    }
    return (
      <ScrollView style={styles.contentContainer}>
        <View style={styles.accordionWrapper}>
          {groupedData.map((item, index) =>
            renderAccordionSection(item, index),
          )}
        </View>
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Value Token CN Details'}
        borderRadius={10}
      />
      <View style={styles.headerContainer}>
        <View style={styles.dateRangeCard}>
          <View style={styles.dateBlock}>
            <Icon
              name="calendar-alt"
              size={16}
              color={Colors.primary_shades_bg_3}
            />
            <Text style={styles.dateLabelValue}>From: {from_date}</Text>
          </View>
          <View style={styles.dateDivider}>
            <View style={styles.verticalLine} />
          </View>
          <View style={styles.dateBlock}>
            <Icon
              name="calendar-alt"
              size={16}
              color={Colors.primary_shades_bg_3}
            />
            <Text style={styles.dateLabelValue}>To: {to_date}</Text>
          </View>
        </View>
      </View>
      {renderContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    marginBottom: 5,
    alignItems: 'center',
    marginTop: 5,
  },
  dateRangeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f6fa',
    borderRadius: 28,
    paddingVertical: 5,
    paddingHorizontal: 22,
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_3,
    shadowColor: Colors.primary_shades_bg_3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    marginHorizontal: 12,
    alignSelf: 'stretch',
  },
  dateBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: 0,
    paddingVertical: 0,
    paddingHorizontal: 0,
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  dateDivider: {
    marginHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verticalLine: {
    width: 1.5,
    height: 28,
    backgroundColor: Colors.primary_shades_bg_3,
    borderRadius: 1,
    opacity: 0.5,
  },
  dateLabelValue: {
    fontSize: 12,
    color: Colors.primary_shades_bg,
    fontWeight: '700',
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 8,
  },
  contentContainer: {
    flex: 1,
    marginTop: 10,
  },
  accordionWrapper: {
    paddingHorizontal: 12,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 50,
  },
  accordionContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 6,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.13,
    shadowRadius: 12,
    borderWidth: 0,
  },
  accordionTouchable: {
    flex: 1,
  },
  accordionGradient: {
    borderRadius: 16,
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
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
    fontSize: 11,
    fontWeight: '600',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    flex: 1,
  },
  accordionActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  accordionCount: {
    fontSize: 11,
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
    backgroundColor: Colors.full_white,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  tokenCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.primary_tints_bg_10,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    marginTop: 0,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  paymentDate: {
    color: '#171515',
    fontWeight: 'bold',
    fontSize: 14,
  },
  productName: {
    color: Colors.primary_shades_bg,
    fontSize: 12,
    marginTop: 2,
  },
  tokenText: {
    color: '#626161',
    fontSize: 10,
    textAlign: 'right',
  },
  amountText: {
    color: '#171515',
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'right',
    marginTop: 2,
  },
  accordionVerticalDivider: {
    width: 1.5,
    height: 28,
    backgroundColor: Colors.full_white,
    opacity: 0.3,
    marginHorizontal: 12,
    borderRadius: 1,
  },
});

export default ValueTokenCNDetails;
