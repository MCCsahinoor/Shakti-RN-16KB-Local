import {StyleSheet} from 'react-native';
import {Colors} from '../theme/theme';

export default StyleSheet.create({
  // ... existing styles ...
  shimmerContainer: {
    padding: 10,
  },
  shimmerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  shimmerItem: {
    width: '30%',
    height: 100,
    borderRadius: 8,
  },
});
