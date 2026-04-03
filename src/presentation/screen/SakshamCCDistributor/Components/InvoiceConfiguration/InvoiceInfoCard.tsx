import React from 'react';
import {View, Text} from 'react-native';
import CustomDropdown from '../../../../components/AllInputs/CustomDropdown';
import CustomInputField from '../../../../components/AllInputs/CustomInputField';
import {InvoiceHeader} from '../../../../../domain/entities/SakshamCCDistributor/InvoiceHeader.entities';

interface InvoiceInfoCardProps {
  invoiceHeader: InvoiceHeader | null;
  setInvoiceHeader: React.Dispatch<React.SetStateAction<InvoiceHeader | null>>;
}

const InvoiceInfoCard: React.FC<InvoiceInfoCardProps> = ({
  invoiceHeader,
  setInvoiceHeader,
}) => {
  return (
    <View style={{padding: 16}}>
      <View style={{marginBottom: 8}}>
        <Text
          style={{
            fontSize: 11,
            marginBottom: 4,
            fontFamily: 'Poppins-Medium',
            lineHeight: 18,
            letterSpacing: 0.2,
          }}>
          Do you want Invoice from app?
        </Text>
        <CustomDropdown
          label={'Do you want Invoice from app?'}
          dataList={[
            {id: 'Y', name: 'YES'},
            {id: 'N', name: 'NO'},
          ]}
          selectedValue={{
            id: invoiceHeader?.ApplicationInvoiceYN || '',
            name:
              invoiceHeader?.ApplicationInvoiceYN === 'Y'
                ? 'YES'
                : invoiceHeader?.ApplicationInvoiceYN === 'N'
                ? 'NO'
                : '',
          }}
          setSelectedValue={val => {
            setInvoiceHeader(prev =>
              prev
                ? new InvoiceHeader({
                    dist_code: prev.DistCode,
                    application_invoice_yn: val?.id || '',
                    series: prev.Series,
                    start_no: prev.StartNo,
                    logo: prev.Logo,
                    listOrderEntryDistConfigureGetDetailsModel:
                      prev.ListOrderEntryDistConfigureGetDetailsModel,
                  })
                : prev,
            );
          }}
          lovValue={'name'}
          placeholder={'Select'}
          requiredStar={true}
        />
      </View>
      {invoiceHeader?.ApplicationInvoiceYN === 'Y' && (
        <>
          <CustomInputField
            label={'SERIES'}
            value={invoiceHeader?.Series || ''}
            onChangeText={(val: string) =>
              setInvoiceHeader(prev =>
                prev
                  ? new InvoiceHeader({
                      dist_code: prev.DistCode,
                      application_invoice_yn: prev.ApplicationInvoiceYN,
                      series: val,
                      start_no: prev.StartNo,
                      logo: prev.Logo,
                      listOrderEntryDistConfigureGetDetailsModel:
                        prev.ListOrderEntryDistConfigureGetDetailsModel,
                    })
                  : prev,
              )
            }
            placeholder={'Invoice Series'}
            maxLength={6}
            readOnly={invoiceHeader?.Series ? true : false}
            requiredStar={true}
            isFloatingLabel={false}
          />
          <CustomInputField
            label={'START NUMBER'}
            value={invoiceHeader?.StartNo?.toString() || ''}
            onChangeText={(val: string) =>
              setInvoiceHeader(prev =>
                prev
                  ? new InvoiceHeader({
                      dist_code: prev.DistCode,
                      application_invoice_yn: prev.ApplicationInvoiceYN,
                      series: prev.Series,
                      start_no:
                        val === '' ? 0 : Number(val.replace(/[^0-9]/g, '')),
                      logo: prev.Logo,
                      listOrderEntryDistConfigureGetDetailsModel:
                        prev.ListOrderEntryDistConfigureGetDetailsModel,
                    })
                  : prev,
              )
            }
            placeholder={'Invoice Start Number'}
            keyboardType={'numeric'}
            readOnly={invoiceHeader?.StartNo ? true : false}
            requiredStar={true}
            isFloatingLabel={false}
          />
        </>
      )}
    </View>
  );
};

export default InvoiceInfoCard;
