import React, {useEffect, useState} from 'react';
import {View, Text, Alert, Pressable, ViewStyle} from 'react-native';
import SectionHeader from '../../../components/Header/SectionHeader';
import CustomUltraTable from '../../../components/CustomUltraTable';
import IonIcon from 'react-native-vector-icons/Ionicons';
import {Colors, Fonts} from '../../../theme/theme';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {LastInvoiceRepository} from '../../../../infrastructure/repositories/LastInvoice/LastInvoiceRepository';
import {DebitNotesDetailsUsecase} from '../../../../domain/useCases/DashboardDetails/DreditNotesDetails.usecase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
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
interface IDeditNote {
  DocNo: string;
  SchemeId: string;
  Description: string;
}

export const HomeDebitNotes: React.FC<any> = ({
  data,
  navigation,
  isTopFiveLoading,
}) => {
  const debitNotesDetailsRepository = new LastInvoiceRepository();
  const getdebitNotesDetailsUseCase = new DebitNotesDetailsUsecase(
    debitNotesDetailsRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [getDNno, setDNno] = useState('');
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState<React.ReactNode>(null);
  const [debitNotes, setDebitNotes] = useState<IDeditNote[]>([]);
  const [loadingDebitNoteId, setLoadingDebitNoteId] = useState<string | null>(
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
      dataKey: 'DebitNoteDate',
      width: 1.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'DN No.',
      dataKey: 'DebitNoteNumber',
      width: 1.5,
      cellType: 'TEXT' as const,
      renderCell: (item: any) => (
        <Pressable
          onPress={() => handleDebitNotePress(item)}
          style={homeStyles.debitNotePressable}>
          <Text style={homeStyles.debitNoteText}>{item.DebitNoteNumber}</Text>

          {loadingDebitNoteId === item.DebitNoteNumber ? (
            <LottieView
              autoPlay
              loop
              style={homeStyles.debitNoteLottie}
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
      dataKey: 'DebitNoteAmount',
      width: 1.5,
      cellType: 'NUMBER' as const,
    },
  ];

  const handleDebitNotePress = async (item: any) => {
    try {
      await GetDebitNotesDetails(item.DNNo);
    } catch (error) {
      console.log('Error fetching debit note details:', error);
    }
  };

  const goDetail = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CommonDashboardDetailsPage,
      params: {
        pageName: 'DebitNotesDetail',
      },
    });
  };
  const showAlert = (title: string, message: React.ReactNode) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertVisible(true);
  };
  const GetDebitNotesDetails = async (getDNno: string) => {
    try {
      setLoadingDebitNoteId(getDNno);
      const data = await getdebitNotesDetailsUseCase.execute({
        dealerCode: userDetailsData.default_dlr_code,
        TrxNo: getDNno,
      });

      const formattedData = data.debitNotesDetails.map((item: any) => ({
        DocNo: item.DocNo,
        SchemeId: item.SchemeId,
        Description: item.Description,
      }));

      setDebitNotes(formattedData);

      if (formattedData.length > 0) {
        const note = formattedData[0];
        showAlert(
          'Debit Note Details',
          <View>
            <Text style={homeStyles.debitNoteAlertText}>
              <Text style={homeStyles.debitNoteAlertBoldText}>Doc No:</Text>{' '}
              {note.DocNo}
            </Text>
            <Text style={homeStyles.debitNoteAlertText}>
              <Text style={homeStyles.debitNoteAlertBoldText}>Scheme ID:</Text>{' '}
              {note.SchemeId}
            </Text>
            <Text style={homeStyles.debitNoteAlertText}>
              <Text style={homeStyles.debitNoteAlertBoldText}>
                Description:
              </Text>{' '}
              {note.Description || 'N/A'}
            </Text>
          </View>,
        );
      } else {
        showAlert('No debit Notes Found', '');
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setLoadingDebitNoteId(null);
    }
  };

  return (
    <View>
      <SectionHeader
        title="Debit Notes"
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
