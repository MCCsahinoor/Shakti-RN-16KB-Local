import {StyleSheet} from 'react-native';
import {Colors} from '../../../../theme/theme';

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  paymentInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 0,
    textAlign: 'right',
    paddingRight: 5,
    height: 24,
    fontSize: 13,
    width: '60%',
    marginLeft: 8,
    backgroundColor: Colors.full_white,
  },
  cardGap: {
    marginBottom: 16,
  },
  cornerIconBottomLeft: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 14,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },
  cornerIconBottomRight: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 14,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.RedColor,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },
});

export default styles;
