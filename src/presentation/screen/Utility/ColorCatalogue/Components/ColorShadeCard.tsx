import React, { memo, useState } from 'react';
import {
  Pressable,
  Text,
  View,
  ViewStyle,
  ActivityIndicator,
  LogBox,
} from 'react-native';
import styles from '../style';
import { Colors } from '../../../../theme/theme';
import CustomFlatList from '../../../../components/CustomFlatList';
interface ShadeItem {
  key: string;
  shade_code: string;
  shade_name: string;
  backgroundColor: string;
  shade_color_r: number;
  shade_color_g: number;
  shade_color_b: number;
}
interface ColorShadeCardProps {
  loadedColorShadeList: ShadeItem[];
  ReachEndFlag: (flag: boolean) => void;
  onRefresh?: () => void;
  showLoader?: boolean;
  hasMore?: boolean;
  nestedScrollEnabled?: boolean;
  onScroll?: () => void;
  paddingRight?: number;
}

const ShadeItemCard = memo(({ item }: { item: ShadeItem }) => {
  LogBox.ignoreAllLogs();
  const getBrightness = (r: number, g: number, b: number) => {
    return 0.299 * r + 0.587 * g + 0.114 * b;
  };

  const isColorDark = (r: number, g: number, b: number) => {
    if (r !== undefined && g !== undefined && b !== undefined) {
      const brightness = getBrightness(r, g, b);
      // If brightness is less than 128, the color is considered dark
      return brightness < 120;
    }
    // Default to false if color cannot be determined
    return false;
  };

  const textColor = isColorDark(
    item.shade_color_r,
    item.shade_color_g,
    item.shade_color_b,
  )
    ? 'white'
    : 'black';

  return (
    <View style={styles.shadeItemContainer}>
      <Pressable
        style={[
          styles.shadeItemBox,
          {
            backgroundColor: item.backgroundColor,
          },
        ]}>
        <View style={{ padding: 8 }}>
          <Text style={[styles.clrCode, { color: textColor }]}>
            {item.shade_code}
          </Text>
          <Text style={[styles.clrCode, { color: textColor }]}>
            {item.shade_name}
          </Text>
        </View>
      </Pressable>
    </View>
  );
});

const ColorShadeCard = ({
  loadedColorShadeList,
  ReachEndFlag,
  onRefresh,
  showLoader,
  hasMore,
  onScroll,
  nestedScrollEnabled,
  paddingRight,
}: ColorShadeCardProps) => {
  const [refreshing, setRefreshing] = useState(false);

  const handleEndReached = () => {
    ReachEndFlag(true);
  };

  const handleRefresh = () => {
    if (onRefresh) {
      setRefreshing(true);
      onRefresh();
      setRefreshing(false);
    }
  };

  const contentContainerStyle: ViewStyle = {
    ...styles.shadeListContainer,
    paddingBottom: 20,
    paddingRight: paddingRight ? paddingRight : 0
  };

  const renderFooter = () => {
    if (!hasMore) return null;

    return (
      <View style={[styles.shadeListContainer, { paddingTop: 0, paddingRight: paddingRight ? paddingRight : 0 }]}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            paddingVertical: 10,
            marginVertical: 15,
          }}>
          <ActivityIndicator size="small" color={Colors.primary_shades_bg} />
          <Text style={{ marginLeft: 8, color: Colors.primary_shades_bg }}>
            Loading more...
          </Text>
        </View>
      </View>
    );
  };

  return (
    <CustomFlatList
      data={loadedColorShadeList}
      renderItem={({ item }) => <ShadeItemCard item={item} />}
      keyExtractor={item => item.key}
      numColumns={3}
      contentContainerStyle={contentContainerStyle}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.5}
      showsVerticalScrollIndicator={false}
      refreshing={refreshing}
      onRefresh={handleRefresh}
      ListFooterComponent={renderFooter}
      onScroll={onScroll}
      nestedScrollEnabled={nestedScrollEnabled}

    />
  );
};

export default memo(ColorShadeCard);
