// components/PainterCard.tsx
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../../../theme/theme';
import { MasterPainterDataProps } from '../../../../../domain/entities/MasterPainter/MasterPainterData';
import CustomCards from '../../../../components/CustomCards';

interface PainterCardProps {
  item: MasterPainterDataProps;
  isSelected: boolean;
}

const PainterCard: React.FC<PainterCardProps> = ({ item }) => {
  return (
    <View style={{ marginBottom: 10 }}>
      <CustomCards>
        <View style={{ flexDirection: 'row', padding: 10, paddingRight: 0 }}>
          <View style={styles.infoContainer}>
            <View style={styles.row}>
              <Icon
                name="person"
                size={16}
                color={Colors.primary_shades_bg_5}
                style={styles.icon}
              />
              <Text style={styles.name}>{item.painter_name}</Text>
            </View>
            <View style={[styles.row, { marginTop: 4 }]}>
              <Icon
                name="phone"
                size={16}
                color={Colors.primary_shades_bg_5}
                style={styles.icon}
              />
              <Text style={styles.phone}>{item.painter_mobile}</Text>
            </View>
          </View>
          <View style={styles.chip}>
            <Text style={styles.pointsText}>{item.tot_lw_point_ty}</Text>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  icon: {
    marginRight: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  chip: {
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    borderColor: Colors.primary_shades_bg_5,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 10,
    marginTop: 5,
    marginBottom: 10,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  infoContainer: {
    flex: 1,
    // width: 100,
  },
  name: {
    fontSize: 14,
    marginLeft: 5,
    fontWeight: '500',
    color: '#222',
  },
  phone: {
    fontSize: 14,
    color: '#555',
    marginLeft: 5,
    marginTop: 4,
  },
  pointsContainer: {
    backgroundColor: Colors.primary_shades_bg_5,
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 12,
    borderWidth: 1,
    marginRight: 5,

    borderColor: '#ccc',
  },
  pointsText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary_shades_bg_5,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default PainterCard;
