import React, { FC, useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, Pressable } from 'react-native';
import { useSelector } from 'react-redux';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { getCategoryList } from '../../ColorCatalogue/Services/CategorySelector.services';
import styles from '../style';
import CustomCards from '../../../../components/CustomCards';
import { CommonToastModel } from '../../../../utils/ToastMessageModel';
import CustomShimmerEffect from '../../../../components/CustomShimmerEffect';
import { Colors } from '../../../../theme/theme';
import CustomButton from '../../../../components/AllInputs/CustomButtons';

export interface I_Categories_Filter {
  onPress: (id: string, type: string) => void;
  selectedCategories: string;
  onClose: () => void;
}

const CategoriesFilterList: FC<I_Categories_Filter> = ({
  onPress,
  selectedCategories,
  onClose,
}) => {
  const [allCategories, setAllCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errors, setErrors] = useState<any[]>([]);
  const [getSelectedCategories, setSelectedCategories] = useState('');
  const [getSelectedCategoriesType, setSelectedCategoriesType] = useState('');
  const allProductCategories = useSelector(
    (state: any) => state.productsCategories,
  );
  const userDepo = useSelector((state: any) => state.loginUserDepotData);

  const handleError = (index: number) => {
    const newErrors = [...errors];
    newErrors[index] = true;
    setErrors(newErrors);
  };

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const data = await getCategoryList(133);
      const mapped = data.map((item: any) => ({ ...item }));
      setAllCategories(mapped);
    } catch (err: any) {
      console.log('Failed to fetch categories', err);
      setAllCategories([]);
      CommonToastModel(
        'error',
        err?.error?.response?.data?.errorMessage ||
        'Something went wrong! Please try again.',
        8000,
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (allProductCategories && allProductCategories.length > 0) {
      setAllCategories(allProductCategories);
      setLoading(false);
    } else {
      fetchCategories();
    }
  }, [allProductCategories]);

  useEffect(() => {
    if (selectedCategories) {
      setSelectedCategories(selectedCategories);
    }
  }, [selectedCategories]);

  const selectCategory = (
    id: string,
    type: 'mainCategories' | 'subCategories',
  ) => {
    if (id) {
      setSelectedCategories(id);
      setSelectedCategoriesType(type);
    } else if (allCategories.length > 0) {
      setSelectedCategories(allCategories[0].id);
      setSelectedCategoriesType('mainCategories');
    }
  };

  return (
    <>
      <View style={{ ...styles.bookletContent, marginVertical: 10 }}>
        <Text style={{ ...styles.headerText }}>Filter Categories</Text>
      </View>

      <ScrollView style={{ height: 300 }}>
        {loading ? (
          <View style={{ paddingHorizontal: 10 }}>
            <CustomShimmerEffect
              borderRadius={10}
              height={100}
              width={'100%'}
              count={3}
            />
          </View>
        ) : (
          allCategories &&
          allCategories.length > 0 &&
          allCategories.map((item, index) => (
            <View key={index}>
              <Pressable
                onPress={() => selectCategory(item.id, 'mainCategories')}
                style={{ ...styles.filterListStyle }}>
                <View
                  style={{
                    marginVertical: 8,
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: '100%',
                  }}>
                  {errors[index] ? (
                    <Image
                      source={require('../../../../assets/images/no-picture.png')}
                      style={{ height: 40, width: 40, borderRadius: 8 }}
                    />
                  ) : (
                    <Image
                      source={{ uri: item.images[0]?.url }}
                      onError={() => handleError(index)}
                      style={{ height: 40, width: 40, borderRadius: 8 }}
                    />
                  )}
                  <Text style={{ ...styles.filterbookletText }}>{item.name}</Text>
                  {item.id === getSelectedCategories && (
                    <View style={{ ...styles.checkMark }}>
                      <Ionicons
                        name="checkmark-circle"
                        size={18}
                        color={Colors.color_GradBtn_green}
                      />
                    </View>
                  )}
                </View>
                {item.child && item.child.length > 0 && (
                  <Text style={{ ...styles.childLength }}>
                    {item.child.length} more sub categories
                  </Text>
                )}
              </Pressable>

              {item.child && item.child.length > 0 && (
                <View
                  style={{
                    backgroundColor: Colors.color_light_gray,
                    padding: 10,
                    flexWrap: 'wrap',
                    flexDirection: 'row',
                  }}>
                  {item.child.map((subChild: any, indexSub: number) => (
                    <Pressable
                      onPress={() =>
                        selectCategory(subChild.id, 'subCategories')
                      }
                      style={{ width: '31%', margin: 3 }}
                      key={indexSub}>
                      <CustomCards>
                        <View style={{ padding: 2 }}>
                          {errors[index] ? (
                            <Image
                              source={require('../../../../assets/images/no-picture.png')}
                              style={{ height: 40, width: 40, borderRadius: 8 }}
                            />
                          ) : (
                            <Image
                              source={{ uri: subChild.images[0]?.url }}
                              style={{ height: 40, width: 40, borderRadius: 8 }}
                              onError={() => handleError(index)}
                            />
                          )}
                          <Text
                            numberOfLines={1}
                            style={{
                              ...styles.filterbookletText,
                              fontSize: 10,
                              textTransform: 'capitalize',
                              marginLeft: 5,
                            }}>
                            {subChild.name.toLowerCase()}
                          </Text>
                          {subChild.id === getSelectedCategories && (
                            <View style={{ ...styles.checkMark }}>
                              <Ionicons
                                name="checkmark-circle"
                                size={18}
                                color={Colors.color_GradBtn_green}
                              />
                            </View>
                          )}
                        </View>
                      </CustomCards>
                    </Pressable>
                  ))}
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>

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
          onPress={() =>
            onPress(getSelectedCategories, getSelectedCategoriesType)
          }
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
    </>
  );
};

export default CategoriesFilterList;
