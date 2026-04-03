import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../theme/theme';

export const ConsumerSamplingStyles = StyleSheet.create({
  cardContent: {
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.color_black,
    width: '90%',
    lineHeight: 18,
  },
  badge: {
    backgroundColor: Colors.full_white + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: Colors.full_white + '40',
    minWidth: 'auto',
    marginRight: 10,
  },
  badgeText: {
    color: Colors.full_white,
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    textAlign: 'center',
    lineHeight: 12,
    width: '100%',
  },
  nextIconContainer: {
    marginRight: -3,
  },
  nextIconBackground: {
    width: 25,
    height: 25,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  nextIcon: {
    marginLeft: 2,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    padding: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    alignItems: 'center',
  },
  periodContainer: {
    flex: 6,
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    padding: 5,
  },
  refundContainer: {
    flex: 4,
    alignItems: 'center',
  },
  statusContainer: {
    alignItems: 'center',
  },
  periodText: {
    fontSize: 12,
    lineHeight: 15,
    color: Colors.full_white,
    fontWeight: '500',
    width: '85%',
    fontFamily: Fonts.PoppinsMedium,
  },
  refundAmount: {
    fontSize: 15,
    fontWeight: 'bold',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
  },
  statusText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
  },
  label: {
    fontSize: 10,
    color: Colors.full_white,
    opacity: 0.8,
    fontFamily: Fonts.PoppinsMedium,
  },
  typeContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 5,
    marginVertical: 5,
    marginHorizontal: 8,
    width: '100%',
  },
  typeLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    textTransform: 'capitalize',
  },
  typeValue: {
    opacity: 0.8,
    fontSize: 12,
    fontFamily: Fonts.RobotoRegular,
    width: '90%',
  },
  volumeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginVertical: 10,
    marginHorizontal: 8,
  },
  volumeItem: {
    flex: 1,
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    backgroundColor: Colors.full_white,
    borderWidth: 1,
  },
  targetBox: {
    borderColor: Colors.primary_shades_bg_5,
    backgroundColor: Colors.primary_shades_bg_5 + '10',
  },
  actualBox: {
    borderColor: Colors.color_medium_green,
    backgroundColor: Colors.color_green + '10',
  },
  pendingBox: {
    borderColor: Colors.color_yellow,
    backgroundColor: Colors.color_yellow + '10',
  },
  volumeValue: {
    fontSize: 12,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
  },
  volumeLabel: {
    fontSize: 10,
    color: Colors.textColor,
    opacity: 0.7,
    marginTop: 4,
    fontFamily: Fonts.PoppinsMedium,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.textColor + '20',
  },
  headerIcon: {
    marginRight: 4,
  },
  volumeIcon: {
    marginRight: 2,
  },
  detailIcon: {
    marginRight: 4,
  },
  siteImage: {
    width: '100%',
    height: 100,
    borderRadius: 8,
    objectFit: 'cover',
  },
  imageGridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  imageItem: {
    width: '31%', // Slightly less than 33% to account for spacing
    marginBottom: 10,
  },
});
