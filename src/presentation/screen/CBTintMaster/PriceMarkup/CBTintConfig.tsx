import React, { useEffect, useState } from 'react';
import {
    View,
    StyleSheet,
    ScrollView,
    Text,
    TouchableOpacity,
    TextInput,
    ViewStyle
} from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { I_CheckAccess_Req, I_CheckAccess_Res } from '../../../../domain/repositories/CBTintMaster/IFormulaAndQuoteRepositories';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { showAlertWithCallbacks, hideAlert } from '../../../store/reducers/alertSlice';
import { useUserDetails } from '../../../hooks/userDetailsHooks';
import { FormulaAndQuoteRepository } from '../../../../infrastructure/repositories/CBTintMaster/FormulaAndQuote/FormulaAndQuote.repository';
import { GetAccessUseCase } from '../../../../domain/useCases/CBTintMaster/FormulaAndQuote/GetAccrss.useCase';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../store';
import { PriceMarkupUseCase } from '../../../../domain/useCases/CBTintMaster/PriceMarkup/PriceMarkup.useCase';
import { CBTintConfigRepository } from '../../../../infrastructure/repositories/CBTintMaster/PriceMarkup/CBTintConfig.repository';
import { I_GetConfigDetails_Req, I_GetConfigDetails_Res, I_InsertConfigDetails_Req, I_InsertConfigDetails_Res } from '../../../../domain/repositories/CBTintMaster/ICBTintConfigRepository';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomUltraTable from '../../../components/CustomUltraTable';
import { InsertConfigDetailsUseCase } from '../../../../domain/useCases/CBTintMaster/PriceMarkup/InsertConfigDetails.useCase';
import CustomFullPageModal from '../../../components/CustomFullPageModal';
import AddExceptionModel from './componenets/AddExceptionModel';
import { GetConfigDetailsEntities } from '../../../../domain/entities/CBTintMaster/CBTintConfig/CBTintConfig.entities';
import { SKUListEntities } from '../../../../domain/entities/CBTintMaster/FormulaAndQuote/SKUList.entities';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';
import { TableColumn } from '../../DashboardDetails/GetPageConfig';

const formulaAndQuoteRepository = new FormulaAndQuoteRepository();
const getAccessUseCase = new GetAccessUseCase(formulaAndQuoteRepository);
const priceMarkupRepo = new CBTintConfigRepository();
const priceMarkupUseCase = new PriceMarkupUseCase(priceMarkupRepo);
const insertConfigDetailsUseCase = new InsertConfigDetailsUseCase(priceMarkupRepo);

interface CBTintConfigProps {
    navigation: any;
}

type ExtendedTableColumn = TableColumn & {
    getCellStyle?: (rowIndex: number, data: GetConfigDetailsEntities[]) => ViewStyle;
    renderCell?: (item: GetConfigDetailsEntities) => React.ReactNode;
};

