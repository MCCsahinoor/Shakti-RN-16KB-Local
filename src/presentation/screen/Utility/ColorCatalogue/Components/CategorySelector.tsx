import React, { useEffect, useState } from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  Text,
  View,
  Animated,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import styles from '../style';
import LottieView from 'lottie-react-native';
import { Colors } from '../../../../theme/theme';
import CustomBottomSheet from '../../../../components/CustomBottomSheet';
import ItemShimmer from './ItemShimmer';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Category {
  id: string;
  name: string;
  images: { url: string }[];
  isSelected: boolean;
}

interface CategorySelectorProps {
  selectedCategory: string;
  setSelectedCategory: (id: string) => void;
  isVisible: boolean;
  setIsVisible: (visible: boolean) => void;
  onCategoryCleared: () => void;
  categories: Category[];
  isLoading: boolean;
  selectedCategoryObj: Category | null;
}

const CategoryItem = ({
  category,
  onSelect,
  isSelected,
}: {
  category: Category;
  onSelect: () => void;
  isSelected: boolean;
}) => (
  <Pressable onPress={onSelect} style={[styles.imageBox, { height: 100 }]}>
    <ImageBackground
      style={styles.boxImgStyle}
      imageStyle={{ borderRadius: 10 }}
      source={{ uri: category.images[0]?.url }}>
      <LinearGradient
        colors={['#ffffff00', '#00000090']}
        style={{ borderRadius: 10, flex: 1 }}>
        <Text style={styles.textStyle}>{category.name}</Text>
      </LinearGradient>
    </ImageBackground>
    {isSelected && (
      <View style={[styles.checkMark, { top: -10, right: 10 }]}>
        <Ionicons
          name="checkmark-circle"
          size={18}
          style={{ color: Colors.color_dark_green }}
        />
      </View>
    )}
  </Pressable>
);

const SelectedCategoryView = ({
  category,
  onEdit,
  onClear,
}: {
  category: Category;
  onEdit: () => void;
  onClear: () => void;
}) => (
  <View style={styles.selectItemBox}>
    <Pressable style={styles.flexRow} onPress={onEdit}>
      <Image
        source={{ uri: category.images[0].url }}
        style={styles.categoryImage}
      />
      <View style={{ paddingLeft: 12, flex: 1 }}>
        <Text style={styles.categoryLabel}>Selected Category</Text>
        <Text style={styles.categoryName} numberOfLines={1}>
          {category.name}
        </Text>
      </View>
    </Pressable>
    <TouchableOpacity
      onPress={onClear}
      style={{
        padding: 8,
        backgroundColor: Colors.primary_shades_bg_5 + '20',
        borderRadius: 20,
      }}>
      <FontAwesome name="times" size={14} color={Colors.RedColor} />
    </TouchableOpacity>
  </View>
);

const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategory: initialSelectedCategory,
  setSelectedCategory,
  isVisible,
  setIsVisible,
  onCategoryCleared,
  categories: initialCategories,
  isLoading,
  selectedCategoryObj,
}) => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    setCategories(
      initialCategories.map((item: Category) => ({
        ...item,
        isSelected: item.id === initialSelectedCategory,
      })),
    );
  }, [initialCategories, initialSelectedCategory]);

  const handleCategorySelect = (id: string, index: number) => {
    if (!id) return;
    setSelectedCategory(id);
    setCategories(prev =>
      prev.map((item, i) => ({
        ...item,
        isSelected: i === index,
      })),
    );
    setIsVisible(false);
  };

  const handleClearCategory = () => {
    onCategoryCleared();
    setCategories(prev => prev.map(item => ({ ...item, isSelected: false })));
  };

  return (
    <>
      <View style={[styles.selectionBox, { width: '100%' }]}>
        <View style={[styles.contentStyleBox]}>
          {!selectedCategoryObj ? (
            <Pressable
              onPress={() => setIsVisible(true)}
              style={styles.selectItemBox}
              disabled={isLoading}>
              <Text
                style={[
                  styles.categoryName,
                  {
                    color: isLoading ? Colors.color_gray : Colors.textColor,
                  },
                ]}>
                Select Category
              </Text>
              {isLoading ? (
                <LottieView
                  autoPlay
                  style={{ width: 20, height: 20 }}
                  source={require('../../../../assets/lotty/contentLoader.json')}
                />
              ) : (
                <Animated.View>
                  <Ionicons
                    name={isVisible ? 'chevron-up' : 'chevron-down'}
                    size={15}
                    color={isLoading ? Colors.color_gray : Colors.textColor}
                  />
                </Animated.View>
              )}
            </Pressable>
          ) : (
            <SelectedCategoryView
              category={selectedCategoryObj}
              onEdit={() => setIsVisible(true)}
              onClear={handleClearCategory}
            />
          )}
        </View>
      </View>

      <CustomBottomSheet
        isVisible={isVisible}
        onClose={() => setIsVisible(false)}
        sheetTitle="Select Category"
        hideCloseButton={false}>
        <View style={styles.topSheetContent}>
          <ScrollView>
            {isLoading ? (
              <ItemShimmer />
            ) : (
              <View style={styles.categoryGrid}>
                {categories.map((category, index) => (
                  <CategoryItem
                    key={index.toString()}
                    category={category}
                    onSelect={() => handleCategorySelect(category.id, index)}
                    isSelected={category.isSelected}
                  />
                ))}

              </View>
            )}
          </ScrollView>
        </View>
      </CustomBottomSheet>
    </>
  );
};

export default CategorySelector;
