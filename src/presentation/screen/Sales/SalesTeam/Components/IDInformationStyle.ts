import {StyleSheet} from 'react-native';
import {Colors} from '../../../../theme/theme';

export const IDInformationStyle = StyleSheet.create({
  container: {padding: 8},
  title: {
    fontSize: 12,
    color: '#888',
    marginBottom: 20,
    fontWeight: '500',
  },
  chipGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    color: 'red',
    gap: 5,
  },
  chip: {
    backgroundColor: '#f0f0f0',
    borderColor: '#ccc',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  chipSelected: {
    backgroundColor: '#D6F5D6',
    borderColor: '#26C00D',
  },
  chipText: {
    fontSize: 14,
    color: '#333',
  },
  chipTextSelected: {
    color: '#26C00D',
    fontWeight: '600',
  },
  submittedChip: {
    backgroundColor: '#D6F5D6',
    borderColor: '#26C00D',
  },

  submittedChipText: {
    color: 'black',
  },

  documentLabel: {
    fontSize: 13,
    color: '#777',
    marginBottom: 2,
  },
  uploadSection: {
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
    display: 'flex',
    // flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -25,
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.primary_tints_bg_1,
    marginBottom: 4,
    marginTop: 10,
    fontFamily: 'Roboto-Bold',
  },

  nextsectionTitle: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.primary_tints_bg_1,
    justifyContent: 'center',
    marginLeft: 60,
    marginBottom: 4,
    marginTop: -5,

    fontFamily: 'Roboto-Bold',
  },

  imagesectionTitle: {
    fontSize: 10,
    fontWeight: '400',
    color: Colors.color_gray,
    marginBottom: 4,
    marginTop: 10,
    fontFamily: 'Roboto-Bold',
  },
  nextimagesectionTitle: {
    fontSize: 10,
    fontWeight: '200',
    color: Colors.color_gray,

    marginLeft: 80,
    marginBottom: 4,
    marginTop: -5,

    fontFamily: 'Roboto-Bold',
  },

  premiumUploadButton: {
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#667eea',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.13,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 10,
  },

  premiumUploadGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 12,
    minHeight: 28,
    borderRadius: 18,
  },
  premiumUploadText: {
    marginLeft: 5,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.full_white,
    fontFamily: 'Roboto-Medium',
    letterSpacing: 0.2,
  },

  fileCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    shadowColor: Colors.color_dark_gray,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  fileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fileIconContainer: {
    backgroundColor: Colors.color_bg,
    borderRadius: 8,
    padding: 6,
  },
  fileInfo: {
    flex: 1,
    marginLeft: 10,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.color_black,
  },
  fileType: {
    fontSize: 11,
    color: Colors.color_dark_gray,
  },
  removeButton: {
    padding: 3,
    borderRadius: 8,
    backgroundColor: Colors.color_bg,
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

  cardcornerIconBottomLeft: {
    position: 'absolute',
    bottom: -5,
    left: -2,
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

  imageContainer: {
    marginTop: 12,
    alignSelf: 'center',

    position: 'relative',
    width: 120,
    height: 120,
    backgroundColor: Colors.color_bg,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.color_dark_gray,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },

  cardimageContainer: {
    alignSelf: 'center',
    marginBottom: 5,

    position: 'relative',
    width: 80,
    height: 80,
    backgroundColor: Colors.color_bg,
    borderRadius: 12,
    // justifyContent: 'center',
    // alignItems: 'center',
    shadowColor: Colors.color_dark_gray,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    marginRight: 200,
  },

  imageCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 10,

    padding: 12,
    marginBottom: 12,
    shadowColor: Colors.color_dark_gray,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  imageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  imageTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.color_black,
    margin: 'auto',
  },

  cornerIconTopRight: {
    position: 'absolute',
    top: 4,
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

  submittedCard: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginTop: 10,

    height: 80,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },

  submittedCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  submittedCardImage: {
    width: 70,
    height: 60,
    borderRadius: 4,
    resizeMode: 'cover',
  },

  submittedCardTextContainer: {
    marginLeft: 10,
    flex: 1,
  },

  documentNumber: {
    // fontWeight: 'bold',
    fontSize: 11,
    color: '#333',
  },

  documentFilename: {
    fontSize: 11,
    color: '#666',
  },

  cardcornerIconTopRight: {
    position: 'absolute',
    top: 1,
    right: 2,

    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 14,
    width: 25,
    height: 25,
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

  image: {
    width: 120,
    height: 120,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },
  cardimage: {
    width: 90,
    height: 90,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
    // marginLeft: -100,
    marginLeft: -10,
  },
});
