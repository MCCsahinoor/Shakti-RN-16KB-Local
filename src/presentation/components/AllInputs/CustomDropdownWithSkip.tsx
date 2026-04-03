import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  TouchableOpacity,
  Animated,
  FlatList,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import LottieView from 'lottie-react-native';
import {Colors, Fonts} from '../../theme/theme';
import CustomBottomSheet from '../CustomBottomSheet';
import Ionicons from 'react-native-vector-icons/Ionicons';
import NoDataFound from '../NoDataFound';

interface DropdownItem {
  [key: string]: any;
}

interface CustomDropdownWithSkipProps<T extends DropdownItem> {
  dataList: T[];
  label: string;
  setSelectedValue: (value: T | null) => void;
  selectedValue: T | null;
  requiredStar?: boolean;
  lovValue: string;
  readOnly?: boolean;
  showLoaderContent?: boolean;
  requiredDoubleStar?: boolean;
  autoSelect?: boolean;
  placeholder?: string;
  error?: string;
  customRenderItem?: (item: any) => React.ReactNode;
  onEndReachedExecuted: () => void;
  isServerSearch: boolean;
  isSearchKeyword?: (value: string) => void;
}

function CustomDropdownWithSkip<T extends DropdownItem>({
  dataList,
  label,
  setSelectedValue,
  selectedValue,
  requiredStar,
  lovValue,
  readOnly,
  showLoaderContent,
  requiredDoubleStar,
  autoSelect = false,
  placeholder = 'Select',
  error,
  customRenderItem,
  onEndReachedExecuted,
  isServerSearch,
  isSearchKeyword,
}: CustomDropdownWithSkipProps<T>) {
  const [isVisible, setIsVisible] = useState(false);
  const [rotateAnim] = useState(new Animated.Value(0));
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const filteredData = isServerSearch
    ? dataList
    : dataList?.filter((item: T) =>
        item[lovValue]?.toLowerCase().includes(searchKeyword.toLowerCase()),
      );

  const handleSearchChange = (text: string) => {
    setSearchKeyword(text);
    if (isServerSearch && isSearchKeyword) {
      isSearchKeyword(text);
    }
  };

  const toggleDropdown = () => {
    setIsVisible(!isVisible);
    Animated.timing(rotateAnim, {
      toValue: isVisible ? 0 : 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    if (autoSelect && dataList?.length === 1 && !selectedValue) {
      setSelectedValue(dataList[0]);
    }
  }, [autoSelect, dataList, selectedValue]);

  return (
    <View style={stylesIn.FormGroup}>
      <View
        style={[
          stylesIn.FormInput,
          readOnly && stylesIn.readOnlyInput,
          error && stylesIn.errorInput,
        ]}
        pointerEvents={readOnly ? 'none' : 'auto'}>
        <Text
          style={[stylesIn.FormLabel, readOnly && stylesIn.readOnlyLabel]}
          numberOfLines={1}>
          {label}:{requiredStar && <Text style={stylesIn.RequiredStar}>*</Text>}
          {requiredDoubleStar && <Text style={stylesIn.RequiredStar}>*</Text>}
        </Text>
        <Pressable style={[stylesIn.InputValue]} onPress={toggleDropdown}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[
              selectedValue
                ? stylesIn.selectedTextStyle
                : stylesIn.placeholderStyle,
              stylesIn.inputText,
              readOnly && stylesIn.readOnlyText,
            ]}>
            {selectedValue?.[lovValue] || placeholder}
          </Text>
          <View
            style={[
              stylesIn.iconContainer,
              readOnly && stylesIn.readOnlyIconContainer,
            ]}>
            {showLoaderContent ? (
              <LottieView
                autoPlay
                style={stylesIn.loader}
                source={require('../../assets/lotty/contentLoader.json')}
              />
            ) : (
              <Animated.View style={[stylesIn.iconWrapper]}>
                <Ionicons
                  name={isVisible ? 'chevron-up' : 'chevron-down'}
                  size={14}
                  color={Colors.color_gray}
                />
              </Animated.View>
            )}
          </View>
        </Pressable>
      </View>
      {error && <Text style={stylesIn.errorMsgStyle}>{error}</Text>}

      {isVisible && (
        <CustomBottomSheet
          isVisible={isVisible}
          onClose={toggleDropdown}
          sheetTitle={label}>
          <View style={stylesIn.bottomSheetContent}>
            <View style={stylesIn.SearchFilterGroup}>
              <View style={stylesIn.searchContainer}>
                <Ionicons
                  style={stylesIn.searchIcon}
                  name="search"
                  size={20}
                  color={Colors.color_gray}
                />
                <TextInput
                  style={stylesIn.SearchInput}
                  placeholder="Search Keyword..."
                  placeholderTextColor="#888"
                  value={searchKeyword}
                  onChangeText={handleSearchChange}
                />
              </View>
              {searchKeyword.length > 0 && (
                <TouchableOpacity
                  style={stylesIn.clearButton}
                  onPress={() => setSearchKeyword('')}>
                  <FontAwesome
                    name="times-circle"
                    size={18}
                    color={Colors.color_red}
                  />
                </TouchableOpacity>
              )}
            </View>
            {filteredData?.length === 0 ? (
              <NoDataFound isApiCall={true} content="No Data Found" />
            ) : (
              <FlatList
                style={stylesIn.flatListStyle}
                data={[{[lovValue]: 'Select'} as unknown as T, ...filteredData]}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={stylesIn.itemListLoop}
                    onPress={() => {
                      setSelectedValue(
                        item[lovValue] === 'Select' ? null : item,
                      );
                      toggleDropdown();
                    }}>
                    {customRenderItem ? (
                      customRenderItem(item)
                    ) : (
                      <Text
                        style={[
                          stylesIn.itemTextStyle,
                          (selectedValue?.[lovValue] === item[lovValue] ||
                            (!selectedValue && item[lovValue] === 'Select')) &&
                            stylesIn.selectedItemText,
                        ]}>
                        {item[lovValue]}
                      </Text>
                    )}

                    <FontAwesome
                      name={
                        selectedValue?.[lovValue] === item[lovValue] ||
                        (!selectedValue && item[lovValue] === 'Select')
                          ? 'check-circle'
                          : 'circle'
                      }
                      size={18}
                      color={
                        selectedValue?.[lovValue] === item[lovValue] ||
                        (!selectedValue && item[lovValue] === 'Select')
                          ? Colors.primary_shades_bg
                          : Colors.color_gray
                      }
                    />
                  </TouchableOpacity>
                )}
                keyExtractor={(item, index) => item[lovValue] + index}
                contentContainerStyle={stylesIn.itemListView}
                onEndReached={() => {
                  setIsLoadingMore(true);
                  onEndReachedExecuted();
                }}
                onEndReachedThreshold={0.2}
                showsVerticalScrollIndicator={true}
                nestedScrollEnabled={true}
                ListFooterComponent={() =>
                  isLoadingMore && filteredData.length > 10 ? (
                    <View style={stylesIn.loadingMoreContainer}>
                      <Text style={stylesIn.loadingMoreText}>
                        Loading more...
                      </Text>
                    </View>
                  ) : null
                }
              />
            )}
          </View>
        </CustomBottomSheet>
      )}
    </View>
  );
}

