import React from 'react';
import { Text, StyleSheet, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../../theme/theme';

interface MappingFooterProps {
  onPress: () => void;
}

const MappingFooter: React.FC<MappingFooterProps> = ({ onPress }) => {
  return (
    <View style={styles.footer}>
      <LinearGradient
        colors={[Colors.GreenColor, Colors.color_dark_green]}
        style={styles.footerGradient}>
        <TouchableOpacity style={styles.footerButton} onPress={onPress}>
          <Ionicons
            name="add-circle-outline"
            size={24}
            color={Colors.full_white}
          />
          <Text style={styles.footerText}>NEW MAPPING</Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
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
  },
  footerText: {
    color: Colors.full_white,
    fontSize: 14,
    marginLeft: 8,
    fontWeight: 'bold',
    paddingVertical: 16,
    paddingRight: 20,
  },
  footerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
});

export default MappingFooter;
