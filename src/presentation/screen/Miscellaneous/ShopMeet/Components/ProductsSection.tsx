import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors, Fonts} from '../../../../theme/theme';
import SectionHeader from './SectionHeader';
import {ProductItem} from '../../../../../domain/entities/ShopMeet/Product.entities';

interface ProductsSectionProps {
  productList: ProductItem[];
  isOpen: boolean;
  onToggle: (id: string) => void;
}

const ProductsSection: React.FC<ProductsSectionProps> = ({
  productList,
  isOpen,
  onToggle,
}) => {
  return (
    <View style={styles.cardContainer}>
      <SectionHeader
        title="Product Details"
        id="2"
        iconName="box"
        isOpen={isOpen}
        onPress={onToggle}
      />
      {isOpen && (
        <View style={styles.accordionBody}>
          {productList.length === 0 ? (
            <Text style={styles.noDataText}>No records found.</Text>
          ) : (
            <View>
              <View style={styles.tableHeaderRow}>
                <Text style={[styles.tableHeaderCell, {flex: 3}]}>Product</Text>
                <Text
                  style={[
                    styles.tableHeaderCell,
                    {flex: 3, textAlign: 'right'},
                  ]}>
                  Remarks
                </Text>
              </View>
              {productList.map((p: any, idx: number) => (
                <View key={idx} style={styles.tableRow}>
                  <Text style={[styles.tableCell, {flex: 3}]}>
                    {p.PrdName} ({p.PrdId})
                  </Text>
                  <Text
                    style={[styles.tableCell, {flex: 3, textAlign: 'right'}]}>
                    {p.MpdRemarks || '-'}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 6,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.13,
    shadowRadius: 12,
    borderWidth: 0,
  },
  accordionBody: {
    backgroundColor: Colors.full_white,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  noDataText: {
    fontSize: 12,
    color: Colors.RedColor,
    textAlign: 'left',
    lineHeight: 18,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    paddingVertical: 6,
    backgroundColor: Colors.primary_shades_bg_5,
    borderRadius: 6,
    marginBottom: 6,
  },
  tableHeaderCell: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 12,
    color: Colors.full_white,
    paddingHorizontal: 8,
    textAlign: 'left',
    lineHeight: 16,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.color_light_gray,
  },
  tableCell: {
    fontSize: 12,
    color: Colors.textColor,
    paddingHorizontal: 8,
    textAlign: 'left',
    lineHeight: 18,
  },
});

export default ProductsSection;
