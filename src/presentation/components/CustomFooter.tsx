import React from 'react';
import {Text, StyleSheet, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Colors} from '../theme/theme';
import {SafeAreaView} from 'react-native-safe-area-context';

interface CustomFooterProps {
  onPress: () => void;
  title?: string;
  icon?: string;
}

const CustomFooter: React.FC<CustomFooterProps> = ({onPress, title, icon}) => {
  return (
    <SafeAreaView>
      <View style={styles.footer}>
        <LinearGradient
          colors={[Colors.GreenColor, Colors.color_dark_green]}
          style={styles.footerGradient}>
          <TouchableOpacity style={styles.footerButton} onPress={onPress}>
            <Text style={styles.footerText}>{title || 'ADD'}</Text>
            <Ionicons
              name={icon ? icon : 'add-circle-outline'}
              size={24}
              color={Colors.full_white}
            />
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  footerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingRight: 20,
  },
  footerText: {
    color: Colors.full_white,
    fontSize: 14,
    marginRight: 8,
    fontWeight: 'bold',
  },
  footerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',

    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
});

export default CustomFooter;
