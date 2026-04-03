import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Dimensions,
} from 'react-native';
import { Fonts } from '../../theme/theme';

const BAR_WIDTH = 28;
const MAX_BAR_HEIGHT = 160;
const CHART_PADDING = 10;

type ChartItem = {
  label: string;
  value: number;
  valueUnit?: string;
};

const formatToLakh = (num: number, Unit: string = ''): string => {
  return `${num.toFixed(2)}${Unit}`;
};

// Animated Bar Component

const AnimatedBar: React.FC<{value: number; maxValue: number}> = ({
  value,
  maxValue,
}) => {
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const targetHeight = Math.max(0, (value / maxValue) * MAX_BAR_HEIGHT); // prevent negative height

  useEffect(() => {
    Animated.timing(animatedHeight, {
      toValue: targetHeight,
      duration: 800,
      delay: 100,
      useNativeDriver: false,
    }).start();
  }, [targetHeight]);

  return (
    <View style={styles.barContainer}>
      <Animated.View
        style={[
          styles.filledBar,
          {
            height: animatedHeight,
          },
        ]}
      />
    </View>
  );
};

// Main Bar Chart Component

const AnimatedBarChart: React.FC<{
  data: ChartItem[];
  valueUnitLabel?: string;
}> = ({data, valueUnitLabel}) => {
  const maxValue = Math.max(...data.map(d => d.value), 1); // avoid divide-by-zero

  // Calculate total width for proper horizontal scrolling
  const totalWidth = data.length * (BAR_WIDTH + 8) + 80; // 8 for marginHorizontal, 80 for extra space

  return (
    <ScrollView   
      horizontal
      showsHorizontalScrollIndicator={true}
      contentContainerStyle={[styles.chartScrollContainer, { minWidth: totalWidth }]}
      scrollEnabled={true}
      style={styles.scrollView}
      indicatorStyle="black"
      persistentScrollbar={true}
    >
      {data.map((item, index) => (
        <View key={index} style={styles.barWrapper}>
          {/* Value Label */}
          <Text style={[styles.valueLabel]}>
            {formatToLakh(item.value, valueUnitLabel)}
          </Text>

          {/* Animated Bar */}
          <AnimatedBar value={item.value} maxValue={maxValue} />

          {/* X-axis Label */}
          <Text style={styles.barLabel}>{item.label}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  chartScrollContainer: {
    paddingHorizontal: CHART_PADDING,
    paddingVertical: 20,
    paddingRight: 20, // Add extra space on the right
    alignItems: 'flex-end',
    width: '100%',
    justifyContent: 'space-around',
  },
  barWrapper: {
    alignItems: 'center',
    marginHorizontal: 4,
  },
  valueLabel: {
    fontSize: 9,
    marginBottom: 4,
    color: '#828282', 
    fontFamily: Fonts.PoppinsBold,
  },
  barContainer: {
    width: BAR_WIDTH,
    height: MAX_BAR_HEIGHT,
    backgroundColor: '#D0E2FB',
    borderRadius: BAR_WIDTH / 5,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  filledBar: {
    width: BAR_WIDTH,
    backgroundColor: '#2F80ED',
    borderTopLeftRadius: BAR_WIDTH / 5,
    borderTopRightRadius: BAR_WIDTH / 5,
  },
  barLabel: {
    fontSize: 9, 
    marginTop: 6,
    // transform: [{ rotate: '30deg' }],
    // color: '#333',
    color: '#828282',
    fontFamily: Fonts.PoppinsBold,
  },
  scrollView: {
    flexGrow: 0,
    paddingBottom: 8,
  },
});

export default AnimatedBarChart;
