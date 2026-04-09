import React, {useState} from 'react';
import {View, Text, StyleSheet, TextInput} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {CreditStatusRepository} from '../../../../infrastructure/repositories/CreditStatus/CreditStatusRepository';
import {InsertUpdateDetailsUseCase} from '../../../../domain/useCases/CreditStatus/InsertUpdateDetails.UseCase';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomCards from '../../../components/CustomCards';
import {Colors, Fonts} from '../../../theme/theme';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomButtons from '../../../components/AllInputs/CustomButtons';
import {formatIndianCurrency} from '../../../utils/formatIndianCurrency';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../store';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';

const CreditStatusDetails = ({navigation, route}: any) => {
  const {scheme} = route.params;
  const schemeListRepository = new CreditStatusRepository();
  const [suggestedCrLimit, setSuggestedCrLimit] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);

  const handleSubmitConfirmation = async (value: string) => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Confirm Action',
        subHeaderText: 'Do you want to update the credit status?',
        confirmActionButtonText: 'Yes, Submit!',
        skipButtonText: 'Cancel',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          dispatch(hideAlert());
          handleSubmit(value);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const handleSubmit = async (value: string) => {
    if (!scheme) return;
    const payloadObj = {
      cr_limit: [
        {
          depot_code: scheme.depot_code,
          dealer_code: scheme.dealer_code,
          dealer_name: scheme.dealer_name,
          cr: Number(scheme.cr),
          os: Number(scheme.os),
          editablr_yn: 'Y',
          DistributorDealerLinkList: null,
          requested_limit: Number(value),
        },
      ],
    };
    const requestPayload = {
      jsonstr: JSON.stringify(payloadObj),
    };
    setIsSubmitLoading(true);
    const insertUpdateUseCase = new InsertUpdateDetailsUseCase(
      schemeListRepository,
    );
    try {
      const response = await insertUpdateUseCase.execute(requestPayload);
      if (response.ValidUserYN === 'Y') {
        const successMessage = response.Msg;
        CommonToastModel('success', successMessage, 5000);
        navigation.goBack();
      } else {
        CommonToastModel('error', 'Submit Error', 5000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsSubmitLoading(false);
    }
  };

  return (
    <>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Credit Status Details'}
        height={100}
      />
      <View style={styles.contentContainer}>
        <View style={styles.wrapper}>
          <CustomCards>
            <LinearGradient
              style={{borderRadius: 8}}
              colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
              <View style={styles.headerContainer}>
                <View style={styles.idContainer}>
                  <Icon
                    name="id-card"
                    size={14}
                    color={Colors.full_white}
                    style={styles.headerIcon}
                  />
                  <Text style={styles.idText}>{scheme.dealer_name}</Text>
                </View>
              </View>
            </LinearGradient>
            <View style={styles.detailsGrid}>
              <View style={styles.detailItem}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 2,
                  }}>
                  <Icon
                    name="store"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                    style={{marginRight: 6}}
                  />
                  <Text style={styles.detailLabel}>Dealer Code</Text>
                </View>
                <Text style={styles.detailValue}>{scheme.dealer_code}</Text>
              </View>

              <View style={styles.detailItem}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 2,
                  }}>
                  <Icon
                    name="warehouse"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                    style={{marginRight: 6}}
                  />
                  <Text style={styles.detailLabel}>Depot Code</Text>
                </View>
                <Text style={styles.detailValue}>{scheme.depot_code}</Text>
              </View>
              <View style={styles.detailItem}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 2,
                  }}>
                  <Icon
                    name="money-check"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                    style={{marginRight: 6}}
                  />
                  <Text style={styles.detailLabel}>Credit Limit</Text>
                </View>
                <Text style={styles.detailValue}>
                  {formatIndianCurrency(scheme.cr)}
                </Text>
              </View>
              <View style={styles.detailItem}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 2,
                  }}>
                  <Icon
                    name="money-check"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                    style={{marginRight: 6}}
                  />
                  <Text style={styles.detailLabel}>O/S</Text>
                </View>
                <Text style={styles.detailValue}>
                  {formatIndianCurrency(scheme.os)}
                </Text>
              </View>
              <View style={[styles.detailItem, styles.fullWidth]}>
                <Text style={styles.detailLabel1}>
                  Suggest New Credit Limit
                </Text>
                <CustomInputField
                  label="Enter amount"
                  placeholder="Enter amount"
                  keyboardType="numeric"
                  requiredStar={false}
                  value={suggestedCrLimit}
                  onChangeText={setSuggestedCrLimit}
                  isFloatingLabel={false}
                />
              </View>
            </View>

            <View style={styles.actionButtonsContainer}>
              <CustomButtons
                title="Submit"
                onPress={() => handleSubmitConfirmation(suggestedCrLimit)}
                isAPICall={isSubmitLoading}
                radius={6}
                fontSize={12}
                paddingVertical={8}
                paddingHorizontal={12}
                type="Raised"
                bgColor={Colors.primary_shades_bg}
                fontFamily={Fonts.PoppinsMedium}
                disabled={isSubmitLoading || !suggestedCrLimit}
              />
            </View>
          </CustomCards>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
    padding: 15,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 8,
    alignItems: 'center',
  },
  idContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 6,
    marginTop: -16,
  },
  idText: {
    fontSize: 13,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 18,
    width: '85%',
  },
  contentContainer: {
    //padding: 12,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
    padding: 10,
  },
  detailItem: {
    width: '50%',
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  fullWidth: {
    width: '100%',
    marginTop: 8,
  },
  detailLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.textColor,
    marginBottom: 2,
    fontFamily: Fonts.PoppinsRegular,
  },
  detailLabel1: {
    fontSize: 11,
    fontWeight: 'bold',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 13,
    color: Colors.textColor,
    opacity: 0.8,
    fontFamily: Fonts.PoppinsRegular,
    marginLeft: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.color_black,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 13,
    color: Colors.textColor,
    marginTop: 4,
  },
  actionButtonsContainer: {
    width: '100%',
    paddingBottom: 15,
    paddingHorizontal: 15,
  },
});

export default CreditStatusDetails;