const stylesIn = StyleSheet.create({
  FormGroup: {
    marginBottom: 0,
  },
  FormInput: {
    borderRadius: 6, // Match CustomInputField
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 6,
    height: 43,
    shadowColor: 'rgba(0, 0, 0, 0.8)',
    elevation: 2,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    borderWidth: 1,
    borderColor: Colors.color_gray,
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: Colors.full_white,
  },
  FormLabel: {
    flex: 0.4,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_gray,
    fontSize: 11,
    paddingHorizontal: 6,
    paddingVertical: 3,
    margin: 0,
    padding: 0,
    maxWidth: '35%',
    textAlign: 'left',
    marginTop: 5,
    flexShrink: 1,
  },
  InputValue: {
    flex: 0.6,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    flexShrink: 1,
  },
  inputText: {
    textAlign: 'right',
    flex: 1,
    marginRight: 5,
    maxWidth: '85%',
  },
  selectedTextStyle: {
    margin: 0,
    padding: 0,
    fontFamily: Fonts.RobotoMedium,
    color: Colors.color_black,
    fontSize: 12,
    lineHeight: 15,
    paddingVertical: 3,
  },
  placeholderStyle: {
    margin: 0,
    padding: 0,
    fontFamily: Fonts.RobotoMedium,
    color: Colors.color_gray,
    fontSize: 12,
    lineHeight: 15,
    paddingVertical: 3,
  },
  iconContainer: {
    position: 'relative',
    right: 0,
    width: 32,
    minHeight: '100%',
    backgroundColor: Colors.full_white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    borderLeftWidth: 1,
    borderLeftColor: Colors.color_light_gray,
  },
  iconWrapper: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  selectedIconWrapper: {
    backgroundColor: Colors.color_green + '10',
  },
  loader: {
    height: 16,
    width: 16,
    borderColor: Colors.full_white,
    marginRight: 2,
  },
  RequiredStar: {
    color: Colors.color_red,
  },
  SearchFilterGroup: {
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    borderWidth: 1,
    borderRadius: 10,
    borderColor: Colors.color_gray,
    borderStyle: 'solid',
    marginBottom: 5,
    paddingHorizontal: 5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: 5,
    flex: 1,
  },
  searchIcon: {
    marginLeft: 7,
  },
  clearButton: {
    right: 15,
  },
  itemListView: {
    flexGrow: 1,
  },
  itemListLoop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
    paddingTop: 15,
  },
  itemTextStyle: {
    paddingBottom: 5,
    fontFamily: Fonts.RobotoMedium,
    color: Colors.color_black,
    fontSize: 14,
    width: '85%',
    marginLeft: 5,
  },
  SearchInput: {
    paddingBottom: 5,
    fontFamily: Fonts.RobotoLight,
    color: Colors.color_black,
    fontSize: 14,
    width: '85%',
    marginLeft: 5,
    height: 40,
    paddingTop: 5,
  },
  readOnlyInput: {
    backgroundColor: Colors.color_light_gray,
    borderColor: Colors.color_gray,
    borderRadius: 6,
    shadowOpacity: 0.1,
    elevation: 1,
  },
  readOnlyLabel: {
    color: Colors.color_dark_gray + '90',
    fontFamily: Fonts.PoppinsRegular,
  },
  readOnlyText: {
    color: Colors.color_dark_gray + '90',
    fontFamily: Fonts.RobotoRegular,
  },
  readOnlyIconContainer: {
    backgroundColor: Colors.full_white,
    borderLeftColor: Colors.color_light_gray + '80',
    opacity: 0.7,
  },
  selectedItemText: {
    color: Colors.primary_shades_bg,
    fontFamily: Fonts.RobotoMedium,
  },
  errorInput: {
    borderColor: Colors.color_red,
  },
  errorMsgStyle: {
    fontSize: 9,
    color: Colors.color_red,
    fontFamily: Fonts.PoppinsMedium,
    marginTop: 3,
    marginLeft: 5,
  },
  flatListStyle: {
    flex: 1,
    minHeight: 150,
  },
  bottomSheetContent: {
    flex: 1,
    maxHeight: 300,
    minHeight: 300,
  },
  loadingMoreContainer: {
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingMoreText: {
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_gray,
    fontSize: 12,
  },
  emptyIcon: {
    marginBottom: 6,
  },
  emptyContainer: {
    flex: 1,
    minHeight: 150,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  emptyText: {
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_gray,
    fontSize: 12,
  },
});

export default CustomDropdownWithSkip;
