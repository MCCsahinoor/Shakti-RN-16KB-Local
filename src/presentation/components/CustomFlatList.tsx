import React from 'react';
import {
  FlatList,
  View,
  StyleSheet,
  Dimensions,
  ViewStyle,
  ListRenderItem,
  ActivityIndicator,
  Text,
  Animated,
} from 'react-native';
import {Colors, Fonts} from '../theme/theme';
import NoDataFound from './NoDataFound';
import CustomShimmerEffect from './CustomShimmerEffect';

interface CustomFlatListProps<T> {
  data: T[];
  renderItem: ListRenderItem<T>;
  keyExtractor?: (item: T, index: number) => string;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
  contentContainerStyle?: ViewStyle;
  isApiCall?: boolean;
  hasMore?: boolean;
  ListHeaderComponent?: React.ComponentType<any> | React.ReactElement | null;
  ListFooterComponent?: React.ComponentType<any> | React.ReactElement | null;
  extraData?: any;
  numColumns?: number;
  horizontal?: boolean;
  showsVerticalScrollIndicator?: boolean;
  showsHorizontalScrollIndicator?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  showShimmer?: boolean;
  shimmerCount?: number;
  shimmerHeight?: number;
  shimmerWidth?: string | number;
  shimmerBorderRadius?: number;
  shimmerComponent?: React.ReactElement;
  showInBottomSheet?: boolean;
  shimmerStyle?: ViewStyle;
  onScroll?: () => void;
  nestedScrollEnabled?: boolean;
}

const {height: windowHeight} = Dimensions.get('window');

const CustomFlatList = <T extends any>({
  data,
  renderItem,
  keyExtractor = (_, index) => index.toString(),
  onEndReached,
  onEndReachedThreshold = 0.5,
  contentContainerStyle,
  isApiCall = false,
  hasMore = false,
  ListHeaderComponent,
  ListFooterComponent,
  extraData,
  numColumns,
  horizontal = false,
  showsVerticalScrollIndicator = false,
  showsHorizontalScrollIndicator = false,
  refreshing,
  onRefresh,
  showShimmer = false,
  shimmerCount = 1,
  shimmerHeight = 100,
  shimmerWidth = '100%',
  shimmerBorderRadius = 10,
  shimmerComponent,
  shimmerStyle,
  showInBottomSheet = false,
  onScroll,
  nestedScrollEnabled = false,
}: CustomFlatListProps<T>) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (hasMore) {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      fadeAnim.setValue(0);
    }
  }, [hasMore]);

  const renderFooter = () => {
    if (!hasMore) return null;

    return (
      <Animated.View
        style={[styles.footerLoader, shimmerStyle, {opacity: fadeAnim}]}>
        {showShimmer ? (
          <CustomShimmerEffect
            customComponent={shimmerComponent}
            count={shimmerCount}
            height={shimmerHeight}
            width={shimmerWidth}
            borderRadius={shimmerBorderRadius}
            style={{paddingVertical: 10}}
          />
        ) : (
          <View style={styles.loadingContainer}>
            <ActivityIndicator
              size="small"
              color={Colors.primary_shades_bg}
              style={styles.spinner}
            />
            <Text style={styles.loadingText}>Loading more...</Text>
          </View>
        )}
      </Animated.View>
    );
  };

  const renderEmptyComponent = () => {
    return (
      <View
        style={[
          styles.emptyContainer,
          showInBottomSheet && styles.bottomSheetEmptyContainer,
        ]}>
        <NoDataFound isApiCall={isApiCall} />
      </View>
    );
  };

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      contentContainerStyle={[styles.listContainer, contentContainerStyle]}
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
      ListHeaderComponent={ListHeaderComponent}
      ListFooterComponent={ListFooterComponent || renderFooter}
      ListEmptyComponent={renderEmptyComponent}
      extraData={extraData}
      numColumns={numColumns}
      horizontal={horizontal}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
      refreshing={refreshing}
      onRefresh={onRefresh}
      onScroll={onScroll}
      nestedScrollEnabled={nestedScrollEnabled}
      scrollEnabled={data.length > 0}
    />
  );
};

const styles = StyleSheet.create({
  listContainer: {
    flexGrow: 1,
  },
  footerLoader: {
    alignItems: 'center',
  },
  emptyContainer: {
    height: windowHeight - 200,
    // marginTop: windowHeight / 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomSheetEmptyContainer: {
    height: 'auto',
    marginTop: 50,
    flex: 1,
    minHeight: 100,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    paddingVertical: 20,
  },
  spinner: {
    marginRight: 8,
  },
  loadingText: {
    color: Colors.primary_shades_bg,
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 14,
  },
});

export default CustomFlatList;
