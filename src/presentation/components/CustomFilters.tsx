import React from 'react';
import {
  View,
  Animated,
  TouchableOpacity,
  Text,
  TextInput,
  Pressable,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors as ThemeColors } from '../theme/theme';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';

export interface IFilterItem {
  id: string;
  component: React.ReactNode;
  width?: 'full' | 'half';
}

interface CustomFiltersProps {
  isOpen?: boolean;
  onToggle?: () => void;
  filterItems?: IFilterItem[];
  actionButtons?: React.ReactNode;
  title?: string;
  bottomRadius?: number;
  searchPlaceholder?: string;
  showLocalSearch?: boolean;
  onSearch?: (text: string) => void;
  showOnlyLocalSearch?: boolean;
  disableLocalSearch?: boolean;
  searchValue?: string;
}

const CustomFilters: React.FC<CustomFiltersProps> = ({
  isOpen = false,
  onToggle,
  filterItems = [],
  actionButtons,
  title = 'Filters',
  bottomRadius = 15,
  searchPlaceholder = 'Search...',
  showLocalSearch = false,
  onSearch,
  showOnlyLocalSearch = false,
  disableLocalSearch = false,
  searchValue = '',
}) => {
  const [showSearch, setShowSearch] = React.useState(false);
  const [searchText, setSearchText] = React.useState(searchValue);
  const animatedScale = React.useRef(new Animated.Value(0)).current;

  // Update searchText when searchValue prop changes
  React.useEffect(() => {
    setSearchText(searchValue);
  }, [searchValue]);

  React.useEffect(() => {
    if (!showOnlyLocalSearch) {
      Animated.timing(animatedScale, {
        toValue: isOpen ? 1 : 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }

    // Reset search state when filter is closed
    if (!isOpen && !showOnlyLocalSearch) {
      setShowSearch(false);
      setSearchText('');
      onSearch?.('');
    }
  }, [isOpen, showOnlyLocalSearch]);

  const handleSearch = (text: string) => {
    setSearchText(text);
    onSearch?.(text);
  };

  const handleClearSearch = () => {
    setSearchText('');
    onSearch?.('');
  };

  const toggleSearch = () => {
    if (showOnlyLocalSearch) {
      setShowSearch(!showSearch);
      if (!showSearch) {
        setSearchText('');
        onSearch?.('');
      }
    } else {
      setShowSearch(!showSearch);
      if (!showSearch) {
        setSearchText('');
        onSearch?.('');
      }
      // Open filter when clicking search icon
      if (!isOpen && onToggle) {
        onToggle();
      }
    }
  };

  // Split filter items based on width
  const filterItemPairs = React.useMemo(() => {
    if (showOnlyLocalSearch || !filterItems.length) return [];

    const pairs = [];
    let currentPair = [];

    for (let i = 0; i < filterItems.length; i++) {
      const item = filterItems[i];

      // If item is full width, add it as a single item pair
      if (item.width === 'full' || !item.width) {
        if (currentPair.length > 0) {
          pairs.push([...currentPair]);
          currentPair = [];
        }
        pairs.push([item]);
        continue;
      }

      // Add item to current pair
      currentPair.push(item);

      // If pair is complete or it's the last item, add the pair
      if (currentPair.length === 2 || i === filterItems.length - 1) {
        pairs.push([...currentPair]);
        currentPair = [];
      }
    }

    return pairs;
  }, [filterItems, showOnlyLocalSearch]);

  const renderFilterItem = (item: IFilterItem) => {
    const itemWidth = item.width === 'half' ? '50%' : '100%';

    return (
      <View
        key={item.id}
        style={{
          width: itemWidth,
          paddingHorizontal: 5,
          paddingVertical: 5,
          paddingBottom: 1,
        }}>
        {item.component}
      </View>
    );
  };

  return (
    <View style={{ backgroundColor: ThemeColors.pageBackground }}>
      <LinearGradient
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          opacity: 1,
        }}
        locations={[0, 0.2, 0.5, 0.8, 1]}
        useAngle={true}
        angle={90}
        colors={[
          `${ThemeColors.primary_shades_bg_5}00`,
          `${ThemeColors.primary_shades_bg_5}60`,
          `${ThemeColors.primary_shades_bg_5}90`,
          `${ThemeColors.primary_shades_bg_5}60`,
          `${ThemeColors.primary_shades_bg_5}00`,
        ]}
      />
      {/* Filter With Search Header */}
      {!showOnlyLocalSearch && (
        <Pressable
          onPress={onToggle}
          className="flex-row items-center justify-between px-4 py-2 border-b border-gray-100 position-relative z-10">
          <View className="flex-row items-center">
            <View
              style={{ backgroundColor: ThemeColors.primary_tints_bg_8 }}
              className="p-1.5 rounded-md">
              <Feather
                name="filter"
                size={20}
                color={ThemeColors.primary_shades_bg_5}
              />
            </View>
            <Text
              style={{ color: ThemeColors.primary_shades_bg_5 }}
              className="ml-2.5 text-base font-semibold">
              {title}
            </Text>
          </View>
          <View className="flex-row items-center gap-2">
            {showLocalSearch && (
              <TouchableOpacity
                onPress={toggleSearch}
                style={{ backgroundColor: ThemeColors.primary_tints_bg_8 }}
                className="p-1.5 rounded-md">
                <Ionicons
                  name={showSearch ? 'close' : 'search'}
                  size={20}
                  color={ThemeColors.primary_shades_bg_5}
                />
              </TouchableOpacity>
            )}
            <View
              style={{ backgroundColor: ThemeColors.primary_tints_bg_8 }}
              className="p-1.5 rounded-md">
              <Ionicons
                name={isOpen ? 'chevron-up' : 'chevron-down'}
                size={22}
                color={ThemeColors.primary_shades_bg_5}
              />
            </View>
          </View>
        </Pressable>
      )}

      {/* Search Only Header */}
      {showOnlyLocalSearch && (
        <Pressable className="flex-row items-center justify-between px-4 py-2 border-b border-gray-100 position-relative z-10">
          <View className="flex-row items-center">
            <View
              style={{ backgroundColor: ThemeColors.primary_tints_bg_8 }}
              className="p-1.5 rounded-md">
              <Feather
                name="filter"
                size={20}
                color={ThemeColors.primary_shades_bg_5}
              />
            </View>
            <Text
              style={{ color: ThemeColors.textColor }}
              className="ml-2.5 text-base font-semibold">
              {title}
            </Text>
          </View>
          <View className="flex-row items-center gap-2">
            {showLocalSearch && (
              <TouchableOpacity
                onPress={toggleSearch}
                style={{ backgroundColor: ThemeColors.primary_tints_bg_8 }}
                className="p-1.5 rounded-md">
                <Ionicons
                  name={showSearch ? 'close' : 'search'}
                  size={20}
                  color={ThemeColors.primary_shades_bg_5}
                />
              </TouchableOpacity>
            )}
          </View>
        </Pressable>
      )}

      {/* Search Input Section */}
      {showSearch && showOnlyLocalSearch && (
        <LinearGradient
          colors={[
            ThemeColors.primary_tints_bg_7,
            ThemeColors.primary_tints_bg_10,
            ThemeColors.primary_tints_bg_7,
          ]}
          style={{
            borderBottomLeftRadius: bottomRadius,
            borderBottomRightRadius: bottomRadius,
            borderColor: ThemeColors.primary_shades_bg_5 + '20',
            borderWidth: 1,
          }}>
          <View className="px-3 py-3 position-relative z-10">
            <View className="flex-row items-center bg-white rounded-lg px-2 py-1 border border-gray-400">
              <Ionicons
                name="search"
                size={20}
                color={ThemeColors.primary_shades_bg_5}
              />
              <TextInput
                className={`flex-1 ml-2 text-base text-gray-800 pb-2 h-10`}
                placeholder={searchPlaceholder}
                value={searchText}
                onChangeText={handleSearch}
                placeholderTextColor="#9CA3AF"
                editable={!disableLocalSearch}
              />
              {searchText.length > 0 && (
                <TouchableOpacity onPress={handleClearSearch} className="p-1">
                  <Ionicons
                    name="close-circle-outline"
                    size={22}
                    color="#EF4444"
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </LinearGradient>
      )}

      {/* Filter Content */}
      {!showOnlyLocalSearch && isOpen && (
        <Animated.View
          style={{
            transform: [
              {
                scale: animatedScale.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.95, 1],
                }),
              },
            ],
            borderBottomLeftRadius: bottomRadius,
            borderBottomRightRadius: bottomRadius,
            borderWidth: 2,
            borderColor: ThemeColors.primary_shades_bg + '20',
            borderTopWidth: 0,
            overflow: 'hidden',
          }}>
          <LinearGradient
            colors={[
              ThemeColors.primary_tints_bg_7,
              ThemeColors.primary_tints_bg_10,
              ThemeColors.primary_tints_bg_7,
            ]}>
            <View className="px-2.5 py-2 position-relative z-10">
              {showSearch ? (
                <View className="flex-row items-center justify-center py-1 bg-white rounded-lg px-3 border border-gray-400">
                  <Ionicons
                    name="search"
                    size={20}
                    color={ThemeColors.primary_shades_bg_5}
                  />
                  <TextInput
                    className={`flex-1 ml-2 text-base text-gray-800 pb-2 h-10`}
                    placeholder={searchPlaceholder}
                    value={searchText}
                    onChangeText={handleSearch}
                    placeholderTextColor="#9CA3AF"
                    editable={!disableLocalSearch}
                  />
                  {searchText.length > 0 && (
                    <TouchableOpacity
                      onPress={handleClearSearch}
                      className="p-1">
                      <Ionicons
                        name="close-circle-outline"
                        size={22}
                        color="#EF4444"
                      />
                    </TouchableOpacity>
                  )}
                </View>
              ) : (
                <>
                  {/* Filter items layout */}
                  {filterItemPairs.length > 0 && (
                    <View className="space-y-1">
                      {filterItemPairs.map((pair, pairIndex) => (
                        <View key={pairIndex} className="flex-row">
                          {pair.map(item => renderFilterItem(item))}
                        </View>
                      ))}
                    </View>
                  )}
                  {/* Centered action buttons */}
                  {actionButtons && (
                    <View className="flex-row justify-center gap-2.5 mt-2 mb-1">
                      {actionButtons}
                    </View>
                  )}
                </>
              )}
            </View>
          </LinearGradient>
        </Animated.View>
      )}
    </View>
  );
};

export default CustomFilters;
