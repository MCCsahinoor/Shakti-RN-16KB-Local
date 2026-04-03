import React from 'react';
import { TouchableOpacity, View, Text, Image, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors, Fonts } from '../../../../theme/theme';

interface InvoiceCategoryItemProps {
  item: any;
  onPress: (item: any) => void;
}

const InvoiceCategoryItem = ({ item, onPress }: InvoiceCategoryItemProps) => (
  <View style={styles.categoryCard}>
    <LinearGradient
      colors={[Colors.full_white, Colors.primary_tints_bg_8]}
      style={styles.categoryGradient}>
      <View style={styles.categoryIconContainer}>
        <View style={styles.categoryImageWrapper}>
          <Image
            source={
              item.Img && item.Img.includes('noimg.png')
                ? require('../../../../assets/images/paint-bucket.png')
                : { uri: item.Img }
            }
            style={styles.categoryImage}
          />
        </View>
      </View>
      <Text style={styles.categoryText} numberOfLines={3}>
        {item.OecDesc}
      </Text>
      <TouchableOpacity
        style={styles.categoryOverlay}
        onPress={() => onPress(item)}>
        <Icon
          name="chevron-forward"
          size={14}
          color={Colors.primary_shades_bg_3}
        />
      </TouchableOpacity>
    </LinearGradient>
  </View>
);

const styles = StyleSheet.create({
  categoryCard: {
    width: '33.33%',
    padding: 4,
    borderRadius: 16,
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  categoryGradient: {
    flex: 1,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 110,
    position: 'relative',
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_3 + '30',
    shadowColor: Colors.primary_shades_bg + '30',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 4,
  },
  categoryIconContainer: {
    padding: 16,
    marginBottom: 10,
  },
  categoryImageWrapper: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
  },
  categoryImage: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  categoryText: {
    color: Colors.dark_black,
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    marginBottom: 10,
    letterSpacing: 0.2,
    marginTop: -4,
  },
  categoryOverlay: {
    position: 'absolute',
    top: 0,
    right: 3,
    backgroundColor: Colors.primary_shades_bg + '20',
    borderRadius: 16,
    padding: 3,
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_3 + '40',
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});

export default InvoiceCategoryItem;
