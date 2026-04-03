import React, {useEffect, useRef, useState} from 'react';
import {View, Text, StyleSheet, Animated, ScrollView} from 'react-native';
import {Fonts, Colors} from '../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';

const BAR_WIDTH = 28;
const MAX_BAR_HEIGHT = 160;
const CHART_PADDING = 10;
const Y_AXIS_WIDTH = 50;

type ChartItem = {
  label: string;
  value: number;
};

const formatValue = (num: number): string => {
  if (num >= 1000000) {
    return Math.round(num / 1000000) + 'M';
  } else if (num >= 1000) {
    return Math.round(num / 1000) + 'K';
  }
  return Math.round(num).toString();
};

const VerticalBar: React.FC<{value: number; maxValue: number}> = ({
  value,
  maxValue,
}) => {
  const animatedHeight = useRef(new Animated.Value(1)).current; // Start with 1 instead of 0
  const targetHeight = Math.max(1, (value / maxValue) * MAX_BAR_HEIGHT); // Ensure minimum height of 1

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
        ]}>
        <LinearGradient
          colors={['#2F80ED', '#4A9EFF', '#6BB6FF']}
          start={{x: 0, y: 1}}
          end={{x: 0, y: 0}}
          style={styles.gradientBar}
        />
      </Animated.View>
    </View>
  );
};

const VerticalBarChart: React.FC<{
  data: ChartItem[];
}> = ({data}) => {
  const maxValue = Math.max(...data.map(d => d.value), 1);
  const [totalWidth, setTotalWidth] = useState(0);
  const barsRowRef = useRef<View>(null);

  // Generate y-axis labels
  const yAxisSteps = 5;
  const yAxisLabels: number[] = [];
  for (let i = 0; i <= yAxisSteps; i++) {
    yAxisLabels.push((maxValue / yAxisSteps) * (yAxisSteps - i));
  }

  // Reset width when data changes
  useEffect(() => {
    setTotalWidth(0);
  }, [data]);

  // Measure the actual width of the bars container
  const handleBarsRowLayout = (event: any) => {
    const {width} = event.nativeEvent.layout;
    if (width > 0 && width !== totalWidth) {
      setTotalWidth(width);
    }
  };

  // Calculate grid width - use measured width or fallback estimate
  const gridWidth =
    totalWidth > 0
      ? totalWidth - 16 // Subtract left and right padding (8 + 8)
      : data.length * (BAR_WIDTH + 8 + 20) + 24; // Fallback estimate minus padding

  return (
    <View style={styles.chartContainer}>
      {/* Y-Axis Labels */}
      {/* <View style={styles.yAxisContainer}>
        {yAxisLabels.map((label, index) => (
          <Text key={index} style={styles.yAxisLabel}>
            {formatValue(label)}
          </Text>
        ))}
      </View> */}

      {/* Chart Area */}
      <View style={styles.chartArea}>
        {/* Scrollable Bars Container */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={true}
          contentContainerStyle={styles.barsContainer}
          scrollEnabled={true}
          style={styles.scrollView}
          indicatorStyle="black"
          persistentScrollbar={true}>
          {/* Grid Lines - Inside ScrollView to span full width */}
          <View style={[styles.gridContainer, {width: gridWidth}]}>
            {yAxisLabels.map((_, index) => (
              <View key={index} style={styles.gridLine} />
            ))}
          </View>

          {/* Bars */}
          <View
            ref={barsRowRef}
            style={styles.barsRowContainer}
            onLayout={handleBarsRowLayout}>
            {data.map((item, index) => (
              <View key={index} style={styles.barWrapper}>
                {/* Value Label on top of bar */}
                <Text style={styles.valueLabel}>{formatValue(item.value)}</Text>
                {/* Bar Container - Fixed height to keep bars aligned */}
                <View style={styles.barContainerWrapper}>
                  <VerticalBar value={item.value} maxValue={maxValue} />
                </View>
                {/* X-Axis Label */}
                <Text style={styles.xAxisLabel}>{item.label}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  chartContainer: {
    flexDirection: 'row',
    paddingTop: 0, // Minimal top padding
    paddingBottom: CHART_PADDING,
    paddingHorizontal: CHART_PADDING,
    alignItems: 'flex-start', // Align to top instead of center
    justifyContent: 'center',
  },
  yAxisContainer: {
    width: Y_AXIS_WIDTH,
    height: MAX_BAR_HEIGHT,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingRight: 8,
  },
  yAxisLabel: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_gray,
  },
  chartArea: {
    flex: 1,
    position: 'relative',
  },
  gridContainer: {
    position: 'absolute',
    top: 13, // valueLabel space (12 + 1 = 13) to align with barContainerWrapper
    left: 8, // Match paddingHorizontal from barsContainer
    height: MAX_BAR_HEIGHT, // Match barContainerWrapper height
    justifyContent: 'space-between',
    zIndex: 0, // Behind bars
  },
  gridLine: {
    height: 1,
    backgroundColor: Colors.color_light_gray,
    width: '100%',
  },
  scrollView: {
    flex: 1,
  },
  barsContainer: {
    position: 'relative',
    minHeight: MAX_BAR_HEIGHT + 30,
    paddingHorizontal: 8,
    paddingTop: 0,
    paddingBottom: 10,
    flexGrow: 1,
  },
  barsRowContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    minHeight: MAX_BAR_HEIGHT + 10,
    flexShrink: 0,
    zIndex: 1,
  },
  barWrapper: {
    alignItems: 'center',
    marginHorizontal: 4,
    width: BAR_WIDTH + 24,
    justifyContent: 'flex-start',
    flexShrink: 0,
  },
  barContainerWrapper: {
    height: MAX_BAR_HEIGHT,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  valueLabel: {
    fontSize: 10,
    marginBottom: 1,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsBold,
    height: 12,
  },
  barContainer: {
    width: BAR_WIDTH,
    height: MAX_BAR_HEIGHT,
    backgroundColor: '#E8F2FF',
    borderRadius: BAR_WIDTH / 5,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  filledBar: {
    width: BAR_WIDTH,
    borderTopLeftRadius: BAR_WIDTH / 5,
    borderTopRightRadius: BAR_WIDTH / 5,
    overflow: 'hidden',
  },
  gradientBar: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  xAxisLabel: {
    fontSize: 8,
    marginTop: 6,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsBold,
    textAlign: 'center',
    width: BAR_WIDTH + 35, // Fixed width to allow text wrapping
    lineHeight: 12, // Better line spacing for wrapped text
    flexShrink: 1, // Allow text to shrink and wrap
  },
});

export default VerticalBarChart;
