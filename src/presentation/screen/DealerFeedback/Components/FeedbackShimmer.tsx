import React from 'react';
import {Dimensions, ScrollView, StyleSheet, View} from 'react-native';
import {Colors} from '../../../theme/theme';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';

const {width} = Dimensions.get('window');

const FeedbackShimmer = () => {
  return (
    <View style={styles.pageBody}>
      <View style={styles.topStatus}>
        <CustomShimmerEffect count={1} height={8} width="100%" borderRadius={8} marginBottom={8} />
        <View style={styles.topBadge}>
          <CustomShimmerEffect count={1} height={18} width={80} borderRadius={12} marginBottom={0} />
        </View>
      </View>

      <>
        <View style={styles.contentContainer}>
          <View style={styles.sectionIntro}>
            <CustomShimmerEffect count={1} height={24} width="70%" borderRadius={12} />
            {/* <CustomShimmerEffect count={1} height={14} width="50%" borderRadius={10} marginBottom={0} /> */}
          </View>

          <View style={styles.questionSection}>
            {Array.from({length: 2}).map((_, idx) => (
              <View key={`question-shimmer-${idx}`} style={styles.questionCard}>
                <View style={styles.questionHeader}>
                  <CustomShimmerEffect count={1} height={28} width={28} borderRadius={14} marginBottom={0} />
                </View>
                <CustomShimmerEffect count={1} height={12} width="50%" borderRadius={8} />
                <View style={styles.optionRow}>
                  {Array.from({length: 1}).map((__, optionIdx) => (
                    <CustomShimmerEffect
                      key={`option-shimmer-${optionIdx}`}
                      count={1}
                      height={64}
                      width="18%"
                      borderRadius={12}
                      marginBottom={0}
                    />
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>
      </>

      <View style={styles.footer}>
        <View style={styles.bottomActions}>
          <CustomShimmerEffect count={1} height={48} width="48%" borderRadius={10} marginBottom={0} />
          <CustomShimmerEffect count={1} height={48} width="48%" borderRadius={10} marginBottom={0} />
        </View>
      </View>
    </View>
  );
};

export default FeedbackShimmer;

const styles = StyleSheet.create({
  pageBody: {flex: 1, backgroundColor: Colors.full_white},
  contentContainer: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: width * 0.02,
  },
  topStatus: {
    paddingHorizontal: width * 0.02,
    paddingTop: 6,
    paddingBottom: 6,
    backgroundColor: Colors.full_white,
  },
  topBadge: {
    alignSelf: 'flex-start',
   // paddingHorizontal: width * 0.02,
  //  paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
  },
  sectionIntro: {
    gap: 8,
    marginBottom: 8,
    marginTop: 10,
    marginHorizontal: 5,
  },
  questionSection: {gap: 10, marginHorizontal: 5, marginTop: 0, marginBottom: 10},
  questionCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.color_light_gray,
    gap: 12,
  },
  questionHeader: {flexDirection: 'row', alignItems: 'center', gap: 10},
  optionRow: {flexDirection: 'row', justifyContent: 'space-between', rowGap: 8, marginTop: 4},
  footer: {
    paddingHorizontal: width * 0.02,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: Colors.color_light_gray,
    backgroundColor: Colors.full_white,
  },
  bottomActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 2,
  },
});

