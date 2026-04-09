import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { useFocusEffect } from '@react-navigation/native';
import { AddressDetailsAgainstBillToUseCase } from '../../../../domain/useCases/AccountsWithBerger/AddressDetailsAgainstBillToUseCase';
import { DeliveryLocationRepository } from '../../../../infrastructure/repositories/AccountsWithBerger/DeliveryLocationRepository';
import { IDealerWiseBillItem } from '../../../../domain/entities/AccountsWithBerger/DealerWiseBillToList';
import {
  IBillToAddress,
  IDealerInfo,
} from '../../../../domain/entities/AccountsWithBerger/AddressDetailsAgainstBillTo';
import BillToAddressList from '../Components/DeliveryLocation/BillToAddressList';
import CustomFabButton from '../../../components/AllInputs/CustomFabButton';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import DealerInfoCard from '../Components/DeliveryLocation/DealerInfoCard';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import AddressListShimmer from '../Components/DeliveryLocation/AddressListShimmer';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { DeleteDealerDeliveryLocationUseCase } from '../../../../domain/useCases/AccountsWithBerger/DeleteDealerDeliveryLocationUseCase';

const DeliveryLocationDetails = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const { dealerInfo }: { dealerInfo: IDealerWiseBillItem } = route.params;
  const [addressDetails, setAddressDetails] = useState<IBillToAddress[]>([]);
  const [dealerDetails, setDealerDetails] = useState<IDealerInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch<AppDispatch>();
  const deliveryLocationRepository = new DeliveryLocationRepository();
  const addressDetailsAgainstBillToUseCase =
    new AddressDetailsAgainstBillToUseCase(deliveryLocationRepository);
  const deleteDealerDeliveryLocationUseCase =
    new DeleteDealerDeliveryLocationUseCase(deliveryLocationRepository);

  useFocusEffect(
    React.useCallback(() => {
      if (dealerInfo) {
        GetAddressDetailsAgainstBillTo(dealerInfo.dlr_bill_to);
      }
    }, [dealerInfo]),
  );

  const GetAddressDetailsAgainstBillTo = async (billToCode: string) => {
    try {
      setIsLoading(true);
      const response = await addressDetailsAgainstBillToUseCase.execute({
        BillToCode: billToCode,
      });
      if (response.isValid) {
        setAddressDetails(response.billToAddresses);
        setDealerDetails(response.dealerInfo);
      }
    } catch (error) {
      console.log('error', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteBillTo = async (ddl_id: string) => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Delete Delivery Location',
        subHeaderText:
          'Are you sure you want to delete this delivery location?',
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          DeleteBillTo(ddl_id);
        },
      }) as any,
    );
  };

  const DeleteBillTo = async (ddl_id: string) => {
    try {
      const response = await deleteDealerDeliveryLocationUseCase.execute({
        DdlId: ddl_id,
      });
      if (response.ValidUserYN == 'Y') {
        if (response.NoOfRecord !== 0) {
          CommonToastModel(
            'success',
            response.Msg || 'Delivery location deleted successfully',
            3000,
          );
          GetAddressDetailsAgainstBillTo(dealerInfo.dlr_bill_to);
        } else {
          CommonToastModel(
            'error',
            response.Msg || 'Failed to delete delivery location',
            2000,
          );
        }
      }
      dispatch(hideAlert());
    } catch (error) {
      console.log('error', error);
      dispatch(hideAlert());
    }
  };

  const goToDeliveryLocationInsert = () => {
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.DeliveryLocationInsert,
      params: {
        dealerDetails: dealerDetails,
        headerInfo: dealerInfo,
      },
    });
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Delivery Location'}
        borderRadius={10}
      />
      <View style={styles.dealerInfoContainer}>
        <DealerInfoCard dealerInfo={dealerInfo} />
      </View>
      {isLoading ? (
        <View style={styles.shimmerWrapper}>
          <CustomShimmerEffect
            count={3}
            customComponent={<AddressListShimmer />}
            height={80}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <BillToAddressList
          data={{ BillToAddressList: addressDetails }}
          onDeleteBillTo={handleDeleteBillTo}
        />
      )}
      <CustomFabButton
        onPress={() => {
          goToDeliveryLocationInsert();
        }}
        name="plus"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  shimmerWrapper: {
    marginHorizontal: 10,
  },
  dealerInfoContainer: {
    margin: 5,
  },
});

export default DeliveryLocationDetails;
