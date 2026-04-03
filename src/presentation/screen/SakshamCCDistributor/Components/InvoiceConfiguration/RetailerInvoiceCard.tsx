import React from 'react';
import { View, Text } from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import CustomInputField from '../../../../components/AllInputs/CustomInputField';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import { InvoiceDetails } from '../../../../../domain/entities/SakshamCCDistributor/InvoiceDetails.entities';
import { Colors } from '../../../../theme/theme';

interface RetailerInvoiceCardProps {
  item: InvoiceDetails;
  idx: number;
  setInvoiceDetails: React.Dispatch<React.SetStateAction<InvoiceDetails[]>>;
  toggleAutoApproveYN: (idx: number) => void;
}

const RetailerInvoiceCard: React.FC<RetailerInvoiceCardProps> = ({
  item,
  idx,
  setInvoiceDetails,
  toggleAutoApproveYN,
}) => {
  return (
    <View style={{ marginBottom: 10 }}>
      <CustomCards>
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={{
            borderRadius: 8,
          }}>
          <View style={{
            flexDirection: 'row', alignItems: 'center', paddingVertical: 10,
            paddingHorizontal: 10,
          }}>
            <FontAwesome6
              name="store"
              size={16}
              color={Colors.full_white}
              style={{ marginRight: 8 }}
            />
            <Text
              style={{
                color: Colors.full_white,
                fontWeight: '600',
                fontSize: 12,
                letterSpacing: 0.2,
                fontFamily: 'Poppins-SemiBold',
                lineHeight: 18,
                flex: 1,
                flexShrink: 1,
              }}>
              {item.RetailerName} ({item.RetailerCode})
            </Text>
          </View>
        </LinearGradient>
        <View style={{ padding: 16, marginTop: 4 }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 8,
            }}>
            <CustomInputField
              label={'PAYMENT TERM'}
              value={item.PaymentTerm?.toString() || ''}
              onChangeText={(val: string) => {
                setInvoiceDetails(prev =>
                  prev.map((detail, detailIdx) =>
                    detailIdx === idx
                      ? new InvoiceDetails({
                        rtlr_name: detail.RetailerName,
                        dist_code: detail.DistributorCode,
                        rtlr_code: detail.RetailerCode,
                        payment_term: val === '' ? 0 : Number(val),
                        auto_approve_yn: detail.AutoApproveYN,
                        auto_approve_val_upto: detail.AutoApproveValUpto,
                        listOrderEntryDistConfigureGetDtlsModel:
                          detail.ListOrderEntryDistConfigureGetDtlsModel,
                      })
                      : detail,
                  ),
                );
              }}
              placeholder="Enter Here"
              keyboardType="numeric"
              readOnly={true}
              requiredStar={false}
              isFloatingLabel={false}
            />
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <BouncyCheckbox
              isChecked={item.AutoApproveYN === 'Y'}
              useBuiltInState={false}
              fillColor={Colors.GreenColor}
              unFillColor={Colors.GreenColor + '20'}
              iconStyle={{
                borderColor: Colors.GreenColor,
                borderRadius: 6,
              }}
              innerIconStyle={{ borderWidth: 2, borderRadius: 6 }}
              size={22}
              text="AUTO APPROVE"
              textStyle={{
                fontSize: 11,
                color: Colors.GreenColor,
                textDecorationLine: 'none',
                fontWeight: '600',
                fontFamily: 'Poppins-Medium',
                lineHeight: 18,
                paddingRight: 10,
              }}
              onPress={() => {
                toggleAutoApproveYN(idx);
              }}
            />
          </View>
          {item.AutoApproveYN === 'Y' && (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 8,
              }}>
              <CustomInputField
                label={'AUTO APPROVAL UPTO'}
                value={item.AutoApproveValUpto?.toString() || ''}
                onChangeText={(val: string) => {
                  setInvoiceDetails(prev =>
                    prev.map((detail, detailIdx) =>
                      detailIdx === idx
                        ? new InvoiceDetails({
                          rtlr_name: detail.RetailerName,
                          dist_code: detail.DistributorCode,
                          rtlr_code: detail.RetailerCode,
                          payment_term: detail.PaymentTerm,
                          auto_approve_yn: detail.AutoApproveYN,
                          auto_approve_val_upto:
                            val === '' ? null : Number(val),
                          listOrderEntryDistConfigureGetDtlsModel:
                            detail.ListOrderEntryDistConfigureGetDtlsModel,
                        })
                        : detail,
                    ),
                  );
                }}
                placeholder="Enter Here"
                keyboardType="numeric"
                requiredStar={true}
                isFloatingLabel={false}
              />
            </View>
          )}
        </View>
      </CustomCards>
    </View>
  );
};

export default RetailerInvoiceCard;
