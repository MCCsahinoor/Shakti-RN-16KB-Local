import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../theme/theme';

const CustomCards = (props: any) => {
  const {children} = props;

  return (
    <View style={[styles.card]}>
      <LinearGradient
        colors={[
          Colors.primary_tints_bg_10,
          Colors.full_white,
          Colors.full_white,
          Colors.full_white,
          Colors.primary_tints_bg_10,
        ]}
        style={styles.gradient}>
        <View style={styles.contentContainer}>{children}</View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: Colors.color_gray,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    overflow: 'hidden',
    // marginLeft: -10,
    // marginRight: -10,
  },
  gradient: {
    borderRadius: 8,
  },
  contentContainer: {
    padding: 1,
  },
});

export default CustomCards;
