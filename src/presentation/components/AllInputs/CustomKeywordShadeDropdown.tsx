import React, {useEffect, useState} from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import LottieView from 'lottie-react-native';
import NoDataFound from '../NoDataFound';
import {Colors, Fonts} from '../../theme/theme';
import CustomBottomSheet from '../CustomBottomSheet';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomShimmerEffect from '../CustomShimmerEffect';

interface CustomKeywordShadeDropdownProps {
  dataList: any[];
  label: string;
  showlabel?: boolean;
  labelDefault?: boolean;
  setSelectedValue: (value: any) => void;
  selectedValue: any;
  requiredStar?: boolean;
  lovValue: string;
  readOnly?: boolean;
  showLoaderContent?: boolean;
  onKeywordChanged: (keyword: string) => void;
  IsKeywordSearchLoading?: boolean;
  setIsKeywordClean?: any;
  customRenderItem?: (item: any) => React.ReactNode;
}

const CustomKeywordShadeDropdown = ({
  dataList,
  label,
  showlabel,
  labelDefault,
  setSelectedValue,
  selectedValue,
  requiredStar,
  lovValue,
  readOnly,
  showLoaderContent,
  onKeywordChanged,
  IsKeywordSearchLoading,
  setIsKeywordClean,
  customRenderItem,
}: CustomKeywordShadeDropdownProps) => {
  useEffect(() => {
    // console.log('ex dataList', dataList);
  }, [selectedValue, dataList]);
  const [isVisible, setIsVisible] = useState(false);
  const toggleDropdown = () => {
    setIsVisible(!isVisible);
  };
  const [searchKeyword, setSearchKeyword] = useState('');

  const filteredData = dataList?.filter((item: any) =>
    item[lovValue]?.toLowerCase().includes(searchKeyword.toLowerCase()),
  );
  const handleSelect = (value: any) => {
    setSelectedValue(value);
    toggleDropdown();
  };

  const ItemSeparator = () => {
    return <View style={stylesIn.separator} />;
  };

  const EmptyListComponent = ({contentText}: any) => {
    return (
      <View style={{marginTop: 30, marginBottom: 30}}>
        <NoDataFound
          content={contentText ? contentText : 'No Data Found'}
          isApiCall={true}
          fontSize={14}
          lineHeight={20}
        />
      </View>
    );
  };

  return (
    <View style={{...stylesIn.FormGroup}}>
      {labelDefault && (
        <Text style={{...stylesIn.upperFormLabel}}>
          {label}:{' '}
          {requiredStar && <Text style={{...stylesIn.RequiredStar}}>*</Text>}
        </Text>
      )}
      <View
        style={{
          ...stylesIn.FormInput,
          backgroundColor: readOnly
            ? Colors.color_light_gray
            : Colors.full_white,
        }}
        pointerEvents={readOnly ? 'none' : 'auto'}>
        {!labelDefault && (
          <Text style={{...stylesIn.FormLabel}}>
            {label}:{' '}
            {requiredStar && <Text style={{...stylesIn.RequiredStar}}>*</Text>}
          </Text>
        )}
        <Pressable style={{...stylesIn.InputValue}} onPress={toggleDropdown}>
          <Text
            numberOfLines={1}
            style={[
              selectedValue
                ? stylesIn.selectedTextStyle
                : stylesIn.placeholderStyle,
              {
                textAlign: labelDefault ? 'left' : 'right',
                flex: 1,
                marginRight: 5,
              },
            ]}>
            {selectedValue && selectedValue[lovValue]
              ? selectedValue[lovValue]
              : 'Search & Select'}
          </Text>
          <View
            style={{
              position: 'relative',
              right: 0,
              width: 30,
              minHeight: '100%',
              backgroundColor: readOnly
                ? Colors.color_light_gray
                : Colors.full_white,
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column',
              justifyContent: 'center',
              paddingHorizontal: 5,
              borderTopRightRadius: 5,
              borderBottomRightRadius: 5,
              borderLeftWidth: 1,
              borderLeftColor: readOnly ? '#00000010' : Colors.color_light_gray,
            }}>
            {showLoaderContent && (
              <LottieView
                autoPlay
                style={{
                  height: 18,
                  width: 18,
                  borderColor: Colors.full_white,
                  marginRight: 2,
                }}
                source={require('../../assets/lotty/contentLoader.json')}
              />
            )}
            {!showLoaderContent && (
              <Ionicons name="search" size={16} color={Colors.color_gray} />
            )}
          </View>
        </Pressable>
      </View>
      {isVisible && (
        <CustomBottomSheet
          isVisible={isVisible}
          onClose={toggleDropdown}
          sheetTitle={label}>
          <View style={{...stylesIn.SearchFilterGroup}}>
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-start',
                paddingVertical: 5,
              }}>
              <Ionicons
                style={{marginLeft: 7, marginTop: 1}}
                name="search"
                size={20}
                color={Colors.color_gray}
              />
              <TextInput
                style={{...stylesIn.SearchInput}}
                placeholder="Search Keyword..."
                placeholderTextColor="#888"
                defaultValue={searchKeyword}
                onChangeText={e => {
                  onKeywordChanged(e);
                  setSearchKeyword(e);
                }}
              />
            </View>
            {searchKeyword.length > 0 && (
              <TouchableOpacity
                style={{right: 15}}
                onPress={() => {
                  onKeywordChanged('');
                  setSearchKeyword('');
                  setIsKeywordClean && setIsKeywordClean(true);
                }}>
                <FontAwesome
                  name="times-circle"
                  size={18}
                  color={Colors.color_red}
                />
              </TouchableOpacity>
            )}
          </View>
          {IsKeywordSearchLoading && (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: 10,
                // marginBottom: 25,
              }}>
              <CustomShimmerEffect count={3} height={42} width={100} />
            </View>
          )}
          {!IsKeywordSearchLoading &&
            searchKeyword.length > 0 &&
            dataList &&
            dataList.length > 0 && (
              <FlatList
                style={stylesIn.itemListView}
                data={dataList}
                ItemSeparatorComponent={ItemSeparator}
                contentContainerStyle={{paddingBottom: 30}}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={stylesIn.itemListLoop}
                    onPress={() => {
                      handleSelect(item);
                    }}>
                    {customRenderItem ? (
                      customRenderItem(item)
                    ) : (
                      <Text style={stylesIn.itemTextStyle}>
                        {item[lovValue]}
                      </Text>
                    )}
                    {selectedValue &&
                    selectedValue[lovValue] === item[lovValue] ? (
                      <FontAwesome
                        name="check"
                        size={13}
                        color={Colors.color_green}
                      />
                    ) : (
                      <FontAwesome
                        name="circle"
                        size={17}
                        color={Colors.color_gray}
                      />
                    )}
                  </TouchableOpacity>
                )}
              />
            )}
          {!IsKeywordSearchLoading &&
            searchKeyword.length > 0 &&
            dataList &&
            dataList.length === 0 && (
              <View style={{marginTop: 30, marginBottom: 30}}>
                <NoDataFound
                  content={'No Data Found'}
                  isApiCall={true}
                  fontSize={14}
                  lineHeight={20}
                />
              </View>
            )}
          {!IsKeywordSearchLoading && searchKeyword.length === 0 && (
            <View style={{marginTop: 30, marginBottom: 30}}>
              <NoDataFound
                content={'Search ' + label + ' (Min 3 Character)'}
                isApiCall={true}
                fontSize={14}
                lineHeight={20}
              />
            </View>
          )}
        </CustomBottomSheet>
      )}
    </View>
  );
};
const stylesIn = StyleSheet.create({
  separator: {
    height: 1,
    width: '100%',
    backgroundColor: '#00000010',
  },
  FormGroup: {
    marginBottom: 0,
  },
  FormInput: {
    borderRadius: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingLeft: 6,
    height: 43,
    shadowColor: 'rgba(0, 0, 0, 0.8)',
    elevation: 2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    borderWidth: 1,
    borderColor: Colors.color_gray,
    width: '100%',
    position: 'relative',
  },
  upperFormLabel: {
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_black,
    fontSize: 11,
    marginLeft: 2,
    marginBottom: 3,
    textAlign: 'left',
  },
  FormLabel: {
    flex: 1,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_gray,
    fontSize: 11,
    paddingHorizontal: 6,
    paddingVertical: 3,
    margin: 0,
    padding: 0,
    maxWidth: '40%',
    textAlign: 'left',
    marginTop: 5,
  },
  InputValue: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    flex: 2,
    position: 'relative',
  },
  selectedTextStyle: {
    margin: 0,
    padding: 0,
    fontFamily: Fonts.RobotoMedium,
    color: Colors.color_black,
    fontSize: 12,
    lineHeight: 15,
    maxWidth: '90%',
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
    textAlign: 'right',
  },
  RequiredStar: {
    color: Colors.color_red,
  },
  // angleIcon: {
  //     fontSize: 14,
  //     color: Colors.color_gray,
  // },
  // new code entry
  SearchFilterGroup: {
    backgroundColor: 'transparent',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    borderWidth: 1,
    borderRadius: 10,
    borderColor: Colors.color_gray,
    borderStyle: 'solid',
    marginBottom: 5,
  },
  SearchIcon: {
    color: Colors.color_gray,
    marginLeft: 5,
    marginRight: 10,
    fontSize: 18,
  },
  itemListView: {
    height: 200,
    overflow: 'scroll',
  },
  itemListLoop: {
    // borderBottomWidth: 1,
    // borderBottomColor: Colors.full_whiteLThree,
    // borderStyle: 'solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 5,
    paddingVertical: 8,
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
  },
  CrossIcon: {
    marginLeft: 1,
    color: Colors.color_light_gray,
  },
});

export default CustomKeywordShadeDropdown;
