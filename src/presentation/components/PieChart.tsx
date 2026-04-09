import React, {useRef} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import Svg, {
  G,
  Path,
  Circle,
  Text as SvgText,
  Defs,
  LinearGradient,
  Stop,
} from 'react-native-svg';
import {Fonts} from '../theme/theme';

const PIE_RADIUS = 120; // Increased radius for better visibility
const CENTER_X = PIE_RADIUS;
const CENTER_Y = PIE_RADIUS;
const DEPTH = 15; // Slightly increased depth

type PieItem = {
  label: string;
  color: string;
  value: number;
};

const PurePieChart: React.FC<{data: PieItem[]}> = ({data}) => {
  // Check if data is empty
  if (data.length === 0) {
    return (
      <View style={styles.noDataContainer}>
        <Text style={styles.noDataText}>No data available</Text>
      </View>
    );
  }

  const total = data.reduce((sum, d) => sum + d.value, 0);
  if (total <= 0) {
    return (
      <View style={styles.noDataContainer}>
        <Text style={styles.noDataText}>No data available</Text>
      </View>
    );
  }

  const isSingleSlice = data.length === 1;
  let startAngle = -90; // Start from top (12 o'clock position)

  const createGradientId = (index: number) => `gradient-${index}`;

  const renderSlices = () =>
    data.map((slice, index) => {
      if (isSingleSlice) {
        return (
          <React.Fragment key={index}>
            <Circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={PIE_RADIUS}
              fill={slice.color}
            />
            <SvgText
              x={CENTER_X}
              y={CENTER_Y}
              fill="#fff"
              fontSize="14"
              fontWeight="bold"
              textAnchor="middle"
              alignmentBaseline="middle"
              stroke="#333"
              strokeWidth="0.2">
              100.0%
            </SvgText>
          </React.Fragment>
        );
      }

      const angle = (slice.value / total) * 360;
      const endAngle = startAngle + angle;

      const largeArcFlag = angle > 180 ? 1 : 0;

      // Calculate points on the main circle
      const x1 = CENTER_X + PIE_RADIUS * Math.cos((Math.PI * startAngle) / 180);
      const y1 = CENTER_Y + PIE_RADIUS * Math.sin((Math.PI * startAngle) / 180);

      const x2 = CENTER_X + PIE_RADIUS * Math.cos((Math.PI * endAngle) / 180);
      const y2 = CENTER_Y + PIE_RADIUS * Math.sin((Math.PI * endAngle) / 180);

      // Main slice path
      const path = `M${CENTER_X},${CENTER_Y} L${x1},${y1} A${PIE_RADIUS},${PIE_RADIUS} 0 ${largeArcFlag},1 ${x2},${y2} Z`;

      const midAngle = startAngle + angle / 2;
      const labelX =
        CENTER_X + PIE_RADIUS * 0.6 * Math.cos((Math.PI * midAngle) / 180);
      const labelY =
        CENTER_Y + PIE_RADIUS * 0.6 * Math.sin((Math.PI * midAngle) / 180);

      const percent =
        total > 0 ? ((slice.value / total) * 100).toFixed(1) : '0.0';

      startAngle = endAngle;

      return (
        <React.Fragment key={index}>
          {/* Main slice */}
          <Path d={path} fill={slice.color} />
          {/* Only show percentage labels for slices larger than 5% */}
          {angle > 18 && (
            <SvgText
              x={labelX}
              y={labelY}
              fill="#fff"
              fontSize="12"
              fontWeight="bold"
              textAnchor="middle"
              alignmentBaseline="middle"
              stroke="#333"
              strokeWidth="0.2">
              {`${percent}%`}
            </SvgText>
          )}
        </React.Fragment>
      );
    });

  const renderGradients = () =>
    data.map((slice, index) => (
      <LinearGradient
        key={createGradientId(index)}
        id={createGradientId(index)}
        x1="0%"
        y1="0%"
        x2="0%"
        y2="100%">
        <Stop offset="0%" stopColor={slice.color} stopOpacity={1} />
        <Stop
          offset="100%"
          stopColor={getDarkerColor(slice.color, 0.3)}
          stopOpacity={1}
        />
      </LinearGradient>
    ));

  const renderLegend = () =>
    data.map((item, i) => {
      const percent =
        total > 0 ? ((item.value / total) * 100).toFixed(1) : '0.0';
      return (
        <View key={i} style={styles.legendItem}>
          <View style={[styles.colorBox, {backgroundColor: item.color}]} />
          <View style={styles.legendTextContainer}>
            <Text style={styles.legendText} numberOfLines={2}>
              {item.label}
            </Text>
            <Text style={styles.legendPercentage}>{`${percent}%`}</Text>
          </View>
        </View>
      );
    });

  return (
    <View style={styles.container}>
      <Svg width={PIE_RADIUS * 2} height={PIE_RADIUS * 2}>
        <G>{renderSlices()}</G>
      </Svg>
      <ScrollView
        style={styles.legendContainer}
        showsVerticalScrollIndicator={true}
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled={true}
        persistentScrollbar={true}>
        <View style={styles.legend}>{renderLegend()}</View>
      </ScrollView>
    </View>
  );
};

// Helper function to create darker color for 3D effect
const getDarkerColor = (color: string, factor: number): string => {
  // Simple darkening for hex colors
  if (color.startsWith('#')) {
    const hex = color.slice(1);
    const r = Math.max(0, parseInt(hex.slice(0, 2), 16) * (1 - factor));
    const g = Math.max(0, parseInt(hex.slice(2, 4), 16) * (1 - factor));
    const b = Math.max(0, parseInt(hex.slice(4, 6), 16) * (1 - factor));
    return `#${Math.round(r).toString(16).padStart(2, '0')}${Math.round(g)
      .toString(16)
      .padStart(2, '0')}${Math.round(b).toString(16).padStart(2, '0')}`;
  }
  return color;
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    padding: 0,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 30,
  },
  label: {
    position: 'absolute',
    fontSize: 12,
    color: '#fff',
    fontWeight: 'bold',
  },
  legendContainer: {
    maxHeight: 200, // Limit legend height
    width: '100%',
    marginTop: 16,
  },
  legend: {
    flexDirection: 'column',
    paddingHorizontal: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  colorBox: {
    width: 18,
    height: 18,
    marginRight: 12,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  legendTextContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  legendText: {
    fontSize: 13,
    color: '#333',
    fontFamily: Fonts.PoppinsRegular,
    flex: 1,
    marginRight: 8,
  },
  legendPercentage: {
    fontSize: 12,
    color: '#666',
    fontFamily: Fonts.PoppinsMedium,
    fontWeight: '600',
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  noDataText: {
    fontSize: 14,
    color: '#888',
    fontFamily: Fonts.PoppinsRegular,
  },
});

export default PurePieChart;
