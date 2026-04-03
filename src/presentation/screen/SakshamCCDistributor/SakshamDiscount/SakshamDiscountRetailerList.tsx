import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomCards from '../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors, Fonts } from '../../../theme/theme';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {
  OrderEntryDiscountDetailRetailerItem,
  IOrderEntryDiscountDetailRetailerItem,
} from '../../../../domain/entities/SakshamCCDistributor/OrderEntryDiscountRetailerList.entities';
import { OrderEntryDiscountDetailItem } from '../../../../domain/entities/SakshamCCDistributor/OrderEntryDiscountList.entities';
import FontAwesome from 'react-native-vector-icons/FontAwesome6';

const DISCOUNT_STEP = 0.25;

interface SakshamDiscountRetailerListProps {
  prod_data: OrderEntryDiscountDetailItem;
  allItemsList: OrderEntryDiscountDetailItem[];
  allRtlrList: IOrderEntryDiscountDetailRetailerItem[];
  savedRtlrData?: Array<{
    d_dist_code: string;
    d_rtlr_code: string;
    d_brand_id: string;
    d_pergerntage: number | string;
    d_type_amt_percentage: string;
  }>;
  onClose: () => void;
  onSave: (data: {
    prod_data: OrderEntryDiscountDetailItem;
    allRtlrList: IOrderEntryDiscountDetailRetailerItem[];
    savedRtlrData: Array<{
      d_dist_code: string;
      d_rtlr_code: string;
      d_brand_id: string;
      d_pergerntage: number | string;
      d_type_amt_percentage: string;
    }>;
  }) => void;
}

const SakshamDiscountRetailerList: React.FC<
  SakshamDiscountRetailerListProps
