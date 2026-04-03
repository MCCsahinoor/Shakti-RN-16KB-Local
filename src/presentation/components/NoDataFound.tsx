import React, {memo} from 'react';
import {View, StyleSheet, Text, Dimensions} from 'react-native';
import Animated, {FadeInDown, ZoomIn} from 'react-native-reanimated';
import {Colors, Fonts} from '../theme/theme';
import LottieView from 'lottie-react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export interface I_Data {
  width?: any;
  height?: any;
  content?: any;
  fontSize?: any;
  lineHeight?: any;
  color?: any;
  isApiCall?: boolean;
  forTable?: boolean;
  icon?: string;
  subText?: string;
}

const {height} = Dimensions.get('window');

function NoDataFound(props: I_Data) {
  if (!props.isApiCall) return null;

  const renderTableContent = () => (
    <View style={styles.tableContent}>
      <View style={styles.chatBubble}>
        <View style={styles.tableBubbleContent}>
          <LottieView
            autoPlay
            loop
            style={styles.tableLottieView}
            source={require('../assets/lotty/tableNoData.json')}
          />
          <Text
            style={[
              styles.tableText,
              {color: props.color || Colors.color_dark_gray},
            ]}>
            {props.content || 'No Data Found'}
          </Text>
        </View>
        <View style={styles.chatBubbleTail} />
        <View style={styles.chatBubbleTailInner} />
      </View>
    </View>
  );

  const renderPageContent = () => (
    <Animated.View
      entering={ZoomIn.springify()
        .damping(8)
        .mass(0.5)
        .stiffness(100)
        .delay(100)}
      style={styles.pageContainer}>
      <View style={styles.pageBubbleContent}> 
        <LottieView
          autoPlay
          loop
          style={styles.lottieView}
          source={require('../assets/lotty/nodataFound.json')}
        />
        <Text
          style={[
            styles.pageText,
            {color: props.color || Colors.color_dark_gray},
          ]}>
          {props.content || 'No Data Found'}
        </Text>
        {props.subText && (
          <Text style={styles.pageSubText}>{props.subText}</Text>
        )}
      </View>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInDown.duration(600).springify()}>
        {props.forTable ? (
          <Animated.View
            entering={ZoomIn.springify()
              .damping(8)
              .mass(0.5)
              .stiffness(100)
              .delay(100)}
            style={styles.tableContainer}>
            {renderTableContent()}
          </Animated.View>
        ) : (
          renderPageContent()
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
  },
  tableContainer: {
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageContainer: {
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tableContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tableBubbleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 4,
  },
  pageBubbleContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  chatBubble: {
    backgroundColor: Colors.primary_tints_bg_10,
    borderRadius: 20,
    padding: 12,
    shadowColor: Colors.color_dark_gray,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    position: 'relative',
    minWidth: 120,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_3,
  },
  chatBubbleTail: {
    position: 'absolute',
    bottom: -8,
    left: '50%',
    marginLeft: -8,
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderTopColor: Colors.primary_shades_bg_3,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopWidth: 8,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    transform: [{translateY: 1}],
  },
  chatBubbleTailInner: {
    position: 'absolute',
    bottom: -7,
    left: '50%',
    marginLeft: -7,
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderTopColor: Colors.primary_tints_bg_10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopWidth: 7,
    borderLeftWidth: 7,
    borderRightWidth: 7,
  },
  tableText: {
    fontFamily: Fonts.RobotoMedium,
    fontSize: 13,
    letterSpacing: 0.1,
    textAlign: 'center',
  },
  pageText: {
    fontFamily: Fonts.RobotoMedium,
    fontSize: 14,
    textAlign: 'center',
    letterSpacing: 0.2,
    marginBottom: 0,
    marginTop: -10,
  },
  lottieView: {
    height: 100,
    width: 100,
    opacity: 0.9,
    marginVertical: 4,
  },
  tableLottieView: {
    height: 24,
    width: 24,
    opacity: 0.95,
  },
  tableIcon: {
    opacity: 0.95,
  },
  pageSubText: {
    fontFamily: Fonts.RobotoLight,
    fontSize: 13,
    color: Colors.color_dark_gray,
    opacity: 0.85,
    textAlign: 'center',
    marginTop: 4,
    letterSpacing: 0.1,
  },
});

export default memo(NoDataFound);
