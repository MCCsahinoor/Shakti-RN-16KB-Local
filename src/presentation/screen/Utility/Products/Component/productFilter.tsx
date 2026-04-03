import React, { FC, useEffect, useState } from 'react';
import { View, Text, Pressable, Image, ScrollView } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import styles from '../style'; import { Colors, Fonts } from '../../../../theme/theme';
import NoDataFound from '../../../../components/NoDataFound';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
;

export interface I_Product_Filter {
  onPress: (selectedFilters: { [key: string]: string[] }) => void;
  selectedCategories?: string;
  type?: string;
  initialFilters?: { [key: string]: string[] };
  searchFilters?: any[];
  onClose: () => void;
}

const ProductFilter: FC<I_Product_Filter> = ({
  onPress,
  selectedCategories,
  type,
  initialFilters = {},
  searchFilters = [],
  onClose,
}) => {
  const [allFilterAbleProps, setAllFilterAbleProps] = useState<any[]>([]);
  const [selectedFilterGroups, setSelectedFilterGroups] = useState<{
    [key: string]: any[];
  }>({});
  const [selectedFilterData, setSelectedFilterData] = useState<any>(null);
  const [selectedFilters, setSelectedFilters] = useState<{
    [key: string]: string[];
  }>(initialFilters);
  const [errors, setErrors] = useState<any[]>([]);

  useEffect(() => {
    if (searchFilters && searchFilters.length > 0) {
      optimizeDataFilter(searchFilters);
    }
  }, [searchFilters]);

  const handleError = (index: number) => {
    const newErrors = [...errors];
    newErrors[index] = true;
    setErrors(newErrors);
  };

  const optimizeDataFilter = (filters: any[]) => {
    const filterProps = filters || [];
    setAllFilterAbleProps(filterProps);
    setSelectedFilterData(filterProps[0] || null);
    groupFilterValues(filterProps);
  };

  const groupFilterValues = (filterProps: any[]) => {
    const groupedFilters: { [key: string]: any[] } = {};
    filterProps.forEach(filter => {
      filter.filter_values.forEach((value: any) => {
        if (!groupedFilters[filter.filter_id]) {
          groupedFilters[filter.filter_id] = [];
        }
        groupedFilters[filter.filter_id].push(value);
      });
    });
    setSelectedFilterGroups(groupedFilters);
  };

  const selectFilterRecod = (selectedItem: any) => {
    setSelectedFilterData(selectedItem);
  };

  const handleCheckboxChange = (
    filterId: string,
    value: string,
    isChecked: boolean,
  ) => {
    setSelectedFilters(prevState => {
      const newFilters = { ...prevState };
      if (isChecked) {
        if (!newFilters[filterId]) {
          newFilters[filterId] = [];
        }
        newFilters[filterId].push(value);
      } else {
        if (newFilters[filterId]) {
          newFilters[filterId] = newFilters[filterId].filter(
            item => item !== value,
          );
          if (newFilters[filterId].length === 0) {
            delete newFilters[filterId];
          }
        }
      }
      return newFilters;
    });
  };

  const handleReset = () => {
    setSelectedFilters({});
  };

  useEffect(() => {
    console.log('Initial filters updated:', initialFilters);
    setSelectedFilters(initialFilters || {});
  }, [initialFilters]);

  return (
    <View style={styles.container}>
      <View>
        <View style={{ ...styles.bookletContent, marginBottom: 10 }}>
          <Text style={styles.headerText}>Filter</Text>
          {searchFilters && searchFilters.length > 0 && (
            <Text
              onPress={handleReset}
              style={{ ...styles.sheenText, color: Colors.color_black }}>
              <FontAwesome name="redo" size={15} /> Reset
            </Text>
          )}
        </View>

        <View>
          {searchFilters && searchFilters.length > 0 ? (
            <View style={{ display: 'flex', flexDirection: 'row' }}>
              <View
                style={{
                  width: '30%',
                  borderRightColor: Colors.color_dark_gray,
                  borderRightWidth: 1,
                  paddingRight: 0,
                }}>
                {allFilterAbleProps.map((item: any, index: number) => (
                  <View key={index}>
                    <Pressable onPress={() => selectFilterRecod(item)}>
                      <View
                        style={{
                          padding: 2,
                          borderBottomColor: Colors.color_light_gray,
                          borderBottomWidth:
                            index === allFilterAbleProps.length - 1 ? 0 : 1,
                        }}>
                        {errors[index] ? (
                          <Image
                            source={require('../../../../assets/images/no-picture.png')}
                            style={{ height: 30, width: 30, resizeMode: 'cover' }}
                            resizeMode="contain"
                          />
                        ) : (
                          <Image
                            source={{ uri: item.filter_image_url }}
                            style={{ height: 30, width: 30, resizeMode: 'cover' }}
                            onError={() => handleError(index)}
                          />
                        )}
                        <Text
                          style={{
                            fontSize: 12,
                            textTransform: 'capitalize',
                            marginLeft: 0,
                            fontFamily: Fonts.PoppinsMedium,
                          }}>
                          {item.filter_name.toLowerCase()}
                        </Text>
                      </View>
                    </Pressable>
                    {selectedFilterData?.filter_id === item.filter_id && (
                      <View
                        style={{
                          backgroundColor: Colors.color_GradHead_green,
                          position: 'absolute',
                          right: 0,
                          height: '100%',
                          borderTopLeftRadius: 5,
                          borderBottomLeftRadius: 5,
                        }}>
                        <Text
                          style={{ color: Colors.color_bg, fontSize: 10 }}></Text>
                      </View>
                    )}
                  </View>
                ))}
              </View>

              {/* Right: Filter Values */}
              <View style={{ width: '70%' }}>
                <ScrollView
                  style={{ padding: 10, paddingTop: 0, maxHeight: 300 }}>
                  {selectedFilterData &&
                    selectedFilterGroups[selectedFilterData.filter_id] &&
                    selectedFilterGroups[selectedFilterData.filter_id].length >
                    0 &&
                    selectedFilterGroups[selectedFilterData.filter_id].map(
                      (item: any, index: number) => {
                        const isChecked =
                          selectedFilters[
                            selectedFilterData.filter_id
                          ]?.includes(item.value) || false;
                        return (
                          <View
                            key={index}
                            style={{ ...styles.activityItem, marginVertical: 5 }}>
                            <View style={{ width: '85%' }}>
                              <Text style={styles.label}>{item.value}</Text>
                            </View>
                            <Pressable
                              onPress={() =>
                                handleCheckboxChange(
                                  selectedFilterData.filter_id,
                                  item.value,
                                  !isChecked,
                                )
                              }
                              style={styles.checkboxContainer}>
                              <FontAwesome
                                name={isChecked ? 'check-square' : 'square'}
                                size={18}
                                color={
                                  isChecked
                                    ? Colors.color_GradBtn_green
                                    : Colors.color_dark_blue
                                }
                              />
                            </Pressable>
                          </View>
                        );
                      },
                    )}
                </ScrollView>
              </View>
            </View>
          ) : (
            <View style={{ marginVertical: 10 }}>
              <NoDataFound isApiCall={true} />
            </View>
          )}
        </View>
      </View>

      {searchFilters && searchFilters.length > 0 && (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            gap: 10,
            marginBottom: -15,
            marginTop: 15,
          }}>
          <CustomButton
            title={'Close'}
            onPress={onClose}
            key={'CloseButton'}
            paddingVertical={7}
            paddingHorizontal={25}
            fontSize={15}
            isAPICall={false}
            disabled={false}
            radius={20}
            type={'Raised'}
            bgColor={Colors.RedColor}
          />
          <CustomButton
            title={'Apply'}
            onPress={() => onPress(selectedFilters)}
            key={'ApplyButton'}
            paddingVertical={7}
            paddingHorizontal={25}
            fontSize={15}
            isAPICall={false}
            disabled={false}
            radius={20}
            type={'Raised'}
            bgColor={Colors.primary_shades_bg_5}
          />
        </View>
      )}
    </View>
  );
};

export default ProductFilter;
