import React, {useEffect} from 'react';
import {View, Text, Alert, Pressable, Animated} from 'react-native';
import {Colors, Fonts} from '../../../theme/theme';
import SectionHeader from '../../../components/Header/SectionHeader';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AnimatedBarChart from '../../../components/Graph/BarGraph';
import {OutStandingGridView} from './OutStandingGridView';
import {
  OutstandingEntitySlabWiseList,
  OutstandingEntityTotal,
} from '../../../../domain/entities/Outstanding/Outstanding.entities';
import {IOutStandingSlabWiseListResponse} from '../../../../domain/repositories/IOutStandingRepository';
import NoDataFound from '../../../components/NoDataFound';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {homeStyles} from '../HomeStyle/Home.Style';

const ValueUnit = 'L';

interface OutStandingProps {
  outStandingData: IOutStandingSlabWiseListResponse;
  navigation: any;
}

export const OutStanding: React.FC<OutStandingProps> = ({
  outStandingData,
  navigation,
}) => {
  const [activeView, setActiveView] = React.useState<'grid' | 'pie'>('grid');
  const flipAnimation = React.useRef(new Animated.Value(0)).current;
  const [chartData, setChartData] = React.useState<
    OutstandingEntitySlabWiseList[]
  >([]);
  const [outStandingTotal, setOutStandingTotal] = React.useState<number>(0);
  const [noData, setNoData] = React.useState<boolean>(false);

  const flipToNewView = (newView: 'grid' | 'pie') => {
    if (newView === activeView) return; // Prevent animation if same view

    setActiveView(newView); // Update view immediately
    Animated.spring(flipAnimation, {
      toValue: 1,
      useNativeDriver: true,
      tension: 20,
      friction: 2,
    }).start(() => {
      flipAnimation.setValue(0);
    });
  };

  const animatedStyles = {
    transform: [
      {perspective: 1000},
      {
        rotateY: flipAnimation.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '360deg'],
        }),
      },
    ],
    backfaceVisibility: 'hidden' as const,
  };
  const goDetail = () => {
    try {
      if (outStandingData.outstandingTotal) {
        navigation.navigate('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.OutStandingDetails,
          params: {
            SlabData: outStandingData.outstandingTotal,
            pageName: 'OutStandingDetails',
          },
        });
      } else {
        return;
      }
    } catch (e) {
      console.log(e);
    }
  };

  const handleGridItemClick = (selectedItem: OutstandingEntitySlabWiseList) => {
    try {
      if (outStandingData.outstandingTotal) {
        navigation.navigate('MainStack', {
          screen: COMMON_APP_ROUTE_NAME.OutStandingDetails,
          params: {
            SlabData: outStandingData.outstandingTotal,
            pageName: 'OutStandingDetails',
            selectedSlabSeq: selectedItem.Seq,
          },
        });
      }
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    if (outStandingData) {
      setChartData(
        outStandingData.slabWiseList.map(
          (order: any) => new OutstandingEntitySlabWiseList(order),
        ),
      );
      const total = new OutstandingEntityTotal(
        outStandingData.outstandingTotal.slabData,
      );
      setOutStandingTotal(total.totalOutstandingAmount ?? 0);
      setNoData(false);
    } else {
      setChartData([]);
      setOutStandingTotal(0);
      setNoData(true);
    }
  }, [outStandingData]);

  return (
    <View>
      <SectionHeader
        title="Unpaid amount"
        directionUrl={true}
        goDetailsScreen={goDetail}
        navigation={navigation}
      />
      <View style={homeStyles.outStandingContainer}>
        <View style={homeStyles.outStandingHeaderContainer}>
          <Text style={homeStyles.outStandingTotalOutStanding}>
            Total o/s : {outStandingTotal} L
          </Text>
          <View style={homeStyles.outStandingIconContainer}>
            <Pressable
              style={homeStyles.outStandingIconButton}
              onPress={() => flipToNewView('grid')}>
              <Ionicons
                name={activeView === 'grid' ? 'grid' : 'grid-outline'}
                size={20}
                color={
                  activeView === 'grid'
                    ? Colors.primary_shades_bg_5
                    : Colors.color_gray
                }
              />
            </Pressable>
            <Pressable
              style={homeStyles.outStandingIconButton}
              onPress={() => flipToNewView('pie')}>
              <Ionicons
                name={activeView === 'pie' ? 'pie-chart' : 'pie-chart-outline'}
                size={22}
                color={
                  activeView === 'pie'
                    ? Colors.primary_shades_bg_5
                    : Colors.color_gray
                }
              />
            </Pressable>
          </View>
        </View>

        {!noData && (
          <Animated.View
            style={[homeStyles.outStandingChartContainer, animatedStyles]}>
            {activeView === 'grid' ? (
              <>
                {chartData && chartData.length > 0 && (
                  <OutStandingGridView
                    outStandingData={chartData}
                    onItemClick={handleGridItemClick}
                  />
                )}
              </>
            ) : (
              <AnimatedBarChart data={chartData} valueUnitLabel={ValueUnit} />
            )}
          </Animated.View>
        )}

        {noData && (
          <NoDataFound isApiCall={noData} content={'No data available'} />
        )}
      </View>
    </View>
  );
};
