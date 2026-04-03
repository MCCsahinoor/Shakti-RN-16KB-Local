import { useState } from 'react';
import moment from 'moment';
import RNFS from 'react-native-fs';
import { Linking, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import React from 'react';
import { SchemeReconcilationRepository } from '../../../../infrastructure/repositories/AccountsWithBerger/SchemeReconcilationRepository';
import { GetSchemeReconcilationUseCase } from '../../../../domain/useCases/AccountsWithBerger/GetSchemeReconcilationUseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AppDispatch, RootState } from '../../../store';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { IGetSchemeReconcilationParams } from '../../../../domain/repositories/ISchemeReconcilationRepository';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import CustomMonthYearPicker from '../../../components/AllInputs/CustomMonthYearPicker';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { toggleFilter } from '../../../store/reducers/filterSlice';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { Colors, Fonts } from '../../../theme/theme';

const RedemptionStatus = ({ navigation }: any) => {
  const schemeReconcilationRepository = new SchemeReconcilationRepository();
  const getSchemeReconcilationUseCase = new GetSchemeReconcilationUseCase(
    schemeReconcilationRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [downloadingDealers, setDownloadingDealers] = useState<{
    [key: string]: boolean;
  }>({});
  const [selectedDate, setSelectedDate] = useState(new Date());
  const downloadAndOpenFile = async (url: string) => {
    if (url) {
      console.log('Downloading file:', url);
      const fileName = url.substring(url.lastIndexOf('/') + 1);
      const downloadPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

      try {
        const download = RNFS.downloadFile({
          fromUrl: url,
          toFile: downloadPath,
        });

        const response = await download.promise;
        console.log('Download complete');

        if (response.statusCode === 200) {
          await Linking.openURL(url);
        } else {
          throw new Error('Download failed');
        }
      } catch (err) {
        console.log('Download failed:', err);
        CommonToastModel('error', 'Failed to download file', 3000);
      } finally {
        // setDownloadingDealers(prev => ({
        //     ...prev,
        //     [dealerCode]: false,
        // }));
      }
    } else {
      console.log('Invalid file URL.');
      CommonToastModel('error', 'Invalid file URL', 3000);
      // setDownloadingDealers(prev => ({
      //     ...prev,
      //     [dealerCode]: false,
      // }));
    }
  };
  const GetSchemeReconcilation_Vr1 = async () => {
    try {
      //   setDownloadingDealers(prev => ({
      //     ...prev,
      //     [dealerCode]: true,
      //   }));
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        return;
      }

      const credentials: IGetSchemeReconcilationParams = {
        yr: moment(selectedDate).format('YYYY').toString(),
        mnth: moment(selectedDate).format('MM').toString(),
        selectDlr: userDetails.default_dlr_code,
      };
      console.log('Credentials:', credentials);
      const res = await getSchemeReconcilationUseCase.execute(credentials);
      console.log('Scheme reconcilation:', res);

      if (res && res.UserValid?.ValidUserYN === 'Y') {
        if (res.NoOfRecord !== 0) {
          const url = res.Msg.en;
          if (url) {
            await downloadAndOpenFile(url);
          } else {
            CommonToastModel('error', 'No file URL found', 3000);
            // setDownloadingDealers(prev => ({
            //   ...prev,
            //   [dealerCode]: false,
            // }));
          }
        } else {
          CommonToastModel('error', res.Msg.en || 'No records found', 3000);
          //   setDownloadingDealers(prev => ({
          //     ...prev,
          //     [dealerCode]: false,
          //   }));
        }
      } else {
        CommonToastModel('error', res.Msg.en || 'Invalid user', 3000);
        // setDownloadingDealers(prev => ({
        //   ...prev,
        //   [dealerCode]: false,
        // }));
      }
    } catch (error) {
      console.log('Error fetching scheme reconcilation:', error);
      CommonToastModel('error', 'Failed to fetch scheme reconciliation', 3000);
      //   setDownloadingDealers(prev => ({
      //     ...prev,
      //     [dealerCode]: false,
      //   }));
    }
  };
  const handlePress = () => {
    GetSchemeReconcilation_Vr1();
  };
  const filterItems: IFilterItem[] = [
    {
      id: 'monthYear',
      width: 'full',
      component: (
        <CustomMonthYearPicker
          value={selectedDate}
          onChange={setSelectedDate}
          minimumDate={new Date(2001, 0)}
          maximumDate={new Date(2030, 11)}
          placeholder="Select Month & Year"
          requiredStar={true}
        />
      ),
    },
  ];

  return (
    <>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Reedemption Status'}
        height={100}
      />
      <CustomFilters
        filterItems={filterItems}
        showLocalSearch={true}
        showOnlyLocalSearch={false}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      <View style={{ padding: 10 }}>
        <CustomButton
          title="Generate Scheme Redemption"
          onPress={handlePress}
          type="Flat"
          paddingVertical={14}
          paddingHorizontal={24}
          fontSize={16}
          bgColor={Colors.primary_shades_bg_5}
          fontFamily={Fonts.RobotoMedium}
          radius={8}
          isAPICall={false}
          disabled={false}
          useGradient={true}
          gradientColors={[
            Colors.primary_shades_bg_2,
            Colors.primary_shades_bg_5,
          ]}
          iconName="download"
          iconFamily="FontAwesome"
          iconPosition="left"
        />
      </View>
    </>
  );
};

export default RedemptionStatus;
