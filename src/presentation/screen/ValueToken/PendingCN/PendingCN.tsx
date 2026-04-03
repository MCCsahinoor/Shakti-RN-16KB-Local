import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  TextInput,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { ValueTokenCNRepository } from '../../../../infrastructure/repositories/ValueToken/ValueTokenCNRepository';
import { PendingCNListVr1UseCase } from '../../../../domain/useCases/ValueToken/PendingCNListVr1UseCase';
import { useFocusEffect } from '@react-navigation/native';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {
  PendingCNListItem,
  PendingCNListVr1Response,
} from '../../../../domain/entities/ValueToken/PendingCNListVr1Response.entities';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import NoDataFound from '../../../components/NoDataFound';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { Colors, Fonts } from '../../../theme/theme';
import { formatIndianCurrency } from '../../../utils/formatIndianCurrency';
import ValueTokenCNDetailsShimmer from '../Components/ValueTokenCN/ValueTokenCNDetailsShimmer';

const windowHeight = Dimensions.get('window').height;

interface GroupedTokenData {
  name: string | null;
  tokenData: PendingCNListItem[];
  amount: number;
  isOpen: boolean;
  search: string;
  page: number;
}

export const PendingCN = ({ navigation }: { navigation: any }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [groupedList, setGroupedList] = useState<GroupedTokenData[]>([]);
  const [totalAmount, setTotalAmount] = useState<string>('0.00');
  const [isApiCall, setIsApiCall] = useState(false);

  const valueTokenCNRepository = new ValueTokenCNRepository();
  const pendingCNListVr1UseCase = new PendingCNListVr1UseCase(
    valueTokenCNRepository,
  );
  const authRepository = new AuthRepository();
  const userDetails = authRepository.getUserDetails();
  const itemsPerPage = 5;

  // Grouping logic
  const groupingCNLinst = (arr: PendingCNListItem[]): GroupedTokenData[] => {
    const group: { [key: string]: number } = {};
    let count = 0;
    const cnDTtlList: GroupedTokenData[] = [];
    if (arr && arr.length > 0) {
      arr.forEach(element => {
        const consumedBy = (element as any).ConsumedBy ?? 'Unknown';
        const amt = (element as any).Amt ?? 0;
        if (group.hasOwnProperty(consumedBy)) {
          cnDTtlList[group[consumedBy]].tokenData.push(element);
          cnDTtlList[group[consumedBy]].amount += amt;
        } else {
          const data: GroupedTokenData = {
            name: consumedBy,
            tokenData: [element],
            amount: amt,
            isOpen: false,
            search: '',
            page: 1,
          };
          group[consumedBy] = count;
          count = count + 1;
          cnDTtlList.push(data);
        }
      });
    }
    return cnDTtlList;
  };

  const fetchPendingCN = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const response: PendingCNListVr1Response =
        await pendingCNListVr1UseCase.execute({
          Dlr_Code: userDetails.default_dlr_code,
          // Dlr_Code: '1224394',
        });
      const list = response.List || [];
      const summary = response.Summary || [];
      setGroupedList(groupingCNLinst(list));
      let totAmt = '0.00';
      if (summary.length > 0) {
        const s = summary[0];
        const tot = (s as any).TotAmt ?? 0;
        totAmt = formatIndianCurrency(tot);
      }
      setTotalAmount(totAmt);
    } catch (error: any) {
      CommonToastModel('error', error?.message || 'Failed to fetch data', 4000);
      setGroupedList([]);
      setTotalAmount('0.00');
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchPendingCN();
    }, []),
  );

  // Filtering and pagination for each group
  const getFilteredData = (
    tokenData: PendingCNListItem[],
    search: string,
    page: number,
  ) => {
    let filtered = tokenData;
    if (search) {
      filtered = tokenData.filter(token => {
        const paymentDate =
          (token as any).PaymentDate?.toString().toLowerCase() || '';
        const productName =
          (token as any).ProductName?.toString().toLowerCase() || '';
        const tokenValue = (token as any).Token?.toString().toLowerCase() || '';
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

  const toggleAccordion = (index: number) => {
    setGroupedList(prev =>
      prev.map((item, i) => ({
        ...item,
        isOpen: i === index ? !item.isOpen : false,
      })),
    );
  };

  const handleSearch = (index: number, text: string) => {
    setGroupedList(prev =>
      prev.map((item, i) =>
        i === index ? { ...item, search: text, page: 1 } : item,
      ),
    );
  };

  const handleLoadMore = (index: number) => {
    setGroupedList(prev =>
      prev.map((item, i) =>
        i === index ? { ...item, page: item.page + 1 } : item,
      ),
    );
  };

  const renderAccordionSection = (item: GroupedTokenData, index: number) => {
    const { data: filteredData, hasMore } = getFilteredData(
      item.tokenData,
      item.search,
      item.page,
    );
    return (
      <View key={index} style={styles.accordionContainer}>
        <TouchableOpacity
          style={styles.accordionTouchable}
          onPress={() => toggleAccordion(index)}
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
                <Text style={styles.accordionTitle}>{item.name}</Text>
                <View style={styles.verticalBar} />
              </View>
              <View style={styles.accordionActionContainer}>
                <Text style={styles.accordionCount}>
                  Total:{' '}
                  <Icon name="rupee-sign" size={12} color={Colors.full_white} />{' '}
                  {formatIndianCurrency(item.amount)}
                </Text>
                <View style={styles.accordionArrowContainer}>
                  <Icon
                    name={item.isOpen ? 'chevron-up' : 'chevron-down'}
                    size={18}
                    color={Colors.full_white}
                  />
                </View>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>
        {item.isOpen && (
          <View style={styles.accordionBody}>
            {/* Search input with clear icon */}
            <View style={{ position: 'relative', marginBottom: 10 }}>
              <TextInput
                value={item.search}
                onChangeText={text => handleSearch(index, text)}
                placeholder="Search by date, product, or token..."
                style={styles.searchInput}
                placeholderTextColor="#888"
              />
              {item.search.length > 0 && (
                <TouchableOpacity
                  onPress={() => handleSearch(index, '')}
                  style={styles.clearIconContainer}>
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
                            {(token as any).PaymentDate}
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
                            {(token as any).ProductName}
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
                            {(token as any).Token}
                          </Text>
                        </View>
                        <Text style={styles.amountText}>
                          <Icon name="rupee-sign" size={14} color="#171515" />{' '}
                          {(token as any).Amt}
                        </Text>
                      </View>
                    </View>
                  </React.Fragment>
                ))}
                {hasMore && (
                  <TouchableOpacity
                    onPress={() => handleLoadMore(index)}
                    style={{ alignItems: 'center', marginVertical: 8 }}>
                    <Text style={styles.loadMoreBtn}>Load More</Text>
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
        <View style={{ ...styles.accordionWrapper, paddingTop: 12 }}>
          {[...Array(3)].map((_, idx) => (
            <ValueTokenCNDetailsShimmer key={idx} />
          ))}
        </View>
      );
    }
    if (groupedList.length === 0) {
      return (
        <View style={styles.noDataContainer}>
          <NoDataFound isApiCall={isApiCall} content="No Record Found" />
        </View>
      );
    }
    return (
      <>
        <View style={styles.headerContainer}>
          <View style={styles.totalAmountCard}>
            <Text style={styles.totalAmountLabel}>Total Amount:</Text>
            <Icon
              name="rupee-sign"
              size={15}
              color={Colors.primary_shades_bg_3}
            />
            <Text style={styles.totalAmountValue}>{totalAmount}</Text>
          </View>
        </View>
        <ScrollView style={styles.contentContainer}>
          <View style={styles.accordionWrapper}>
            {groupedList.map((item, index) =>
              renderAccordionSection(item, index),
            )}
          </View>
        </ScrollView>
      </>
    );
  };

  return (
    <View style={styles.container}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Value Token Pending CN'}
        borderRadius={10}
      />

      {renderContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.full_white,
  },
  headerContainer: {
    alignItems: 'center',
    marginTop: 12,
  },
  totalAmountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f6fa',
    borderRadius: 28,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_3,
    shadowColor: Colors.primary_shades_bg_3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    marginHorizontal: 12,
    marginBottom: 5,
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  totalAmountLabel: {
    fontSize: 13,
    color: Colors.primary_shades_bg,
    fontWeight: '700',
    fontFamily: Fonts.PoppinsSemiBold,
    marginRight: 8,
  },
  totalAmountValue: {
    fontSize: 13,
    color: Colors.primary_shades_bg,
    fontFamily: Fonts.PoppinsBold,
    marginLeft: 8,
    lineHeight: 18,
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
  shimmerCard: {
    backgroundColor: Colors.primary_tints_bg_10,
    borderRadius: 16,
    marginBottom: 12,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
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
    fontSize: 12,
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
  searchInput: {
    backgroundColor: '#f3f6fa',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#e0e7ef',
    fontSize: 12,
    paddingRight: 36,
  },
  clearIconContainer: {
    position: 'absolute',
    right: 10,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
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
    fontSize: 13,
  },
  productName: {
    color: Colors.primary_shades_bg,
    fontSize: 11,
    marginTop: 2,
  },
  tokenText: {
    color: '#626161',
    fontSize: 10,
    textAlign: 'right',
  },
  amountText: {
    color: '#171515',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'right',
    marginTop: 2,
  },
  loadMoreBtn: {
    color: Colors.primary_shades_bg_3,
    backgroundColor: Colors.primary_shades_bg_3 + '20',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    fontWeight: 'bold',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_3,
    lineHeight: 20,
  },
  verticalBar: {
    width: 1,
    height: 24,
    backgroundColor: '#fff',
    opacity: 0.5,
    marginHorizontal: 12,
    alignSelf: 'center',
  },
});

export default PendingCN;