const CBTintConfig: React.FC<CBTintConfigProps> = ({ navigation }) => {

    const [userDetailsData, setUserDetailsData] = useState<any>(null);
    const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
    const [value, setValue] = useState('');
    const [errors, setErrors] = useState('');
    const dispatch = useDispatch<AppDispatch>();
    const [marginMarkup, setMarginMarkup] = useState<GetConfigDetailsEntities[]>([]);
    const [getDetailsLoader, setGetDetailsLoader] = useState(false);
    const [submitLoader, setSubmitLoader] = useState(false);
    const [marginConfigurationModal, setMarginConfigurationModal] = useState(false);

    const TABLE_COLUMNS: ExtendedTableColumn[] = [
        {
            header: 'Base Name & Product Code',
            dataKey: 'PrdDesc',
            width: 2.1,
            cellType: 'TEXT' as const,
            renderCell: (item: GetConfigDetailsEntities) => (
                <View>
                    <Text style={{ fontSize: 10, fontFamily: Fonts.PoppinsMedium }}>
                        {item.PrdDesc || 'N/A'}
                    </Text>
                    <Text style={{ fontSize: 10, fontFamily: Fonts.PoppinsRegular }}>
                        {item.SkuCode || 'N/A'}
                    </Text>
                </View>
            )
        },
        {
            header: 'Margin (%)',
            dataKey: 'InvoiceNumber',
            width: 1,
            cellType: 'TEXT' as const,
            renderCell: (item: GetConfigDetailsEntities) => (
                <TextInput
                    style={styles.marginInput}
                    value={item.Margin?.toString() || ''}
                    onChangeText={(text) => onMarginChange(item, text)}
                    keyboardType="numeric"
                    placeholder="0.00"
                    placeholderTextColor={Colors.placeHolderColor}
                />
            )
        },
        {
            header: 'Remove Exception',
            dataKey: 'Value',
            width: 0.8,
            cellType: 'TEXT' as const,
            renderCell: (item: GetConfigDetailsEntities) => (
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                    <TouchableOpacity style={[styles.actionButton, styles.deleteButton]} onPress={() => updateException(item, 'Delete')}>
                        <Ionicons name={'trash-outline'} size={15} color={Colors.RedColor} />
                    </TouchableOpacity>
                </View>
            )
        },
    ];

    useEffect(() => {
        if (!userDetailsData) {
            fetchUserDetails();
            setUserDetailsData(userDetails);
        }
    }, [userDetails, isLoading]);


    // Fetch Shadecard
    useEffect(() => {
        fetchAccessRequest();
        setGetDetailsLoader(true);
    }, [userDetailsData]);



    const fetchAccessRequest = async () => {
        if (userDetailsData) {
            try {
                const data: I_CheckAccess_Req = {
                    "dealer_code": userDetailsData.default_dlr_code,
                    // "dealer_code": "59615",
                }
                const res: I_CheckAccess_Res = await getAccessUseCase.execute(data);
                if (res.data.length > 0) {
                    if (res.data[0].ValidateStatus === '0') {
                        dispatch(
                            showAlertWithCallbacks({
                                isVisible: true,
                                headerText: 'Confirm Action',
                                subHeaderText: res.data[0].Msg,
                                confirmActionButtonText: 'OK',
                                skipButtonText: 'No',
                                allowSkip: false,
                                iconName: 'alert',
                                onConfirm: () => {
                                    navigation.navigate('DrawerStack', { screen: COMMON_APP_ROUTE_NAME.HomeScreen });
                                },
                                onSkip: () => {
                                    dispatch(hideAlert());
                                },
                            }) as any,
                        );
                    } else {
                        getConfigDetails();
                    }
                }
            } catch (error) {
                console.log(error);
            } finally {
                setGetDetailsLoader(false);
            }
        }
    };


    const getConfigDetails = async () => {
        try {
            setGetDetailsLoader(true);
            const data: I_GetConfigDetails_Req = {
                "dealer_code": userDetailsData.default_dlr_code,
            }
            const res: I_GetConfigDetails_Res = await priceMarkupUseCase.execute(data);
            if (res && res.ValidUserYN === 'Y') {
                console.log(res, 'res');
                setErrors('');
                if (res.defaultMargin.length > 0) setValue(res.defaultMargin[0].Margin.toString());
                if (res.otherMargin.length > 0) setMarginMarkup(res.otherMargin);
            } else {
                setValue("")
                setMarginMarkup([])
                CommonToastModel('error', res.Msg, 3000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 3000);
        } finally {
            setGetDetailsLoader(false);
        }
    }


    const onChange = (text: string) => {
        setValue(text);
        setErrors('');
    }

    const onMarginChange = (item: GetConfigDetailsEntities, newMargin: string) => {
        if (marginMarkup) {
            const updatedMarkup = marginMarkup.map((markupItem: GetConfigDetailsEntities) => {
                if (markupItem.SkuCode === item.SkuCode) {
                    const updatedItem = {
                        ...markupItem,
                        Margin: parseFloat(newMargin) || null,
                        SkuCode: markupItem.SkuCode,
                        PrdDesc: markupItem.PrdDesc,
                    };
                    return updatedItem;
                }
                return markupItem;
            });
            setMarginMarkup(updatedMarkup as GetConfigDetailsEntities[]);
        }
    }

    const updateException = (item: GetConfigDetailsEntities, action: 'Delete') => {
        if (marginMarkup && action === 'Delete') {
            const updatedMarkup = marginMarkup.filter((markupItem: GetConfigDetailsEntities) => markupItem.SkuCode !== item.SkuCode);
            setMarginMarkup(updatedMarkup);
        }
    }

    const finalSubmit = () => {
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Confirm Action',
                subHeaderText: 'Are you sure you want to submit this exceptions?',
                confirmActionButtonText: 'Yes',
                skipButtonText: 'No',
                allowSkip: true,
                iconName: 'alert',
                onConfirm: () => {
                    handelFInalSubmit();
                },
                onSkip: () => {
                    dispatch(hideAlert());
                },
            }) as any,
        );
    }

    const handelFInalSubmit = async () => {
        try {
            setSubmitLoader(true);
            let data = [{ mc_sku_code: '', mc_margin: Number(value) > 0 ? Number(value) : 0 }]
            marginMarkup.map((item: GetConfigDetailsEntities) => {
                if (item.Margin !== null && typeof item.Margin == 'number') {
                    data.push({ mc_sku_code: item.SkuCode, mc_margin: item.Margin })
                }
            })
            const insertData: I_InsertConfigDetails_Req = {
                "dealer_code": userDetailsData.default_dlr_code,
                "jsonstr": JSON.stringify(data)
            }
            const res: I_InsertConfigDetails_Res = await insertConfigDetailsUseCase.execute(insertData);
            if (res && res.NoOfRecord > 0) {
                CommonToastModel('success', res.Msg, 3000);
                setTimeout(() => {
                    navigation.replace('DrawerStack', { screen: COMMON_APP_ROUTE_NAME.HomeScreen });
                }, 2500);
            } else {
                CommonToastModel('error', res.Msg, 3000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 3000);
        } finally {
            setSubmitLoader(false);
        }
    }


    const confirmAction = () => {
        if (value === '') {
            setErrors('Default margin is required');
            return;
        }
        setErrors('');
        setMarginConfigurationModal(true);
    }

    const updateExceptionData = (item: SKUListEntities[]) => {
        const filteredItems = item.find((product) => product.addedStatus !== false);
        const changeData = {
            PrdDesc: filteredItems?.SKU_Desc,
            SkuCode: filteredItems?.SKU_Code,
            AddedStatus: true,
            Margin: filteredItems?.Margin
        }
        console.log(filteredItems, 'filteredItems');
        const data = [...marginMarkup, changeData]
        console.log(data, 'data');
        setMarginMarkup(data as GetConfigDetailsEntities[])
    }


    return (
        <View style={styles.container}>
            <View style={{ backgroundColor: Colors.primary_shades_bg_5, borderBottomLeftRadius: 10, borderBottomRightRadius: 10 }}>
                <CustomPageHeader
                    navigation={navigation}
                    headerTitle={'CB Tint Config'}
                    borderRadius={10}
                />
                <View style={{ padding: 10, paddingBottom: 20 }}>
                    <CustomInputField
                        label="Default margin (%)"
                        requiredStar={true}
                        value={value}
                        onChangeText={onChange}
                        error={errors}
                        isFloatingLabel={false}
                        keyboardType={'numeric'}
                    />
                    <CustomButton
                        title={'Manage Exceptions'}
                        onPress={() => confirmAction()}
                        type={'Flat'}
                        key={'skip'}
                        paddingVertical={11}
                        paddingHorizontal={5}
                        fontSize={13}
                        disabled={getDetailsLoader}
                        bgColor={Colors.primary_shades_bg_2}
                        isAPICall={false}
                        radius={8}
                        useGradient={true}
                        gradientColors={[
                            Colors.primary_shades_bg_2,
                            Colors.primary_shades_bg_2,
                        ]}
                    />
                </View>
            </View>
            <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
                {getDetailsLoader ? (
                    <CustomUltraTableShimmer
                        showOpeningBalanceRow={true}
                        headerColumnNo={TABLE_COLUMNS.length}
                        tableRowNo={5}
                        tableColumnNo={TABLE_COLUMNS.length}
                    />
                ) : (
                    <React.Fragment>
                        {marginMarkup && marginMarkup.length > 0 && (
                            <View style={styles.exceptionsContainer}>
                                <Text style={styles.exceptionsTitle}>Selected Exceptions</Text>
                                <CustomUltraTable
                                    data={marginMarkup}
                                    columns={TABLE_COLUMNS}
                                    fontSize={10}
                                    rowHeight={50}
                                />
                            </View>
                        )}
                    </React.Fragment>
                )}
            </ScrollView>
            {!getDetailsLoader && marginMarkup.length > 0 && (
                <View style={{ width: '100%' }}>
                    <CustomButton
                        title="SUBMIT"
                        onPress={() => finalSubmit()}
                        isAPICall={isLoading}
                        disabled={isLoading}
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
            )}

            {(userDetailsData && value && marginMarkup) && (
                <CustomFullPageModal
                    visible={marginConfigurationModal}
                    onClose={() => setMarginConfigurationModal(false)}
                    title={'Add Exception'}
                    headerIconFamily="MaterialCommunityIcons"
                    headerIconName="cube-outline">
                    <AddExceptionModel
                        dealerCode={userDetailsData.default_dlr_code}
                        defaultMargin={value}
                        previousMargin={marginMarkup}
                        updateExceptionData={updateExceptionData}
                    />
                </CustomFullPageModal>
            )}


        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.pageBackground,
    },
    contentContainer: {
        flex: 1,
        padding: 10,
    },
    exceptionsContainer: {
        backgroundColor: Colors.full_white,
        borderRadius: 8,
        padding: 10,
        marginTop: 10,
        shadowColor: Colors.dark_black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    exceptionsTitle: {
        fontSize: 16,
        marginBottom: 5,
        color: Colors.textColor,
        fontFamily: Fonts.PoppinsMedium
    },
    tableHeader: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 5,
        paddingBottom: 5,
        borderBottomWidth: 1,
        borderBottomColor: Colors.color_light_gray,
    },
    headerCell: {
        paddingVertical: 5,
        paddingHorizontal: 10,
    },
    headerText: {
        fontSize: 13,
        fontWeight: 'bold',
        color: Colors.textColor,
    },
    tableRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: Colors.color_light_gray,
    },
    cell: {
        paddingVertical: 5,
        paddingHorizontal: 10,
    },
    productName: {
        fontSize: 13,
        color: Colors.textColor,
    },
    productCode: {
        fontSize: 12,
        color: Colors.lightGreyText,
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
        lineHeight: 15,
        fontFamily: Fonts.PoppinsRegular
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

export default CBTintConfig;
