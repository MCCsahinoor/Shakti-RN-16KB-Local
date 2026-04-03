import React, {useEffect, useState} from 'react';
import {View, Text, Alert, Pressable, ViewStyle} from 'react-native';
import SectionHeader from '../../../components/Header/SectionHeader';
import CustomUltraTable from '../../../components/CustomUltraTable';
import IonIcon from 'react-native-vector-icons/Ionicons';
import {Colors, Fonts} from '../../../theme/theme';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {LastInvoiceRepository} from '../../../../infrastructure/repositories/LastInvoice/LastInvoiceRepository';
import {CreditNotesDetailsUsecase} from '../../../../domain/useCases/DashboardDetails/CreditNotesDetails.usecase';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import CustomAlert from './Common/CustomAlert';
import LottieView from 'lottie-react-native';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import {homeStyles} from '../HomeStyle/Home.Style';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';
import {TableColumn} from '../../DashboardDetails/GetPageConfig';

type ExtendedTableColumn = TableColumn & {
  getCellStyle?: (rowIndex: number, data: any[]) => ViewStyle;
  renderCell?: (item: any) => React.ReactNode;
};
interface ICreditNote {
  DocNo: string;
  SchemeId: string;
  Description: string;
}

export const HomeCreditNotes: React.FC<any> = ({
  data,
  navigation,
  isTopFiveLoading,
}) => {
  const creditNotesDetailsRepository = new LastInvoiceRepository();
  const getcreditNotesDetailsUseCase = new CreditNotesDetailsUsecase(
    creditNotesDetailsRepository,
  );

  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState<React.ReactNode>(null);
  const [creditNotes, setCreditNotes] = useState<ICreditNote[]>([]);
  const [loadingCreditNoteId, setLoadingCreditNoteId] = useState<string | null>(
    null,
  );
  const {isLoading, userDetails, fetchUserDetails} = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);

  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  const TABLE_COLUMNS: ExtendedTableColumn[] = [
    {
      header: 'Date',
      dataKey: 'CreditNoteDate',
      width: 1.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'CN No.',
      dataKey: 'CreditNoteNumber',
      width: 1.5,
      cellType: 'TEXT' as const,
      renderCell: (item: any) => (
        <Pressable
          onPress={() => handleCreditNotePress(item)}
          style={homeStyles.pressableContainer}>
          <Text style={homeStyles.creditNoteText}>{item.CreditNoteNumber}</Text>

          {loadingCreditNoteId === item.CreditNoteNumber ? (
            <LottieView
              autoPlay
              loop
              style={homeStyles.lottieLoader}
              source={require('../../../assets/lotty/contentLoader.json')}
            />
          ) : (
            <IonIcon
              name="information-circle"
              size={16}
              color={Colors.primary_shades_bg_4}
            />
          )}
        </Pressable>
      ),
    },

    {
      header: 'Amount',
      dataKey: 'CreditNoteAmount',
      width: 1.5,
      cellType: 'NUMBER' as const,
    },
  ];

  const handleCreditNotePress = async (item: any) => {
    try {
      GetCreditNotesDetails(item.CreditNoteNumber);
    } catch (error) {
      console.log('Error fetching credit note details:', error);
    }
  };

  const goDetail = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CommonDashboardDetailsPage,
      params: {
        pageName: 'CreditNotesDetails',
      },
    });
  };

  const showAlert = (title: string, message: React.ReactNode) => {
    setAlertTitle(title);
    setAlertMessage(message);
  };

  const GetCreditNotesDetails = async (getCNno: string) => {
    try {
      setLoadingCreditNoteId(getCNno);
      const data = await getcreditNotesDetailsUseCase.execute({
        dealerCode: userDetailsData.default_dlr_code,
        TrxNo: getCNno,
      });

      const formattedData = data.creditNotesDetails.map((item: any) => ({
        DocNo: item.DocNo,
        SchemeId: item.SchemeId,
        Description: item.Description,
      }));

      setCreditNotes(formattedData);

      if (formattedData.length > 0) {
        const note = formattedData[0];
        showAlert(
          'Credit Note Details',
          <View>
            <Text style={homeStyles.alertText}>
              <Text style={homeStyles.alertBoldText}>Doc No:</Text> {note.DocNo}
            </Text>
            <Text style={homeStyles.alertText}>
              <Text style={homeStyles.alertBoldText}>Scheme ID:</Text>{' '}
              {note.SchemeId}
            </Text>
            <Text style={homeStyles.alertText}>
              <Text style={homeStyles.alertBoldText}>Description:</Text>{' '}
              {note.Description || 'N/A'}
            </Text>
          </View>,
        );
        setAlertVisible(true);
      } else {
        showAlert('No Credit Notes Found', '');
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setLoadingCreditNoteId(null);
    }
  };

  return (
    <View>
      <SectionHeader
        title="Credit Notes"
        directionUrl={true}
        goDetailsScreen={() => goDetail()}
      />
      <View style={homeStyles.container}>
        {isTopFiveLoading ? (
          <CustomUltraTableShimmer
            headerColumnNo={TABLE_COLUMNS.length as number}
            tableRowNo={5}
            tableColumnNo={TABLE_COLUMNS.length as number}
            showOpeningBalanceRow={false}
            showPagination={false}
          />
        ) : (
          <CustomUltraTable
            data={data}
            columns={TABLE_COLUMNS}
            fontSize={11}
            autoAdjustRowHeight={true}
          />
        )}
        <CustomAlert
          visible={alertVisible}
          title={alertTitle}
          message={alertMessage}
          onClose={() => setAlertVisible(false)}
        />
      </View>
    </View>
  );
};
