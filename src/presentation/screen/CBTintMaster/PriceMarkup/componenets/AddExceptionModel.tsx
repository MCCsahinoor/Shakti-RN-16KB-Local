import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  ViewStyle,
  Platform,
} from 'react-native';
import {Colors, Fonts} from '../../../../theme/theme';
import {ConfigBaseUseCase} from '../../../../../domain/useCases/CBTintMaster/PriceMarkup/ConfigBase.useCase';
import {CBTintConfigRepository} from '../../../../../infrastructure/repositories/CBTintMaster/PriceMarkup/CBTintConfig.repository';
import {CommonToastModel} from '../../../../utils/ToastMessageModel';
import {I_GetConfigBase_Res} from '../../../../../domain/repositories/CBTintMaster/ICBTintConfigRepository';
import CustomDropdown from '../../../../components/AllInputs/CustomDropdown';
import {ConfigBaseEntities} from '../../../../../domain/entities/CBTintMaster/CBTintConfig/ConfigBase.entities';
import {
  I_GetPackSize_Request,
  I_GetPackSize_Res,
} from '../../../../../domain/repositories/CBTintMaster/IFormulaAndQuoteRepositories';
import {GetPackSizeUseCase} from '../../../../../domain/useCases/CBTintMaster/FormulaAndQuote/GetPackSize.useCase';
import {FormulaAndQuoteRepository} from '../../../../../infrastructure/repositories/CBTintMaster/FormulaAndQuote/FormulaAndQuote.repository';
import CustomUltraTable from '../../../../components/CustomUltraTable';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {ScrollView} from 'react-native-gesture-handler';
import {GetConfigDetailsEntities} from '../../../../../domain/entities/CBTintMaster/CBTintConfig/CBTintConfig.entities';
import {SKUListEntities} from '../../../../../domain/entities/CBTintMaster/FormulaAndQuote/SKUList.entities';
import CustomUltraTableShimmer from '../../../../components/Shimmer/CustomUltraTableShimmer';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../../store/reducers/alertSlice';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../store';
import {TableColumn} from '../../../DashboardDetails/GetPageConfig';

interface CBTintConfigProps {
  dealerCode: string;
  defaultMargin: string;
  previousMargin: GetConfigDetailsEntities[];
  updateExceptionData: (item: SKUListEntities[]) => void;
}

type ExtendedTableColumn = TableColumn & {
  getCellStyle?: (rowIndex: number, data: SKUListEntities[]) => ViewStyle;
  renderCell?: (item: SKUListEntities) => React.ReactNode;
};

const CbTintConfigRepository = new CBTintConfigRepository();
const formulaAndQuoteRepository = new FormulaAndQuoteRepository();
const configBaseUseCase = new ConfigBaseUseCase(CbTintConfigRepository);
const getPackSizeUseCase = new GetPackSizeUseCase(formulaAndQuoteRepository);

