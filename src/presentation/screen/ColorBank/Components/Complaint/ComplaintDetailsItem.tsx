import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../../theme/theme';
import Icon from 'react-native-vector-icons/FontAwesome5';
import CustomCards from '../../../../components/CustomCards';
import CustomButtons from '../../../../components/AllInputs/CustomButtons';
import StarRating from 'react-native-star-rating-widget';
import { IComplaintCloseDetails } from '../../../../../domain/entities/Complaint/ComplaintCloseDetails';

interface ComplaintDetailsItemProps {
  item: IComplaintCloseDetails;
  onTrackPress: () => void;
  onRatingChange?: (item: IComplaintCloseDetails) => void;
}

const ComplaintDetailsItem: React.FC<ComplaintDetailsItemProps> = ({
  item,
  onTrackPress,
  onRatingChange,
}) => {
  const [starZoomAnim] = useState(new Animated.Value(0));
  const [localRating, setLocalRating] = useState(item.rate || '0');

  useEffect(() => {
    // Initial zoom in animation for stars
    Animated.timing(starZoomAnim, {
      toValue: 1,
      duration: 400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, []);

  const getRatingText = (rating: string) => {
    switch (rating) {
      case '1':
        return 'Hated It';
      case '2':
        return 'Disliked It';
      case '3':
        return "It's Ok";
      case '4':
        return 'Liked It';
      case '5':
        return 'Loved It';
      default:
        return '';
    }
  };

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case '1':
        return '#E53935'; // Red
      case '2':
        return '#FF9800'; // Orange
      case '3':
        return '#FFC107'; // Yellow
      case '4':
        return '#8BC34A'; // Light Green
      case '5':
        return '#2E7D32'; // Dark Green
      default:
        return Colors.textColor;
    }
  };

  const handleRatingChange = (rating: number) => {
    // Reset and trigger zoom animation for stars
    starZoomAnim.setValue(0);
    Animated.timing(starZoomAnim, {
      toValue: 1,
      duration: 400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();

    // Update local rating state
    setLocalRating(rating.toString());

    // Call parent's onRatingChange
    const updatedItem = {
      ...item,
      rate: rating.toString(),
    };
    onRatingChange?.(updatedItem);
  };

  const renderRatingSection = () => {
    const isReadOnly = item.FeedbackRate !== '0';
    const currentRating = isReadOnly ? item.FeedbackRate : localRating;
    const ratingText = getRatingText(currentRating);
    const ratingColor = getRatingColor(currentRating);

    return (
      <View style={styles.ratingContainer}>
        <LinearGradient
          colors={[Colors.primary_tints_bg_7, Colors.primary_tints_bg_10]}
          style={styles.ratingGradient}>
          <View style={styles.ratingContent}>
            <View style={styles.ratingHeader}>
              <Text style={styles.ratingTitle}>
                {isReadOnly ? 'Customer Feedback' : 'Rate Your Experience'}
              </Text>
            </View>

            <View style={styles.ratingRow}>
              <View style={styles.ratingStarsContainer}>
                <Animated.View
                  style={{
                    transform: [
                      {
                        scale: starZoomAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.8, 1],
                        }),
                      },
                    ],
                    opacity: starZoomAnim,
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <StarRating
                    rating={parseInt(currentRating)}
                    onChange={
                      isReadOnly ? (rating: number) => { } : handleRatingChange
                    }
                    maxStars={5}
                    starSize={20}
                    enableHalfStar={false}
                    enableSwiping={!isReadOnly}
                    style={styles.rating}
                    starStyle={styles.starStyle}
                    color={Colors.primary_shades_bg_4}
                    emptyColor={Colors.primary_shades_bg_3}
                  />
                  <View style={styles.ratingDivider} />
                  <Text style={styles.ratingNumber}>
                    <Text style={styles.currentRating}>{currentRating}</Text>
                    <Text style={styles.maxRating}> out of 5</Text>
                  </Text>
                </Animated.View>
              </View>
              {ratingText && (
                <View
                  style={[
                    styles.ratingTextContainer,
                    {
                      backgroundColor: ratingColor + '10',
                      borderWidth: 1,
                      borderColor: ratingColor,
                      borderRadius: 30,
                    },
                  ]}>
                  <Text style={[styles.ratingText, { color: ratingColor }]}>
                    {ratingText}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </LinearGradient>
      </View>
    );
  };

  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.container}>
        <LinearGradient
          style={{ borderRadius: 8 }}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContainer}>
            <View style={styles.idContainer}>
              <Icon
                name="id-card"
                size={14}
                color={Colors.full_white}
                style={styles.headerIcon}
              />
              <Text style={styles.idText}>
                Complaint Id: {item.ComplaintId}
              </Text>
            </View>
            <View style={styles.statusContainer}>
              <View style={styles.badge}>
                <Text style={styles.badgeText} numberOfLines={1}>
                  {item.amc_status.toUpperCase()}
                </Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.contentContainer}>
          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Icon
                name="warehouse"
                size={12}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Depot</Text>
                <Text style={styles.detailValue}>{item.depot_name || '-'}</Text>
              </View>
            </View>
            <View style={[styles.detailItem, styles.fullWidth]}>
              <Icon
                name="store"
                size={12}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Dealer</Text>
                <Text style={styles.detailValue}>
                  {item.dealer_name || '-'}
                </Text>
              </View>
            </View>

            <View style={styles.detailItem}>
              <Icon
                name="exclamation-circle"
                size={15}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Defect In</Text>
                <Text style={styles.detailValue}>
                  {item.cmp_defect_in || '-'}
                </Text>
              </View>
            </View>
            <View style={[styles.detailItem, styles.fullWidth]}>
              <Icon
                name="tools"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Defect Type</Text>
                <Text style={styles.detailValue}>
                  {item.cmp_defect_type_txt || '-'}
                </Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Icon
                name="clock"
                size={15}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Complaint On</Text>
                <Text style={styles.detailValue}>
                  {`${item.cmp_complaint_date} - ${item.cmp_complaint_time}` ||
                    '-'}
                </Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Icon
                name="calendar-check"
                size={15}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Closed On</Text>
                <Text style={styles.detailValue}>
                  {`${item.cmp_closed_date} - ${item.cmp_closed_time}` || '-'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.ratingWrapper}>
          {renderRatingSection()}
        </View>

        <View style={styles.contentContainer}>
          <View style={styles.actionButtonsContainer}>
            <View style={styles.buttonWrapper}>
              <View style={styles.buttonContainer}>
                <CustomButtons
                  title="TRACK"
                  onPress={onTrackPress}
                  isAPICall={false}
                  disabled={false}
                  radius={6}
                  fontSize={12}
                  paddingVertical={8}
                  paddingHorizontal={12}
                  type="Raised"
                  bgColor={Colors.primary_shades_bg_3}
                  fontFamily={Fonts.PoppinsMedium}
                />
              </View>
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  container: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 0,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    padding: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    alignItems: 'center',
    position: 'relative',
    zIndex: 2,
  },
  idContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 4,
  },
  idText: {
    fontSize: 12,
    color: Colors.full_white,
    fontWeight: '500',
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 18,
  },
  statusContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    backgroundColor: Colors.full_white + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: Colors.full_white + '40',
    minWidth: 'auto',
  },
  badgeText: {
    color: Colors.full_white,
    fontSize: 11,
    fontFamily: Fonts.PoppinsMedium,
    textAlign: 'center',
    lineHeight: 12,
  },
  contentContainer: {
    padding: 8,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '50%',
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  fullWidth: {
    width: '100%',
  },
  detailIcon: {
    marginRight: 5,
    width: 16,
    marginTop: 2,
  },
  detailLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.textColor,
    marginBottom: 1,
  },
  detailValue: {
    fontSize: 13,
    color: Colors.textColor,
    opacity: 0.8,
  },
  ratingWrapper: {
    marginTop: 8,
    marginBottom: 8,
    marginHorizontal: 8,
    position: 'relative',
    zIndex: 1,
  },
  ratingContainer: {
    marginVertical: 0,
    position: 'relative',
  },
  ratingGradient: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  ratingContent: {
    padding: 12,
  },
  ratingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingIcon: {
    marginRight: 8,
  },
  ratingTitle: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.textColor,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingStarsContainer: {
    backgroundColor: Colors.primary_shades_bg_3 + '15',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    marginRight: 8,
  },
  starStyle: {
    marginHorizontal: 1,
  },
  ratingTextContainer: {
    padding: 12,
    paddingVertical: 6,
  },
  ratingText: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 16,
  },
  actionButtonsContainer: {
    marginTop: 'auto',
    paddingTop: 12,
  },
  buttonWrapper: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  buttonContainer: {
    flex: 1,
  },
  ratingNumber: {
    marginLeft: 8,
    fontSize: 13,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.textColor,
  },
  currentRating: {
    fontSize: 16,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
  },
  maxRating: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.textColor,
    opacity: 0.7,
  },
  ratingDivider: {
    width: 1,
    height: 16,
    backgroundColor: Colors.primary_shades_bg_3 + '40',
    marginHorizontal: 8,
  },
});

export default ComplaintDetailsItem;
