import { Text, View } from "react-native"
import CustomInnerPageHeader from "../../components/Header/CustomInnerPageHeader";
import { useUserDetails } from "../../hooks/userDetailsHooks";
import { useCallback, useEffect, useState } from "react";
import { ExecutiveAttendanceApprovalUseCase } from "../../../domain/useCases/ExecutiveAttendanceApproval/ExecutiveAttendanceApproval.useCase";
import { ExecutiveAttendanceApprovalRepository } from "../../../infrastructure/repositories/ExecutiveAttendanceApproval/ExecutiveAttendanceApproval.repositories";
import { CommonToastModel } from "../../utils/ToastMessageModel";
import { ExecutiveAttendanceApprovalEntity } from "../../../domain/entities/executiveAttendanceApproval/executiveAttendanceApproval.entities";
import React from "react";
import CustomFilters from "../../components/CustomFilters";
import CustomShimmerEffect from "../../components/CustomShimmerEffect";
import { AppDispatch, RootState } from "../../store";
import { useDispatch, useSelector } from "react-redux";
import CustomFlatList from "../../components/CustomFlatList";
import { useSearchAndLoadMore } from "../../hooks/useSearchAndLoadMore";
import { toggleFilter } from "../../store/reducers/filterSlice";
import ApprovalCard from "./component/ApprovalCard";
import { useFocusEffect } from "@react-navigation/native";

const executiveAttendanceApprovalRepo = new ExecutiveAttendanceApprovalRepository();
const executiveAttendanceApprovalRes = new ExecutiveAttendanceApprovalUseCase(executiveAttendanceApprovalRepo);


const ExecutiveAttendanceApproval = ({ navigation }: any) => {

    const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
    const [userDetailsData, setUserDetailsData] = useState<any>(null);
    const [attendanceApprovalData, setAttendanceApprovalData] = useState<ExecutiveAttendanceApprovalEntity[]>([]);
    const [isApiLoading, setIsApiLoading] = useState<boolean>(false);
    const dispatch = useDispatch<AppDispatch>();
    const { isOpen } = useSelector((state: RootState) => state.filter);
    const { setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore } =
        useSearchAndLoadMore(attendanceApprovalData, ['AssociateUser', 'AssociateUserId', 'AttendanceYn', 'AttendanceYn'], {
            itemsPerPage: 10,
            initialPage: 1,
        });

    useEffect(() => {
        if (!userDetailsData) {
            fetchUserDetails();
            setIsApiLoading(true);
            setUserDetailsData(userDetails);
        }
    }, [userDetails, isLoading]);

    useEffect(() => {
        if (userDetailsData && userDetailsData.default_dlr_code) {
            setIsApiLoading(true);
            AttendanceApproval(userDetailsData.default_dlr_code);
        }
    }, [userDetailsData]);

    const AttendanceApproval = async (dlr_code: string) => {
        try {
            const res = await executiveAttendanceApprovalRes.execute({ dealer_code: dlr_code });
            if (res.isValidUser === 'Y') {
                if (res.NoOfRecord > 0) {
                    setAttendanceApprovalData(res.data);
                } else {
                    setAttendanceApprovalData([]);
                }
            } else {
                CommonToastModel('error', res.Msg, 5000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsApiLoading(false);
        }
    }

    const handleSearch = (value: string) => {
        setSearchQuery(value);
        resetLoadMore();
    };

    useFocusEffect(
        useCallback(() => {
            return () => {
                setIsApiLoading(false);
                setAttendanceApprovalData([]);
                resetLoadMore();
            };
        }, []),
    );

    useEffect(() => {
        console.log(loadMoreData)
    }, [loadMoreData])


    return (
        <>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle={'Executive Attendance Approval'}
            />
            <CustomFilters
                showLocalSearch={true}
                showOnlyLocalSearch={true}
                disableLocalSearch={attendanceApprovalData.length === 0}
                onSearch={handleSearch}
                isOpen={isOpen}
                onToggle={() => dispatch(toggleFilter())}
                title="Search Credit Status"
            />
            {isApiLoading ? (
                <View style={{ marginHorizontal: 10, marginTop: 10 }}>
                    <CustomShimmerEffect count={8} height={150} width="100%" borderRadius={10} />
                </View>
            ) : (
                <CustomFlatList
                    data={loadMoreData}
                    renderItem={({ item }) => (
                        <ApprovalCard data={item} onRefresh={() => AttendanceApproval(userDetailsData.default_dlr_code)} />
                    )}
                    keyExtractor={(item) => item.UniqueId.toString()}
                    contentContainerStyle={{ padding: 16 }}
                    showsVerticalScrollIndicator={false}
                    isApiCall={!isApiLoading}
                    showShimmer={true}
                    shimmerComponent={
                        <View style={{ marginTop: 10 }}>
                            <CustomShimmerEffect count={1} height={150} width="100%" borderRadius={10} />
                        </View>
                    }
                    shimmerHeight={80}
                    shimmerWidth="100%"
                    shimmerBorderRadius={8}
                    shimmerCount={1}
                    onEndReached={loadMore}
                    onEndReachedThreshold={0.5}
                    hasMore={hasMore}
                />
            )}
        </>
    )
}

export default ExecutiveAttendanceApproval;
