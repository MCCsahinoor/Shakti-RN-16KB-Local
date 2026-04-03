import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../../../theme/theme';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { RetailerStockItem as RetailerStockItemType } from '../../../../../domain/entities/SakshamCCDistributor/RetailerStockItem.entities';

interface RetailerStockItemProps {
  item: RetailerStockItemType;
  onPress: (item: RetailerStockItemType) => void;
}

const RetailerStockItem: React.FC<RetailerStockItemProps> = ({
  item,
  onPress,
}) => {
  return (
    <View style={styles.cardWrapper}>
      <CustomCards>
        <TouchableOpacity onPress={() => onPress(item)} activeOpacity={0.9}>
          <LinearGradient
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            style={styles.premiumHeaderGradient}>
            <View style={styles.premiumPattern}>
              <View style={styles.patternCircle1} />
              <View style={styles.patternCircle2} />
              <View style={styles.patternCircle3} />
            </View>
            <View style={styles.headerContent}>
              <View style={styles.headerLeft}>
                <View style={styles.iconContainer}>
                  <View
                    style={styles.iconBackground}>
                    <FontAwesome5 name="store" size={16} color={Colors.full_white} />
                  </View>
                </View>
                <Text style={styles.cardHeaderText}>{item.DealerName}</Text>
              </View>
              <TouchableOpacity
                onPress={() => onPress(item)}
                style={styles.nextPageButton}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <View
                  style={styles.nextIconBackground}>
                  <IonIcon
                    name="arrow-redo-outline"
                    size={20}
                    color={Colors.full_white}
                  />
                </View>
              </TouchableOpacity>
            </View>
          </LinearGradient>
          <View style={styles.cardContent}>
            <View style={styles.infoContainer}>
              <View style={styles.infoItem}>
                <LinearGradient
                  colors={[
                    Colors.primary_shades_bg_5 + '20',
                    Colors.primary_shades_bg_5 + '10',
                  ]}
                  style={styles.infoIconContainer}>
                  <FontAwesome5
                    name="id-card"
                    size={16}
                    color={Colors.primary_shades_bg_5}
                  />
                </LinearGradient>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>DEALER CODE</Text>
                  <Text style={styles.infoValue}>{item.DealerCode}</Text>
                </View>
              </View>
              <View style={styles.infoDivider} />
              <View style={styles.infoItem}>
                <LinearGradient
                  colors={[
                    Colors.primary_shades_bg_5 + '20',
                    Colors.primary_shades_bg_5 + '10',
                  ]}
                  style={styles.infoIconContainer}>
                  <FontAwesome5
                    name="calendar-alt"
                    size={16}
                    color={Colors.primary_shades_bg_5}
                  />
                </LinearGradient>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>STOCK DATE</Text>
                  <Text style={styles.infoValue}>
                    {item.StockDate || 'Not Available'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  cardWrapper: {
    marginBottom: 16,
  },
  premiumHeaderGradient: {
    borderRadius: 8,
    minHeight: 48,
    position: 'relative',
  },
  premiumPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  patternCircle1: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.full_white + '15',
  },
  patternCircle2: {
    position: 'absolute',
    bottom: -25,
    left: -25,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.full_white + '10',
  },
  patternCircle3: {
    position: 'absolute',
    top: '50%',
    right: '20%',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.full_white + '12',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    marginRight: 10,
  },
  iconBackground: {
    width: 35,
    height: 35,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.full_white + '20',
  },
  cardHeaderText: {
    color: Colors.full_white,
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 0.2,
    flex: 1,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  nextPageButton: {
    marginLeft: 8,
  },
  nextIconBackground: {
    width: 35,
    height: 35,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.full_white + '30',
  },
  cardContent: {
    padding: 10,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  infoIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 8,
    color: '#888888',
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  infoValue: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    letterSpacing: 0.2,
  },
  infoDivider: {
    width: 1,
    height: 50,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    marginHorizontal: 20,
  },
});

export default RetailerStockItem;
