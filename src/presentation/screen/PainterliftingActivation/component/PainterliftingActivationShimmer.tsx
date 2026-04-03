import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomCards from '../../../components/CustomCards';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';

const PainterliftingActivationShimmer: React.FC = () => (
  <View style={styles.shimmerContainer}>
    <CustomShimmerEffect
      count={5}
      customComponent={
        <View style={{margin: 10, marginBottom: 0}}>
          <CustomCards>
          <View style={styles.shimmerCard}>
            <CustomShimmerEffect count={1} height={14} width="70%" marginBottom={8} />
            <CustomShimmerEffect count={1} height={12} width="50%" marginBottom={8} />
            <CustomShimmerEffect count={1} height={12} width="60%" marginBottom={0} />
          </View>
        </CustomCards>
        </View>
      } 
    />
  </View>
);

const styles = StyleSheet.create({
  shimmerContainer: { 
  },
  shimmerCard: {
    padding: 12,
  },
});

export default PainterliftingActivationShimmer;
