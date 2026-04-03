import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  headerText: {
    color: Colors.primary_shades_bg_5,
    fontSize: 16,
    fontFamily: Fonts.RobotoBold,
    textTransform: 'capitalize',
    marginTop: 16,
  },
  bookletStyle: {
    display: 'flex',
    flexDirection: 'row',
  },
  bookletContent: {
    padding: 10,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  bookletText: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 17,
    color: Colors.primary_shades_bg_5,
    paddingRight: 10,
    flex: 1,
    flexWrap: 'wrap',
  },
});

export default styles;
