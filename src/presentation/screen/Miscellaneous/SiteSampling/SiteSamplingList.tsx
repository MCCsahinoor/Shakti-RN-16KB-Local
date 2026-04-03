import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../../theme/theme";
import CustomPageHeader from "../../../components/Header/CustomPageHeader";
import CustomFilters, { IFilterItem } from "../../../components/CustomFilters";
import CustomDateRangePicker from "../../../components/AllInputs/CustomDateRangePicker";
import { useState } from "react";
import moment from "moment";
import CustomButton from "../../../components/AllInputs/CustomButtons";
import { GetSiteSamplingListDataEntities } from "../../../../domain/entities/SiteSampling/GetSiteSamplingListData.entities";
import { AppDispatch, RootState } from "../../../store";
import { useDispatch, useSelector } from "react-redux";
import { toggleFilter } from '../../../store/reducers/filterSlice';
import { I_Get_Site_Sampling_List_Request, I_Get_Site_Sampling_List_Response } from "../../../../domain/repositories/ISiteSamplingRepository";
import { GetSiteSamplingListUseCase } from "../../../../domain/useCases/SiteSampling/GetSiteSamplingList.UseCase";
import { SiteSamplingRepository } from "../../../../infrastructure/repositories/SiteSampling/SiteSamplingRepository";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import ShimmerCard from "../IdeaLeads/Components/ShimmerCard";
import NoDataFound from "../../../components/NoDataFound";
import CustomFlatList from "../../../components/CustomFlatList";
import { useSearchAndLoadMore } from "../../../hooks/useSearchAndLoadMore";
import SiteSamplingListCard from "./Components/SiteSamplingListCard";
import { COMMON_APP_ROUTE_NAME } from "../../../routes/CommonAppRoutes";
import { SiteSamplingStyle } from "./SiteSamplingStyle";
import React from "react";

const SiteSamplingList = ({ navigation, route }: any) => {
    const { isOpen } = useSelector((state: RootState) => state.filter);
    const dispatch = useDispatch<AppDispatch>();
    const [isLoadingApi, setIsLoadingApi] = useState(false);
    const [isApiCall, setIsApiCall] = useState(false);
    const [fromDate, setFromDate] = useState(
        moment().subtract(1, 'day').format('DD-MM-YYYY'),
    );
    const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
    const [dateRangeVisible, setDateRangeVisible] = useState(false);
    const [siteSamplingList, setSiteSamplingList] = useState<GetSiteSamplingListDataEntities[]>([]);

    const siteSamplingListRepository = new SiteSamplingRepository();
    const siteSamplingListUseCase = new GetSiteSamplingListUseCase(siteSamplingListRepository);

    const handleReset = () => {
        setFromDate(moment().subtract(1, 'day').format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
        setDateRangeVisible(false);
    };

    const onSelectDateRange = (from: string, to: string) => {
        setFromDate(from);
        setToDate(to);
    };

    const { loadMoreData, hasMore, loadMore } = useSearchAndLoadMore(
        siteSamplingList,
        ['SampDisplayId'],
        { itemsPerPage: 10, initialPage: 1 },
    );

    const gotoSiteSampleDetails = (item: GetSiteSamplingListDataEntities) => {
        navigation.push('MainStack', {
            screen: 'SiteSamplingDetails',
            params: {
                siteSampling: item,
            },
        });
    };

    const handleSearch = async () => {

        try {
            setIsLoadingApi(true);
            setIsApiCall(true);
            const data: I_Get_Site_Sampling_List_Request = {
                FrmDt: moment(fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
                ToDt: moment(toDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
            };
            const res: I_Get_Site_Sampling_List_Response = await siteSamplingListUseCase.execute(
                data,
            );

            if (res.isValideUser === 'Y') {
                if (res.NoOfRecord > 0) {
                    setSiteSamplingList(res.data);
                } else {
                    setSiteSamplingList([]);
                }
            } else {
                CommonToastModel('error', res.Msg, 3000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 3000);
        } finally {
            setIsLoadingApi(false);
        }
    };

    const filterItems: IFilterItem[] = [
        {
            id: 'dateRange',
            width: 'full',
            component: (
                <CustomDateRangePicker
                    label="Date Range"
                    selectedFromDate={fromDate}
                    selectedToDate={toDate}
                    onSelectDateRange={onSelectDateRange}
                    isVisible={dateRangeVisible}
                    setIsVisible={setDateRangeVisible}
                    required={true}
                    defaultDateGap={7}
                    // minDate={moment().subtract(1, 'year').format('DD-MM-YYYY')}
                    maxDate={moment().format('DD-MM-YYYY')}
                />
            ),
        },
    ];

    const actionButtons = (
        <React.Fragment>
            <CustomButton
                title="Reset"
                onPress={handleReset}
                paddingVertical={8}
                paddingHorizontal={24}
                fontSize={14}
                disabled={isLoadingApi}
                isAPICall={false}
                radius={8}
                type="Stroked"
                bgColor={Colors.primary_shades_bg_5}
                iconName="refresh"
                iconFamily="FontAwesome"
            />
            <CustomButton
                title="Search"
                onPress={handleSearch}
                paddingVertical={8}
                paddingHorizontal={24}
                fontSize={14}
                disabled={isLoadingApi}
                isAPICall={false}
                radius={8}
                type="Flat"
                bgColor={Colors.primary_shades_bg_5}
                iconName="search"
                iconFamily="FontAwesome"
                useGradient={true}
                gradientColors={[
                    Colors.primary_shades_bg_2,
                    Colors.primary_shades_bg_5,
                ]}
            />
        </React.Fragment>
    );

    return (
        <View style={SiteSamplingStyle.mainContainer}>
            <CustomPageHeader
                navigation={navigation}
                headerTitle={'Site Sampling List'}
                height={100}
            />
            <CustomFilters
                filterItems={filterItems}
                actionButtons={actionButtons}
                showLocalSearch={false}
                disableLocalSearch={siteSamplingList.length === 0}
                isOpen={isOpen}
                onToggle={() => dispatch(toggleFilter())}
                title="Search Filters"
            />
            {isLoadingApi ? (
                Array.from({ length: 5 }).map((_, index) => (
                    <View key={index} style={{ padding: 10 }}>
                        <ShimmerCard />
                    </View>
                ))
            ) : siteSamplingList.length === 0 ? (
                <NoDataFound isApiCall={true} />
            ) : (
                <CustomFlatList
                    data={siteSamplingList}
                    isApiCall={isApiCall}
                    hasMore={hasMore}
                    onEndReached={loadMore}
                    showShimmer={isLoadingApi}
                    shimmerCount={5}
                    shimmerComponent={<ShimmerCard />}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    renderItem={({ item }) => (
                        <SiteSamplingListCard
                            item={item}
                            onPressDetails={() => gotoSiteSampleDetails(item)}
                        />
                    )}
                />
            )}
        </View>
    )
};

export default SiteSamplingList;