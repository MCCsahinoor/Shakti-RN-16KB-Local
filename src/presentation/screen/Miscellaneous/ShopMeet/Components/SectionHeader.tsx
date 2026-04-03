import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import Icon from 'react-native-vector-icons/FontAwesome5';
import LinearGradient from 'react-native-linear-gradient';

interface SectionHeaderProps {
  title: string;
  id: string;
  rightNode?: React.ReactNode;
  iconName?: string;
  isOpen: boolean;
  onPress: (id: string) => void;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  id,
  rightNode,
  iconName,
  isOpen,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={() => onPress(id)}
      style={styles.accordionTouchable}
      activeOpacity={0.7}>
      <LinearGradient
        style={styles.accordionGradient}
        colors={[Colors.GreenColor, Colors.color_dark_green]}>
        <View style={styles.accordionHeader}>
          <View style={styles.accordionTitleContainer}>
            <Icon
              name={iconName || 'layer-group'}
              size={14}
              color={Colors.full_white}
              style={styles.accordionIcon}
            />
            <Text style={styles.accordionTitle}>{title}</Text>
          </View>
          {rightNode && (
            <>
              <View style={styles.accordionVerticalDivider} />
              <View style={styles.accordionActionContainer}>
                {rightNode}
                <View style={styles.accordionArrowContainer}>
                  <Icon
                    name={isOpen ? 'chevron-up' : 'chevron-down'}
                    size={14}
                    color={Colors.full_white}
                  />
                </View>
              </View>
            </>
          )}
          {!rightNode && (
            <View style={styles.accordionArrowContainer}>
              <Icon
                name={isOpen ? 'chevron-up' : 'chevron-down'}
                size={14}
                color={Colors.full_white}
              />
            </View>
          )}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  accordionTouchable: {
    flex: 1,
  },
  accordionGradient: {
    borderRadius: 10,
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  accordionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  accordionIcon: {
    width: 16,
    textAlign: 'center',
    marginRight: 8,
  },
  accordionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    flex: 1,
    lineHeight: 18,
  },
  accordionActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  accordionArrowContainer: {
    backgroundColor: Colors.full_white + '20',
    borderRadius: 16,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  accordionVerticalDivider: {
    width: 1.5,
    height: 20,
    backgroundColor: Colors.full_white,
    opacity: 0.3,
    marginHorizontal: 8,
    borderRadius: 1,
  },
});

export default SectionHeader;
