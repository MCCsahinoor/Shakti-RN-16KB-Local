import React, {useEffect, useState} from 'react';
import {
  View,
  Image,
  Text,
  Pressable,
  ScrollView,
  ImageBackground,
  TextInput,
  TouchableOpacity,
  Animated,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import styles from '../style';
import {Colors} from '../../../../theme/theme';
import {CommonToastModel} from '../../../../utils/ToastMessageModel';
import LottieView from 'lottie-react-native';
import CustomBottomSheet from '../../../../components/CustomBottomSheet';
import ItemShimmer from './ItemShimmer';
import {SafeAreaView} from 'react-native-safe-area-context';
import NoDataFound from '../../../../components/NoDataFound';

interface Brand {
  id: string;
  brand_name: string;
  brand_media: {url: string}[];
  isSelected?: boolean;
}

interface BrandSelectorProps {
  selectedBrand: string;
  setSelectedBrand: (id: string) => void;
  selectedCategoryId: string;
  isVisible: boolean;
  setIsVisible: (visible: boolean) => void;
  onBrandCleared: () => void;
  brands: Brand[];
  isLoading: boolean;
  onSearch: (keyword: string) => void;
  selectedBrandObj: Brand | null;
}

const BrandItem = ({
  brand,
  onSelect,
  isSelected,
  onImageError,
}: {
  brand: Brand;
  onSelect: () => void;
  isSelected: boolean;
  onImageError: () => void;
}) => (
  <Pressable onPress={onSelect} style={[styles.imageBox, {height: 100}]}>
    <ImageBackground
      style={styles.boxImgStyle}
      imageStyle={{borderRadius: 10}}
      source={
        brand.brand_media[0]?.url
          ? {uri: brand.brand_media[0].url}
          : require('../../../../assets/images/no-picture.png')
      }
      onError={onImageError}>
      <LinearGradient
        colors={['#ffffff00', '#00000090']}
        style={{borderRadius: 10, flex: 1}}>
        <Text style={styles.textStyle}>{brand.brand_name}</Text>
      </LinearGradient>
    </ImageBackground>
    {isSelected && (
      <View style={[styles.checkMark, {top: -10, right: 10}]}>
        <Ionicons
          name="checkmark-circle"
          size={18}
          color={Colors.color_dark_green}
        />
      </View>
    )}
  </Pressable>
);

const SelectedBrandView = ({
  brand,
  onEdit,
  onClear,
  onImageError,
}: {
  brand: Brand;
  onEdit: () => void;
  onClear: () => void;
  onImageError: () => void;
}) => (
  <View style={styles.selectItemBox}>
    <Pressable style={styles.flexRow} onPress={onEdit}>
      <Image
        source={
          brand.brand_media[0]?.url
            ? {uri: brand.brand_media[0].url}
            : require('../../../../assets/images/no-picture.png')
        }
        style={styles.brandThumbnail}
        onError={onImageError}
      />
      <View style={{paddingLeft: 12, flex: 1}}>
        <Text style={styles.brandLabel}>Selected Brand</Text>
        <Text style={styles.brandName} numberOfLines={1}>
          {brand.brand_name}
        </Text>
      </View>
    </Pressable>
    <Pressable
      onPress={onClear}
      style={{
        padding: 8,
        backgroundColor: Colors.primary_shades_bg_5 + '20',
        borderRadius: 20,
      }}>
      <FontAwesome name="times" size={14} color={Colors.RedColor} />
    </Pressable>
  </View>
);

const BrandSelector: React.FC<BrandSelectorProps> = ({
  selectedBrand,
  setSelectedBrand,
  selectedCategoryId,
  isVisible,
  setIsVisible,
  onBrandCleared,
  brands: initialBrands,
  isLoading,
  onSearch,
  selectedBrandObj,
}) => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [errors, setErrors] = useState<{[key: number]: boolean}>({});
  const [searchKeyword, setSearchKeyword] = useState('');

  useEffect(() => {
    setBrands(
      initialBrands.map((item: Brand) => ({
        ...item,
        isSelected: item.id === selectedBrand,
      })),
    );
  }, [initialBrands, selectedBrand]);

  const handleSearch = (text: string) => {
    setSearchKeyword(text);
    if (text.length >= 3) {
      onSearch(text);
    } else if (text.length === 0) {
      onSearch('');
    }
  };

  const handleSelect = (id: string) => {
    setSelectedBrand(id);
    setBrands(prev =>
      prev.map(item => ({
        ...item,
        isSelected: item.id === id,
      })),
    );
    setIsVisible(false);
  };

  const handleOpenBrandSheet = () => {
    if (!selectedCategoryId) {
      CommonToastModel('error', 'Please select a category first', 4000);
      return;
    }
    setIsVisible(true);
  };

  const handleImageError = (index: number) => {
    setErrors(prev => ({...prev, [index]: true}));
  };

  const handleClearBrand = () => {
    onBrandCleared();
    setBrands(prev => prev.map(item => ({...item, isSelected: false})));
  };

  return (
    <>
      <View style={[styles.selectionBrandBox, {width: '100%'}]}>
        <View style={[styles.contentStyleBox]}>
          {!selectedBrandObj ? (
            <Pressable
              onPress={handleOpenBrandSheet}
              style={styles.selectItemBox}
              disabled={isLoading || !selectedCategoryId}>
              <Text
                style={[
                  styles.brandName,
                  {
                    color:
                      isLoading || !selectedCategoryId
                        ? Colors.color_gray
                        : Colors.textColor,
                  },
                ]}>
                Select Brand
              </Text>
              {isLoading ? (
                <LottieView
                  autoPlay
                  style={{width: 20, height: 20}}
                  source={require('../../../../assets/lotty/contentLoader.json')}
                />
              ) : (
                <Animated.View>
                  <Ionicons
                    name={isVisible ? 'chevron-up' : 'chevron-down'}
                    size={15}
                    color={
                      isLoading || !selectedCategoryId
                        ? Colors.color_gray
                        : Colors.textColor
                    }
                  />
                </Animated.View>
              )}
            </Pressable>
          ) : (
            <SelectedBrandView
              brand={selectedBrandObj}
              onEdit={() => setIsVisible(true)}
              onClear={handleClearBrand}
              onImageError={() =>
                handleImageError(brands.indexOf(selectedBrandObj))
              }
            />
          )}
        </View>
      </View>

      <CustomBottomSheet
        isVisible={isVisible}
        onClose={() => setIsVisible(false)}
        sheetTitle="Select Brand"
        hideCloseButton={false}>
        <View style={styles.topSheetContent}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: Colors.full_white,
              borderRadius: 8,
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderWidth: 1,
              borderColor: Colors.color_light_gray,
            }}>
            <MaterialCommunityIcons
              name="magnify"
              size={20}
              color={Colors.primary_shades_bg_5}
            />
            <TextInput
              style={{
                flex: 1,
                marginLeft: 8,
                fontSize: 16,
                color: Colors.textColor,
              }}
              placeholder="Search (At least 3 characters)"
              value={searchKeyword}
              onChangeText={handleSearch}
              placeholderTextColor="#9CA3AF"
            />
            {searchKeyword.length > 0 && (
              <TouchableOpacity
                onPress={() => handleSearch('')}
                style={{padding: 4}}>
                <MaterialCommunityIcons
                  name="close-circle"
                  size={22}
                  color="#EF4444"
                />
              </TouchableOpacity>
            )}
          </View>
          <ScrollView>
            {isLoading ? (
              <ItemShimmer />
            ) : (
              <View style={styles.brandGrid}>
                {brands.length > 0 ? (
                  brands.map((brand, index) => (
                    <BrandItem
                      key={brand.id}
                      brand={brand}
                      onSelect={() => handleSelect(brand.id)}
                      isSelected={brand.isSelected ?? false}
                      onImageError={() => handleImageError(index)}
                    />
                  ))
                ) : (
                  <NoDataFound content={'No Data Found'} isApiCall={true} />
                )}
              </View>
            )}
          </ScrollView>
        </View>
      </CustomBottomSheet>
    </>
  );
};

export default BrandSelector;