> = ({
  prod_data,
  allItemsList,
  allRtlrList,
  savedRtlrData: initialSavedRtlrData,
  onClose,
  onSave,
}) => {
    const [retailerList, setRetailerList] = useState<
      OrderEntryDiscountDetailRetailerItem[]
    >([]);
    const [savedRtlrData, setSavedRtlrData] = useState<any[]>([]);
    const [userId, setUserId] = useState('');
    const getUserDetailsUseCase = useRef(
      new GetUserDetailsUseCase(new AuthRepository()),
    );

    // Initialize retailerList and savedRtlrData on mount
    useEffect(() => {
      // Deep clone all inputs to avoid mutation
      const clonedSavedRtlrData = initialSavedRtlrData
        ? JSON.parse(JSON.stringify(initialSavedRtlrData))
        : [];
      setSavedRtlrData(clonedSavedRtlrData);
      // Build retailerList from scratch using only allRtlrList and savedRtlrData
      const updatedRtlrList = (allRtlrList || []).map(
        (item: IOrderEntryDiscountDetailRetailerItem) => {
          // Always create a new object to avoid mutation
          const instance: OrderEntryDiscountDetailRetailerItem & {
            discount_percentage?: number;
            disc_type?: string;
          } = new OrderEntryDiscountDetailRetailerItem(item);
          // Find saved data for this retailer/brand
          const saved = clonedSavedRtlrData.find(
            (rtlr_data: any) =>
              rtlr_data.d_rtlr_code === instance.RetailerCode &&
              rtlr_data.d_brand_id === prod_data.BrandId,
          );
          if (saved) {
            instance.discount_percentage = Number(saved.d_pergerntage);
            instance.disc_type = saved.d_type_amt_percentage;
          } else {
            instance.discount_percentage = prod_data.Pergerntage ?? 0;
            instance.disc_type = prod_data.TypeAmtPercentage ?? '';
          }
          return instance;
        },
      );
      setRetailerList(updatedRtlrList);
      const userDetails = getUserDetailsUseCase.current.execute();
      setUserId(userDetails?.default_dlr_code || '');
    }, [allRtlrList, prod_data, initialSavedRtlrData]);

    // Helper to change discount, modeled after parent
    const changeDiscount = (item: any, delta: number) => {
      const newRetailerList = retailerList.map((it: any) => {
        if (
          it.RetailerCode === item.RetailerCode &&
          prod_data.BrandId === prod_data.BrandId
        ) {
          // Reconstruct the class instance to preserve getters
          const updated = new OrderEntryDiscountDetailRetailerItem({
            rtlr_code: it.RetailerCode,
            rtlr_name: it.RetailerName,
            listOrderEntryDiscountDtlsModel: it.ListOrderEntryDiscountDtlsModel,
          });
          (updated as any).discount_percentage = Math.max(
            0,
            Number(it.discount_percentage) + delta,
          );
          (updated as any).disc_type = it.disc_type;
          return updated;
        }
        return it;
      });
      // Update savedRtlrData accordingly
      let found = false;
      const newSavedRtlrData = savedRtlrData.map((rtlr_data: any) => {
        if (
          rtlr_data.d_rtlr_code === item.RetailerCode &&
          rtlr_data.d_brand_id === prod_data.BrandId
        ) {
          found = true;
          return {
            ...rtlr_data,
            d_pergerntage: Math.max(
              0,
              Number(item.discount_percentage) + delta,
            ).toFixed(2),
          };
        }
        return { ...rtlr_data };
      });
      if (!found) {
        newSavedRtlrData.push({
          d_dist_code: userId,
          d_rtlr_code: item.RetailerCode,
          d_brand_id: prod_data.BrandId,
          d_pergerntage: Math.max(
            0,
            Number(item.discount_percentage) + delta,
          ).toFixed(2),
          d_type_amt_percentage: item.disc_type,
        });
      }
      setRetailerList(newRetailerList);
      setSavedRtlrData(newSavedRtlrData);
    };

    // Add discount
    const addItem = (item: any) => {
      changeDiscount(item, DISCOUNT_STEP);
    };

    // Remove discount
    const removeItem = (item: any) => {
      if (item.discount_percentage > 0) {
        changeDiscount(item, -DISCOUNT_STEP);
      }
    };

    // Change discount type
    const rtlrDiscType = (item: any, value: string) => {
      const newRetailerList = retailerList.map((rtlr: any) => {
        if (rtlr.RetailerCode === item.RetailerCode) {
          // Reconstruct the class instance to preserve all properties including getters
          const updated = new OrderEntryDiscountDetailRetailerItem({
            rtlr_code: rtlr.RetailerCode,
            rtlr_name: rtlr.RetailerName,
            listOrderEntryDiscountDtlsModel: rtlr.ListOrderEntryDiscountDtlsModel,
          });
          (updated as any).discount_percentage = rtlr.discount_percentage;
          (updated as any).disc_type = value;
          return updated;
        }
        return rtlr;
      });
      let found = false;
      const newSavedRtlrData = savedRtlrData.map((rtlr_data: any) => {
        if (
          rtlr_data.d_rtlr_code === item.RetailerCode &&
          rtlr_data.d_brand_id === prod_data.BrandId
        ) {
          found = true;
          return {
            ...rtlr_data,
            d_type_amt_percentage: value,
          };
        }
        return { ...rtlr_data };
      });
      if (!found) {
        newSavedRtlrData.push({
          d_dist_code: userId,
          d_rtlr_code: item.RetailerCode,
          d_brand_id: prod_data.BrandId,
          d_pergerntage: Number(item.discount_percentage).toFixed(2),
          d_type_amt_percentage: value,
        });
      }
      setRetailerList(newRetailerList);
      setSavedRtlrData(newSavedRtlrData);
    };

    // Save and close
    const close = () => {
      if (onSave) {
        onSave({
          prod_data,
          allRtlrList,
          savedRtlrData,
        });
      }
      if (onClose) onClose();
    };

    return (
      <View style={styles.mainContainer}>
        <ScrollView
          contentContainerStyle={{
            gap: 10,
            paddingHorizontal: 10,
            paddingBottom: 10,
          }}
          showsVerticalScrollIndicator={false}>
          {retailerList.map((item: any, idx: number) => (
            <CustomCards key={item.RetailerCode}>
              <LinearGradient
                colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
                style={styles.cardHeaderGradient}>
                <View style={styles.headerContainer}>
                  <View style={styles.dealerContainer}>
                    <View style={styles.businessIconContainer}>
                      <View

                        style={styles.businessIconBackground}>
                        <FontAwesome
                          name="store"
                          size={16}
                          color={Colors.full_white}
                        />
                      </View>
                    </View>
                    <Text style={styles.rtlrName}>
                      {item.RetailerName} ({item.RetailerCode})
                    </Text>
                  </View>
                </View>
              </LinearGradient>
              <View style={styles.detailsSection}>
                <View style={styles.others}>
                  <View style={styles.dropdownContainer}>
                    <CustomDropdown
                      dataList={[
                        { label: 'Percentage (%)', value: 'P' },
                        { label: 'Amount/UOM (₹)', value: 'A' },
                      ]}
                      label={'Discount Type'}
                      setSelectedValue={(val: any) =>
                        rtlrDiscType(item, val?.value || '')
                      }
                      selectedValue={{
                        label:
                          item.disc_type === 'P'
                            ? 'Percentage (%)'
                            : item.disc_type === 'A'
                              ? 'Amount/UOM (₹)'
                              : '',
                        value: item.disc_type || '',
                      }}
                      lovValue="label"
                    />
                  </View>
                  <View style={styles.buttons}>
                    <TouchableOpacity
                      onPress={() => removeItem(item)}
                      style={[styles.iconButton, styles.iconButtonRed]}
                      activeOpacity={0.7}>
                      <Ionicons name="remove" size={22} color={Colors.RedColor} />
                    </TouchableOpacity>
                    <Text style={styles.discountValue}>
                      {Number(item.discount_percentage).toFixed(2)}
                    </Text>
                    <TouchableOpacity
                      onPress={() => addItem(item)}
                      style={[styles.iconButton, styles.iconButtonGreen]}
                      activeOpacity={0.7}>
                      <Ionicons name="add" size={22} color={Colors.GreenColor} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </CustomCards>
          ))}
        </ScrollView>
        <CustomButton
          title="SAVE"
          onPress={close}
          isAPICall={false}
          disabled={false}
          radius={0}
          fontSize={16}
          paddingVertical={14}
          paddingHorizontal={0}
          type="Flat"
          bgColor={Colors.primary_shades_bg_4}
          useGradient={true}
          gradientColors={[
            Colors.primary_shades_bg_3,
            Colors.primary_shades_bg_5,
          ]}
          iconName="send-o"
          iconFamily="FontAwesome"
          iconPosition="left"
        />
      </View>
    );
  };

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
    marginTop: 10,
  },
  cardHeaderGradient: {
    borderRadius: 8,
    minHeight: 48,
    justifyContent: 'center',
  },

  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  dealerContainer: {
    flex: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  businessIconContainer: {
    marginRight: 8,
  },
  businessIconBackground: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    backgroundColor: Colors.full_white + '20',
  },
  rtlrName: {
    fontSize: 13,
    lineHeight: 16,
    color: Colors.full_white,
    fontWeight: '600',
    width: '100%',
    fontFamily: Fonts.PoppinsMedium,
    flexWrap: 'wrap',
    flexShrink: 1,
  },
  detailsSection: {
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 10,
  },
  others: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  dropdownContainer: {
    flex: 1,
    marginRight: 12,
  },
  buttons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconButton: {
    width: 30,
    height: 30,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    marginHorizontal: 2,
    padding: 0,
  },
  iconButtonRed: {
    borderColor: Colors.RedColor,
    backgroundColor: Colors.RedColor + '15',
  },
  iconButtonGreen: {
    borderColor: Colors.GreenColor,
    backgroundColor: Colors.GreenColor + '15',
  },
  discountValue: {
    minWidth: 40,
    height: 32,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsSemiBold,
    marginHorizontal: 2,
    lineHeight: 32,
  },
});

export default SakshamDiscountRetailerList;