const AddExceptionModel: React.FC<CBTintConfigProps> = ({
  dealerCode,
  defaultMargin,
  previousMargin,
  updateExceptionData,
}) => {
  const [shadecardDataList, setShadecardDataList] = useState<
    ConfigBaseEntities[]
  >([]);
  const [shadecardApiCalled, setShadecardApiCalled] = useState<boolean>(false);
  const [selectedType, setSelectedType] = useState<ConfigBaseEntities | null>(
    null,
  );
  const [packedData, setPackedData] = useState<SKUListEntities[]>([]);
  const [allReadyUpdatedPack, setAllReadyUpdatedPack] = useState<
    GetConfigDetailsEntities[]
  >([]);
  const [getDetailsLoader, setGetDetailsLoader] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    setAllReadyUpdatedPack(previousMargin);
  }, [previousMargin]);

  useEffect(() => {
    const getAccess = async () => {
      try {
        setShadecardApiCalled(true);
        const res: I_GetConfigBase_Res = await configBaseUseCase.execute({
          dealer_code: dealerCode,
        });
        if (res && res.NoOfRecord > 0) {
          setSelectedType(null);
          setShadecardDataList(res.data);
        } else {
          setShadecardDataList([]);
        }
      } catch (error: any) {
        CommonToastModel('error', error.message, 3000);
      } finally {
        setShadecardApiCalled(false);
      }
    };
    getAccess();
  }, [dealerCode]);

  useEffect(() => {
    if (selectedType) {
      setGetDetailsLoader(true);
      getPackSizes();
    }
  }, [selectedType, allReadyUpdatedPack]);

  const getPackSizes = async () => {
    try {
      const data: I_GetPackSize_Request = {
        dealer_code: dealerCode,
        base: selectedType?.PrdCode ?? '',
      };
      setPackedData([]);
      setGetDetailsLoader(true);
      const res: I_GetPackSize_Res = await getPackSizeUseCase.execute(data);
      if (res.data.length > 0) {
        const localData = res.data;
        localData.forEach((value, index) => {
          let getPrevIndex = allReadyUpdatedPack.findIndex(
            pack => pack.SkuCode === value.SKU_Code,
          );
          if (getPrevIndex !== -1) {
            localData[index].Margin = allReadyUpdatedPack[getPrevIndex].Margin;
            localData[index].addedStatus = true;
          }
        });
        const forAll = {
          SKU_Code: 'Use this value for all fields.',
          SKU_Desc: 'Apply to all',
          SKU_Pack_Size: 'all',
          Margin: null,
          addedStatus: false,
        };
        setPackedData([forAll, ...localData] as SKUListEntities[]);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 3000);
    } finally {
      setGetDetailsLoader(false);
    }
  };

  const TABLE_COLUMNS: ExtendedTableColumn[] = [
    {
      header: 'Base Name & Product Code',
      dataKey: 'PrdDesc',
      width: 2.1,
      cellType: 'TEXT' as const,
      renderCell: (item: SKUListEntities) => (
        <View>
          <Text
            style={{
              fontSize: 10,
              fontFamily: Fonts.PoppinsMedium,
              marginBottom: 2,
            }}>
            {item.SKU_Desc || 'N/A'}
          </Text>
          <Text style={{fontSize: 10, fontFamily: Fonts.PoppinsRegular}}>
            {item.SKU_Code || 'N/A'}
          </Text>
        </View>
      ),
    },
    {
      header: 'Margin (%)',
      dataKey: 'InvoiceNumber',
      width: 1,
      cellType: 'TEXT' as const,
      renderCell: (item: SKUListEntities) => (
        <TextInput
          style={styles.marginInput}
          value={item.Margin?.toString() || ''}
          onChangeText={text => onMarginChange(item, text)}
          keyboardType="numeric"
          placeholderTextColor={Colors.placeHolderColor}
        />
      ),
    },
    {
      header: 'Remove Exception',
      dataKey: 'Value',
      width: 0.8,
      cellType: 'TEXT' as const,
      renderCell: (item: SKUListEntities) => (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          {item.SKU_Pack_Size === 'all' ? (
            <TouchableOpacity
              style={[styles.actionButton, styles.addButton]}
              onPress={() => updateToAllException(item, 'update')}>
              <Ionicons
                name={'add-circle'}
                size={20}
                color={Colors.GreenColor}
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[
                styles.actionButton,
                item.addedStatus ? styles.deleteButton : styles.addButton,
              ]}
              onPress={() =>
                updateException(item, item.addedStatus ? 'Delete' : 'Add')
              }>
              <Ionicons
                name={item.addedStatus ? 'trash' : 'add-circle-outline'}
                size={item.addedStatus ? 15 : 20}
                color={item.addedStatus ? Colors.RedColor : Colors.GreenColor}
              />
            </TouchableOpacity>
          )}
        </View>
      ),
    },
  ];

  const updateToAllException = (
    item: SKUListEntities,
    action: 'update' | 'delete',
  ) => {
    if (action === 'update') {
      if (item.Margin !== null && item.Margin !== undefined) {
        dispatch(
          showAlertWithCallbacks({
            isVisible: true,
            headerText: 'Confirm Action',
            subHeaderText: 'Are you sure you want to update all fields?',
            confirmActionButtonText: 'Yes, Update',
            skipButtonText: 'No',
            allowSkip: true,
            iconName: 'alert',
            onConfirm: () => {
              const updatedPackedData = packedData.map(packItem => {
                return {
                  SKU_Code: packItem.SKU_Code,
                  SKU_Desc: packItem.SKU_Desc,
                  SKU_Pack_Size: packItem.SKU_Pack_Size,
                  Margin: item.Margin,
                  addedStatus: false,
                };
              });
              setPackedData(updatedPackedData as SKUListEntities[]);
            },
            onSkip: () => {
              dispatch(hideAlert());
            },
          }) as any,
        );
      } else {
        CommonToastModel('error', 'Margin is required', 3000);
      }
    }
  };

  const onMarginChange = (item: SKUListEntities, newMargin: string) => {
    if (packedData) {
      const updatedMarkup = packedData.map((markupItem: SKUListEntities) => {
        if (markupItem.SKU_Code === item.SKU_Code) {
          const updatedItem = {
            Margin: parseFloat(newMargin) || 0,
            SKU_Code: markupItem.SKU_Code,
            SKU_Desc: markupItem.SKU_Desc,
            SKU_Pack_Size: markupItem.SKU_Pack_Size,
          };
          return updatedItem;
        }
        return markupItem;
      });
      setPackedData(updatedMarkup as SKUListEntities[]);
    }
  };

  const updateException = (item: SKUListEntities, action: 'Delete' | 'Add') => {
    let checkIndex = allReadyUpdatedPack.findIndex(
      prd => prd.SkuCode === item.SKU_Code,
    );

    if (action === 'Add') {
      if (item.Margin !== null && item.Margin !== undefined) {
        if (checkIndex !== -1) {
          const updatedPack = [...allReadyUpdatedPack];
          updatedPack[checkIndex].Margin = item.Margin;
          setAllReadyUpdatedPack(updatedPack);
        } else {
          const updatedPackedData = packedData.map(packItem => {
            if (packItem.SKU_Code === item.SKU_Code) {
              return {...packItem, addedStatus: true};
            }
            return packItem;
          });
          setPackedData(updatedPackedData as SKUListEntities[]);
          updateExceptionData(updatedPackedData as SKUListEntities[]);
        }
      } else {
        CommonToastModel('error', 'Margin is required', 3000);
      }
    } else {
      const updatedPackedData = packedData.map(packItem => {
        if (packItem.SKU_Code === item.SKU_Code) {
          return {...packItem, margin: '', addedStatus: false};
        }
        return packItem;
      });
      setPackedData(updatedPackedData as SKUListEntities[]);

      if (checkIndex !== -1) {
        const updatedPack = [...allReadyUpdatedPack];
        updatedPack.splice(checkIndex, 1);
        setAllReadyUpdatedPack(updatedPack);
      }
    }
  };

  return (
    <ScrollView style={styles.container}>
      <CustomDropdown
        label="Find Base"
        dataList={shadecardDataList}
        selectedValue={selectedType}
        setSelectedValue={setSelectedType}
        lovValue={'PrdDesc'}
        requiredStar={true}
        showLoaderContent={shadecardApiCalled}
        readOnly={shadecardApiCalled}
        customRenderItem={(item: ConfigBaseEntities) => {
          return (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <View style={{marginLeft: 5}}>
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: Fonts.PoppinsMedium,
                    color: Colors.color_black,
                    lineHeight: 18,
                  }}>
                  {item.PrdDesc}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: Fonts.PoppinsRegular,
                    color: Colors.color_black,
                    lineHeight: 18,
                  }}>
                  {item.PrdCode}
                </Text>
              </View>
            </View>
          );
        }}
      />
      {getDetailsLoader ? (
        <CustomUltraTableShimmer
          showOpeningBalanceRow={true}
          headerColumnNo={TABLE_COLUMNS.length}
          tableRowNo={5}
          tableColumnNo={TABLE_COLUMNS.length}
        />
      ) : (
        <React.Fragment>
          {packedData && packedData.length > 0 && (
            <View style={styles.exceptionsContainer}>
              <Text style={styles.exceptionsTitle}>Selected Exceptions</Text>
              <CustomUltraTable
                data={packedData as SKUListEntities[]}
                columns={TABLE_COLUMNS}
                fontSize={10}
                rowHeight={55}
                autoAdjustRowHeight={true}
              />
            </View>
          )}
        </React.Fragment>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
    padding: 10,
  },
  exceptionsContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
    shadowColor: Colors.dark_black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  exceptionsTitle: {
    fontSize: 16,
    marginBottom: 0,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
  },
  marginInput: {
    width: '100%',
    fontSize: 13,
    color: Colors.textColor,
    paddingVertical: 5,
    paddingHorizontal: 0,
    textAlign: 'center',
    borderWidth: 1,
    borderColor: Colors.color_light_gray,
    borderRadius: 5,
    backgroundColor: Colors.full_white,
    lineHeight: Platform.OS === 'ios' ? 0 : 18,
    fontFamily: Fonts.PoppinsRegular,
  },
  actionButton: {
    padding: 5,
  },
  addButton: {
    borderRadius: 5,
  },
  deleteButton: {
    borderRadius: 5,
  },
});

export default AddExceptionModel;
