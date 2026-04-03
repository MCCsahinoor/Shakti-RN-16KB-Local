import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Colors, Fonts } from '../../../../theme/theme';

interface CommonHeaderProps {
  CategoryName?: string | null;
  ProductName?: string | null;
  BrandName?: string | null;
}

const CommonHeader: React.FC<CommonHeaderProps> = ({
  CategoryName,
  ProductName,
  BrandName,
}) => {
  return (
    <View style={styles.compactInfoContainer}>
      <View style={styles.compactInfoCard}>
        <LinearGradient
          colors={[Colors.full_white, Colors.primary_tints_bg_10]}
          style={styles.compactCardGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}>
          <View style={styles.compactInfoContent}>
            {CategoryName && (
              <View style={styles.compactInfoItem}>
                <View style={styles.compactInfoIconContainer}>
                  <Icon
                    name="th-large"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                  />
                </View>
                <View style={styles.compactInfoTextContainer}>
                  <Text style={styles.compactInfoLabel}>Category</Text>
                  <Text style={styles.compactInfoValue}>
                    {CategoryName || 'Not specified'}
                  </Text>
                </View>
              </View>
            )}
            <View style={styles.compactDivider} />
            {ProductName && (
              <View style={styles.compactInfoItem}>
                <View style={styles.compactInfoIconContainer}>
                  <Icon
                    name="tag"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                  />
                </View>
                <View style={styles.compactInfoTextContainer}>
                  <Text style={styles.compactInfoLabel}>Product</Text>
                  <Text style={styles.compactInfoValue}>
                    {ProductName || 'Not specified'}
                  </Text>
                </View>
              </View>
            )}
            <View style={styles.compactDivider} />
            {BrandName && (
              <View style={styles.compactInfoItem}>
                <View style={styles.compactInfoIconContainer}>
                  <Icon
                    name="star"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                  />
                </View>
                <View style={styles.compactInfoTextContainer}>
                  <Text style={styles.compactInfoLabel}>Brand</Text>
                  <Text style={styles.compactInfoValue}>
                    {BrandName || 'Not specified'}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  compactInfoContainer: {
    marginHorizontal: 10,
    marginVertical: 8,
  },
  compactInfoCard: {
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  compactCardGradient: {
    borderWidth: 1,
    borderRadius: 12,
    borderColor: Colors.primary_shades_bg_5 + '25',
    overflow: 'hidden',
  },
  compactInfoContent: {
    paddingHorizontal: 12,
    paddingBottom: 12,
    position: 'relative',
    zIndex: 1,
  },
  compactInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  compactInfoIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary_shades_bg_3 + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  compactInfoTextContainer: {
    flex: 1,
  },
  compactInfoLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: Colors.lightGreyText,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 1,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  compactInfoValue: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 16,
  },
  compactDivider: {
    height: 1,
    backgroundColor: Colors.primary_shades_bg_5 + '10',
    marginVertical: 2,
    marginLeft: 34,
  },
});

export default CommonHeader;
