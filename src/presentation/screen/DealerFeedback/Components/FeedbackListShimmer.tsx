import React from 'react';
import { StyleSheet, View } from 'react-native';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import { Colors } from '../../../theme/theme';

const FeedbackListShimmer = () => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <CustomShimmerEffect count={1} height={14} width="65%" borderRadius={8} marginBottom={8} />
      </View>
      <CustomShimmerEffect count={1} height={12} width="45%" borderRadius={8} marginBottom={12} />
      <View style={styles.footerRow}>
        <CustomShimmerEffect count={1} height={12} width="30%" borderRadius={8} marginBottom={0} />

      </View>
    </View>
  );
};

export default FeedbackListShimmer;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.color_light_gray,
    marginBottom: 12,
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});
