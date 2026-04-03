import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Rect, Text as SvgText, G } from 'react-native-svg';
import { Fonts } from '../../theme/theme';
const chartHeight = 200;
const topPadding = 30;
const groupSpacing = 90;
const barWidth = 30;
const barGap = 3;
const currentYearColor = '#2F80ED';
const lastYearColor = '#26c6da';
const currentYearLabel = 'Current Year';
const lastYearLabel = 'Last Year';

const SideBySideBarChart = ({ graphData }: any) => {
    const maxVal = Math.max(...graphData.map((d: { current: number; last: number; }) => Math.max(d.current, d.last, 0.1)));

    return (
        <>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={true}
                contentContainerStyle={{ paddingHorizontal: 8 }}
                scrollEnabled={true}
                style={styles.scrollView}
                indicatorStyle="black"
                persistentScrollbar={true}
            >
                <Svg width={graphData.length * groupSpacing} height={chartHeight + 50 + topPadding}>
                    {graphData.map((item: any, index: number) => {
                        const currentHeight = (item.current / maxVal) * chartHeight;
                        const lastHeight = (item.last / maxVal) * chartHeight;
                        const x = index * groupSpacing;

                        return (
                            <G key={index}>
                                {/* Last year value label */}
                                {item.last > 0 && (
                                    <SvgText
                                        x={x + barWidth / 2}
                                        y={topPadding + chartHeight - lastHeight - 5}
                                        fontSize="10"
                                        fill={lastYearColor}
                                        textAnchor="middle"
                                    >
                                        {(item.last).toFixed(2)}
                                    </SvgText>
                                )}

                                {/* Last year bar */}
                                <Rect
                                    x={x}
                                    y={topPadding + chartHeight - lastHeight}
                                    width={barWidth}
                                    height={lastHeight || 1}
                                    fill={lastYearColor}
                                    rx={3}
                                />

                                {/* Current year value label */}
                                {item.current > 0 && (
                                    <SvgText
                                        x={x + barWidth + barGap + barWidth / 2}
                                        y={topPadding + chartHeight - currentHeight - 5}
                                        fontSize="10"
                                        fill={currentYearColor}
                                        textAnchor="middle"
                                    >
                                        {(item.current).toFixed(2)}
                                    </SvgText>
                                )}

                                {/* Current year bar */}
                                <Rect
                                    x={x + barWidth + barGap}
                                    y={topPadding + chartHeight - currentHeight}
                                    width={barWidth}
                                    height={currentHeight || 1}
                                    fill={currentYearColor}
                                    rx={3}
                                />

                                {/* Label below bars */}
                                <SvgText
                                    x={x + barWidth + barGap / 2}
                                    y={topPadding + chartHeight + 20}
                                    fontSize="10"
                                    fill="#333"
                                    textAnchor="middle"
                                    fontFamily={Fonts.PoppinsRegular}
                                >
                                    {item.label}
                                </SvgText>
                            </G>
                        );
                    })}
                </Svg>
            </ScrollView>
            {/* Legend */}
            <View style={styles.legendContainer}>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: lastYearColor }]} />
                    <Text style={styles.legendLabel}>{lastYearLabel} (in Lacs)</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: currentYearColor }]} />
                    <Text style={styles.legendLabel}>{currentYearLabel} (in Lacs)</Text>
                </View>

            </View>
        </>


    );
};

const styles = StyleSheet.create({
    scrollContainer: {
        paddingHorizontal: 10,
    }, 
    scrollView: {
        flexGrow: 0,
        paddingBottom: 8,
    },
    legendContainer: {
        flexDirection: 'row', 
        justifyContent: 'space-evenly',
        marginTop: 10
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    legendDot: {
        width: 12,
        height: 12,
        borderRadius: 3,
        marginRight: 6,
    },
    legendLabel: {
        fontSize: 13,
        color: '#333',
        fontFamily: Fonts.PoppinsRegular,
    },
});

export default SideBySideBarChart;
