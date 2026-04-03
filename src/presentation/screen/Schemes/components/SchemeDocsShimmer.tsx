import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SchemeDocsShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards>
        <View style={styles.shimmerContainer}>
          <View style={styles.contentRow}>
            {/* Left side - Text content */}
            <View style={styles.textContainer}>
              {/* Scheme name */}
              <View style={styles.nameContainer}>
                <ShimmerPlaceholder
                  style={styles.shimmerSchemeName}
                  shimmerColors={ShimmerColors}
                />
              </View>
              
              {/* Scheme code */}
              <View style={styles.nameContainer}>
                <ShimmerPlaceholder
                  style={styles.shimmerSchemeCode}
                  shimmerColors={ShimmerColors}
                />
              </View>
              
              {/* Calendar row */}
              <View style={styles.calendarRow}>
                <ShimmerPlaceholder
                  style={styles.shimmerCalendarIcon}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.shimmerCalendarText}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
            
            {/* Right side - Download button */}
            <ShimmerPlaceholder
              style={styles.shimmerDownloadButton}
              shimmerColors={ShimmerColors}
            />
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
  },
  shimmerContainer: {
    borderRadius: 10,
    padding: 9,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  calendarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  shimmerSchemeName: {
    width: '85%',
    height: 16,
    borderRadius: 4,
  },
  shimmerSchemeCode: {
    width: '45%',
    height: 14,
    borderRadius: 7,
  },
  shimmerCalendarIcon: {
    width: 23,
    height: 23,
    borderRadius: 6,
    marginRight: 8,
  },
  shimmerCalendarText: {
    width: '60%',
    height: 14,
    borderRadius: 4,
  },
  shimmerDownloadButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
});

export default SchemeDocsShimmer;
