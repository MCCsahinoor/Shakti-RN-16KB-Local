import React from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {OutstandingEntitySlabWiseList} from '../../../../domain/entities/Outstanding/Outstanding.entities';
import {Colors, Fonts} from '../../../theme/theme';
interface OutStandingProps {
  outStandingData: OutstandingEntitySlabWiseList[];
  onItemClick: (item: OutstandingEntitySlabWiseList) => void;
}

export const OutStandingGridView: React.FC<OutStandingProps> = ({
  outStandingData,
  onItemClick,
}) => {
  // Helper function to check if Slab is >60
  const isSlabGreaterThan60 = (slab: string | undefined): boolean => {
    if (!slab) {
      return false;
    }
    return (
      slab.includes('61-90') ||
      slab.includes('91-180') ||
      slab.includes('181+') ||
      (slab.includes('-') && parseInt(slab.split('-')[0]) > 60) ||
      (slab.includes('+') && parseInt(slab.split('+')[0]) > 60)
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {outStandingData.map((item, index) => {
          const isHighlighted = isSlabGreaterThan60(item.Slab);
          return (
            <Pressable
              key={index}
              onPress={() => onItemClick(item)}
              style={[
                styles.gridItem,
                {borderColor: item.color},
                {backgroundColor: item.BackgroundColor},
                isHighlighted && styles.highlightedItem,
              ]}>
              <View
                style={[
                  styles.arrowContainer,
                  {borderColor: Colors.color_dark_gray + '80'},
                ]}>
                <Ionicons
                  name="chevron-forward"
                  size={8}
                  color={Colors.color_dark_gray}
                />
              </View>
              <Text style={[styles.value, {color: item.color}]}>
                {item.OsAmt}
              </Text>
              <Text style={styles.range}>{item.Slab}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingBottom: 0,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '32%',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    alignItems: 'center',
    backgroundColor: 'white',
    position: 'relative',
  },
  arrowContainer: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  highlightedItem: {
    backgroundColor: Colors.redLightBackgroundColor,
    borderColor: Colors.RedColor,
    borderWidth: 1,
  },
  value: {
    fontSize: 20,
    marginBottom: 5,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 24,
  },
  range: {
    fontSize: 14,
    color: '#666',
    fontFamily: Fonts.PoppinsRegular,
    lineHeight: 18,
  },
});
