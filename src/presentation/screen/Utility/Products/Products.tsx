import {Image, Pressable, ScrollView, Text, View} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import styles from './style';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomCards from '../../../components/CustomCards';
import {Colors} from '../../../theme/theme';
import ProductCardShimmer from './Component/ProductCardShimmer';
import {ColorCatalogueRepository} from '../../../../infrastructure/repositories/utility/ColorCatalogueRepository';
import {GetCategoryListUseCase} from '../../../../domain/useCases/colorCatalogue/CatagoryList.usecase';
import NoDataFound from '../../../components/NoDataFound';
import {useFocusEffect} from '@react-navigation/native';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import {CommonToastModel} from '../../../utils/ToastMessageModel';

const ProductCategories = ({navigation}: any) => {
  const {userDetails, fetchUserDetails} = useUserDetails();
  const [loading, setLoading] = useState<boolean>(true);
  const [errors, setErrors] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const repository = new ColorCatalogueRepository();
  const getCategoryListUseCase = new GetCategoryListUseCase(repository);

  useEffect(() => {
    if (!userDetailsData && userDetails) {
      setUserDetailsData(userDetails);
    }
  }, [userDetails]);

  useEffect(() => {
    if (!userDetails) {
      fetchUserDetails();
    }
  }, []);

  const handleError = (index: number) => {
    const newErrors = [...errors];
    newErrors[index] = true;
    setErrors(newErrors);
  };

  const handleItemPress = (id: string) => {
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.EsambandhProductList,
      params: {categorieId: id},
    });
  };

  const fetchCategories = async (userData: any) => {
    try {
      setLoading(true);

      const depotCode = userData?.userDepot?.[0]?.appl_depot_code;
      if (!depotCode) {
        CommonToastModel('error', 'Depot code not found', 3000);
        return;
      }
      const response = await getCategoryListUseCase.execute({
        depot_codes: [depotCode || ''],
        keyword: '',
      });

      const formattedData = response.catalogueList
        .map((item: any) => ({
          ...item,
          isSelected: false,
        }))
        .sort((a: any, b: any) => a.name.localeCompare(b.name));

      setCategories(formattedData);
    } catch (error: any) {
      console.error('Failed to fetch categories:', error.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (userDetailsData) fetchCategories(userDetailsData);
      return () => {};
    }, [userDetailsData]),
  );

  return (
    <>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Product Categories'}
        height={100}
      />
      <ScrollView>
        <View style={styles.container}>
          {loading ? (
            <ProductCardShimmer />
          ) : categories.length > 0 ? (
            categories.map((item, index) => (
              <View style={{marginBottom: 10}} key={index}>
                <CustomCards>
                  <Pressable onPress={() => handleItemPress(item.id)}>
                    <View style={styles.bookletStyle}>
                      <View style={{width: '25%'}}>
                        {errors[index] ? (
                          <Image
                            source={require('../../../assets/images/no-picture.png')}
                            style={{
                              height: 65,
                              width: '100%',
                              resizeMode: 'cover',
                              borderRadius: 8,
                            }}
                          />
                        ) : (
                          <Image
                            source={{uri: item.images?.[0]?.url}}
                            style={{
                              height: 65,
                              width: '100%',
                              resizeMode: 'cover',
                              borderRadius: 8,
                            }}
                            onError={() => handleError(index)}
                          />
                        )}
                      </View>
                      <View
                        style={{
                          ...styles.bookletContent,
                          width: '75%',
                          paddingLeft: 10,
                        }}>
                        <Text style={styles.bookletText}>{item.name}</Text>
                        <Ionicons
                          name="chevron-forward-circle-outline"
                          size={25}
                          style={{color: Colors.color_dark_gray}}
                        />
                      </View>
                    </View>
                  </Pressable>
                </CustomCards>
              </View>
            ))
          ) : (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 100,
              }}>
              <NoDataFound isApiCall={true} />
            </View>
          )}
        </View>
      </ScrollView>
    </>
  );
};

export default ProductCategories;
