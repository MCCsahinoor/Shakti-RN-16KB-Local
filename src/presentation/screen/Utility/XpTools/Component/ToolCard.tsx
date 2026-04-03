import React, { FC, useEffect, useState } from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSelector } from 'react-redux';
import CustomShimmerEffect from '../../../../components/CustomShimmerEffect';
import { Colors, Fonts } from '../../../../theme/theme';
import ToolCardShimmer from './ToolCardShimmer';

export interface I_ToolCard {
  item: any;
  showLoader: boolean;
  // PurchaseRequest: Function,
  // DemoRequest: Function,
  // ServicesRequest: Function,
}

const ToolCard: FC<I_ToolCard> = ({ item, showLoader }) => {
  const isAPICall = useSelector((state: any) => state.apiCallLoader);
  return (
    <View style={styles.cardContainer}>
      {showLoader ? (
        <ToolCardShimmer />
      ) : (
        <>
          <View style={styles.imgBg}>
            {item.img_url != '' ? (
              <Image source={{ uri: item.img_url }} style={styles.toolImage} />
            ) : (
              <Image
                source={{ uri: '' }}
                style={{ ...styles.toolImage, opacity: 0.5 }}
              />
            )}
          </View>
          <View style={styles.contentBox}>
            <Text style={styles.xpToolTitle}>{item.tool_desc}</Text>
            <View style={styles.uspListContainer}>
              {item.usp_list.map((uspItem: any, index: number) => (
                <View key={index} style={styles.uspItem}>
                  <Ionicons
                    name="checkmark-circle"
                    size={18}
                    style={styles.uspIcon}
                  />
                  <View style={styles.uspTextContainer}>
                    <Text style={styles.paraText}>{uspItem.UspDesc}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </>
      )}
    </View>
  );
};

export default ToolCard;

const styles = StyleSheet.create({
  cardContainer: {},
  imgBg: {
    backgroundColor: Colors.primary_shades_bg_5 + 95,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    padding: 10,
    width: '100%',
    textAlign: 'center',
  },
  toolImage: {
    height: 250,
    width: '100%',
    resizeMode: 'contain',
  },
  contentBox: {
    backgroundColor: '#fff',
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
    padding: 10,
  },
  xpToolTitle: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 17,
    color: '#141B34',
    paddingRight: 10,
    flex: 1,
    flexWrap: 'wrap',
  },
  uspListContainer: {
    marginTop: 10,
    paddingRight: 10,
  },
  uspItem: {
    display: 'flex',
    flexDirection: 'row',
    gap: 5,
    marginBottom: 5,
  },
  uspIcon: {
    color: Colors.color_GradBtn_green,
  },
  uspTextContainer: {
    flex: 1,
  },
  paraText: {
    color: Colors.color_black,
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
  },
  buttonContainer: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  buttonWrapper: {
    width: '48%',
    marginRight: 5,
    marginBottom: 5,
  },
});
