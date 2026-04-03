import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors, Fonts } from '../../../../theme/theme';



interface TimelineProps {
  wayFormattedAddress: any[];
}

const Timeline: React.FC<TimelineProps> = ({
  wayFormattedAddress,
}) => {
  if (!wayFormattedAddress || wayFormattedAddress.length === 0) {
    return null;
  }

  return (
    <View>
      {wayFormattedAddress && wayFormattedAddress.length > 0 && (
        <View style={styles.modalContainer}>
          {wayFormattedAddress && wayFormattedAddress.map((item: any, index: number) => (
            <View key={index} style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                {index < wayFormattedAddress.length - 1 && (
                  <View
                    style={[
                      styles.verticalLine,
                      styles.lineDone,
                    ]}
                  />
                )}
                <View style={styles.iconContainer}>
                  <Ionicons name={item.typ === 'origin' ? 'location' : item.typ === 'waypoints' ? 'pin' : 'locate'} size={24} color={Colors.GreenColor} />
                </View>
              </View>
              <View style={styles.timelineRight}>
                <View style={styles.card}>
                  {item.typ && (
                    <Text style={styles.stageText}>
                      <Text style={styles.bold}>{item.typ}</Text>
                    </Text>
                  )} 
                  <View style={styles.addressContainer}>
                    <Text style={styles.stageText} numberOfLines={2} ellipsizeMode='tail'>
                      {item.address}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    paddingHorizontal: 0,
    backgroundColor: Colors.pageBackground,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: 5,
  },
  timelineRight: {
    flex: 1,
  },
  iconContainer: {
    backgroundColor: Colors.primary_tints_bg_10,
    padding: 5,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: Colors.GreenColor,
    zIndex: 2,
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignContent: 'center',
  },
  icon: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    zIndex: 2,
  },
  iconFlotion: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    zIndex: 2,
    opacity: 0.15,
  },
  card: {
    backgroundColor: Colors.primary_tints_bg_8,
    padding: 8,
    borderRadius: 10,
    minWidth: 250,
  },
  stageText: {
    fontSize: 12,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.RobotoRegular,
  },
  bold: {
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.RobotoBold,
    textTransform: 'capitalize',
  },
  time: {
    fontSize: 12,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.RobotoMedium,
    lineHeight: 18,
    marginLeft: 2,
  },
  verticalLine: {
    width: 3,
    height: 50,
    position: 'absolute',
    top: 34,
    left: 15,
    zIndex: 1,
  },
  lineDone: {
    borderColor: '#4CAF50',
    borderRightWidth: 4,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
  },
});

export default Timeline;
