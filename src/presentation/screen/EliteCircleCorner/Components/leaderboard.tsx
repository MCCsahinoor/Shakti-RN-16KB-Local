import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import EliteCircleDynamicTable from './EliteCircleDynamicTable';
import GlowHeader from './GlowHeader';
import { EliteCircleRepository } from '../../../../infrastructure/repositories/EliteCircle/EliteCircle.repository';
import { EliteCircleDetailsUseCase } from '../../../../domain/useCases/EliteCircle/EliteCircleDetails.useCase';
import { IEliteCircleDetailsRequest, IEliteCircleDetailsResponseData } from '../../../../domain/repositories/IEliteCircleRepository';
import { useUserDetails } from '../../../hooks/userDetailsHooks';
import { EliteCircleDetails } from '../../../../domain/entities/EliteCircle/EliteCircleDetails.entities';





const ECRepository = new EliteCircleRepository();
const EliteCircleDetailsData = new EliteCircleDetailsUseCase(ECRepository);

const Leaderboard: React.FC<any> = () => {
    const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
    const [userDetailsData, setUserDetailsData] = useState<any>(null);
    const [eliteCircleDetails, setEliteCircleDetails] = useState<EliteCircleDetails[]>([]);
    const [tableTitle, setTableTitle] = useState<string>('');
    const [isTableLoading, setIsTableLoading] = useState<boolean>(true);
    const [disclaimer, setDisclaimer] = useState<string>('');

    useEffect(() => {
        if (!userDetailsData) {
            fetchUserDetails();
            setIsTableLoading(true);
            setUserDetailsData(userDetails);
        }
    }, [userDetails, isLoading]);

    useEffect(() => {
        if (userDetailsData && userDetailsData.default_dlr_code) {
            setIsTableLoading(true);
            detailsCalling(userDetailsData.default_dlr_code);
        }
    }, [userDetailsData]);


    const detailsCalling = (code: string) => {
        setIsTableLoading(true);
        const params: IEliteCircleDetailsRequest = {
            dlr_code: code,
        };
        EliteCircleDetailsData.execute(params)
            .then((res: IEliteCircleDetailsResponseData) => {
                setEliteCircleDetails(res.tableData);
                setTableTitle(res.tableTitle);
                setDisclaimer(res.disclaimer);
            })
            .finally(() => setIsTableLoading(false));
    };

    return (
        <View style={styles.container}>
            <GlowHeader title={tableTitle} />
            <EliteCircleDynamicTable<any>
                data={eliteCircleDetails}
                loading={isTableLoading}
                columns={[
                    { key: 'Rank', header: 'Rank', flex: 0.35, align: 'center' },
                    { key: 'DlrName', header: 'Dealer Name', flex: 2, align: 'left' },
                    { key: 'Depot', header: 'Depot', flex: 1.2, align: 'left' },
                    // { key: 'QualificationStatus', header: 'Qual Status', flex: 0.45, align: 'center' },
                ]}
                emptyMessage={isTableLoading ? 'Please wait...' : 'No data available'}
            />
            {disclaimer && (
                <Text style={styles.disclaimerText}>Disclaimer: <Text style={styles.disclaimerTextBold}>{disclaimer}</Text></Text>
            )}
        </View>
    );
};

export default Leaderboard;


const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 0,
    },
    title: {
        fontFamily: Fonts.PoppinsSemiBold,
        fontSize: 16,
        color: Colors.full_white,
        marginTop: 25,
        paddingHorizontal: 2,
        textAlign: 'center',
    },
    disclaimerText: {
        fontFamily: Fonts.PoppinsBold,
        fontSize: 12,
        color: Colors.full_white,
        marginTop: 10,
        padding: 10,
        textAlign: 'left',
    },
    disclaimerTextBold: {
        opacity: 0.5,
        fontFamily: Fonts.PoppinsItalic,
    }
});