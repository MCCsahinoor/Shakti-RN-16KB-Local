import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, Fonts } from '../../theme/theme';
import { useNavigation } from '@react-navigation/native';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import { History } from '../../../domain/repositories/IPrimaryLinkedSecondaryRepository';
import CustomFlatList from '../../components/CustomFlatList';
import CustomCards from '../../components/CustomCards';
import CustomFilters from '../../components/CustomFilters';

interface LinkedHistoryProps {
    route: {
        params: {
            linkedHistory: History[];
        };
    };
}

interface GroupedHistory {
    painter_guid: string;
    painter_code: string;
    painter_name: string;
    painter_mobile: string;
    entries: History[];
}

const LinkedHistory: React.FC<LinkedHistoryProps> = ({ route }) => {
    const { linkedHistory } = route.params || { linkedHistory: [] };
    const navigation = useNavigation();
    const [searchQuery, setSearchQuery] = useState('');

    const filteredHistory = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) {
            return linkedHistory;
        }

        return linkedHistory.filter((item) => {
            const searchableText =
                `${item.painter_name} ${item.painter_code} ${item.painter_mobile} ${item.dbt_amount} ${item.redeemed_on}`.toLowerCase();
            return searchableText.includes(query);
        });
    }, [linkedHistory, searchQuery]);

    const groupedHistory = useMemo(() => {
        const groupedMap: Record<string, GroupedHistory> = {};

        filteredHistory.forEach((item) => {
            if (!groupedMap[item.painter_guid]) {
                groupedMap[item.painter_guid] = {
                    painter_guid: item.painter_guid,
                    painter_code: item.painter_code,
                    painter_name: item.painter_name,
                    painter_mobile: item.painter_mobile,
                    entries: [],
                };
            }
            groupedMap[item.painter_guid].entries.push(item);
        });

        return Object.values(groupedMap);
    }, [filteredHistory]);

    const renderHistoryItem = ({ item }: { item: GroupedHistory }) => (
        <View style={{marginBottom: 5}}>
            <CustomCards>
                <View style={styles.card}>
                    <Text style={styles.painterName}>{item.painter_name}</Text>
                    <Text style={styles.metaText}>{item.painter_code}</Text> 
                    {item.entries.map((entry, index) => (
                        <View
                            key={`${entry.painter_guid}-${entry.redeemed_on}-${index}`}
                            style={styles.row}>
                            <Text style={styles.amountText}>DBT Amount: Rs. {entry.dbt_amount}</Text>
                            <Text style={styles.dateText}>{entry.redeemed_on}</Text>
                        </View>
                    ))}
                </View>
            </CustomCards>
        </View>
    );


    return (
        <View style={styles.container}>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle={'Redemption History'}
                borderRadius={10}
            />
            <CustomFilters
                showOnlyLocalSearch={true}
                showLocalSearch={true}
                title="Search"
                searchPlaceholder="Search by name, code, mobile..."
                onSearch={setSearchQuery}
                searchValue={searchQuery}
            />
            
            <CustomFlatList
                data={groupedHistory}
                renderItem={renderHistoryItem}
                keyExtractor={(item, index) =>
                    `${item.painter_guid}-${index}`
                }
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.pageBackground,
    },
    listContent: {
        padding: 10,
        paddingBottom: 20,
    },
    card: {
        padding: 12,
    },
    painterName: {
        fontSize: 15,
        color: Colors.primary_shades_bg_5,
        fontFamily: Fonts.PoppinsSemiBold,
        textTransform: 'capitalize',
        lineHeight: 20,
    },
    metaText: {
        marginTop: 4,
        fontSize: 13,
        color: Colors.color_gray,
        fontFamily: Fonts.PoppinsMedium,
        lineHeight: 20,
    },
    row: {
        marginTop: 5,
        paddingTop: 5,
        borderTopWidth: 1,
        borderTopColor: '#EFEFEF',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    amountText: {
        fontSize: 13,
        color: Colors.primary_shades_bg_5,
        fontFamily: Fonts.PoppinsSemiBold,
    },
    dateText: {
        fontSize: 10,
        color: Colors.color_gray,
        fontFamily: Fonts.PoppinsRegular,
    },
});

export default LinkedHistory;
