import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../theme/theme';
import LottieView from 'lottie-react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
// import {SchemeListDataProps} from '../../../../domain/entities/SchemeDocs/SchemeListData';
import {SchemeListDataProps} from '../../../../domain/entities/Schemes/SchemeDocs/SchemeListData';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CustomCards from '../../../components/CustomCards';

interface SchemeListItemProps {
  item: SchemeListDataProps;
  isSelected: boolean;
  onPress: (sch_scheme_code: string, doc_url: string) => void;
  isDownloading?: boolean;
  downloadProgress?: number;
}

const SchemeListItem = ({
  item,
  isSelected,
  onPress,
  isDownloading = false,
}: SchemeListItemProps) => {
  return (
    <View style={[styles.schemeCard, isSelected && styles.selectedSchemeCard]}>
      <CustomCards>
        <View style={styles.gradientContainer}>
          <View style={styles.schemeContent}>
            <View style={styles.textContainer}>
              <View style={styles.nameContainer}>
                <Text
                  style={[styles.schemeName, isSelected && styles.selectedText]}
                  numberOfLines={2}
                  ellipsizeMode="tail">
                  {item.sch_scheme_name}
                </Text>
              </View>

              <View
                style={[
                  styles.nameContainer,
                  isSelected && styles.selectedButton,
                ]}>
                <Text
                  style={[
                    styles.schemeCode,
                    isSelected && styles.selectedText,
                  ]}>
                  {item.sch_scheme_code}
                </Text>
              </View>
              <View style={styles.nameContainer}>
                <FontAwesome5
                  name="calendar-alt"
                  size={15}
                  color={
                    isSelected ? Colors.primary_shades_bg_7 : Colors.textColor
                  }
                  style={[
                    styles.schemeIcon,
                    {
                      backgroundColor: isSelected
                        ? Colors.color_gray
                        : Colors.full_white,
                    },
                  ]}
                />
                <Text
                  style={[
                    styles.schemeCalender,
                    isSelected && styles.selectedText,
                  ]}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {item.period}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={[
                styles.downloadButton,
                isDownloading && styles.downloadingButton,
              ]}
              onPress={() => onPress(item.doc_url, item.sch_scheme_code)}
              disabled={isDownloading}>
              {isDownloading ? (
                <View style={styles.downloadProgress}>
                  <LottieView
                    source={require('../../../assets/lotty/downloading.json')}
                    autoPlay
                    style={styles.downloadingAnimation}
                  />
                </View>
              ) : (
                <Icon
                  name="download"
                  size={20}
                  color={Colors.primary_shades_bg_6}
                />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  schemeCard: {
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  selectedSchemeCard: {
    elevation: 4,
    shadowOpacity: 0.15,
  },
  gradientContainer: {
    borderRadius: 10,
  },
  schemeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 9,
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
  schemeIcon: {
    marginRight: 8,
    opacity: 0.85,
    padding: 4,
    borderRadius: 6,
  },
  schemeName: {
    color: Colors.primary_shades_bg_6,
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
    flex: 1,
    marginRight: 6,
  },
  schemeCalender: {
    color: Colors.color_gray,
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 18,
    flex: 1,
    marginRight: 10,
    marginLeft: -5,
  },
  codeButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: Colors.full_white,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 2,
    marginLeft: 35,
  },
  schemeCode: {
    color: Colors.textColor,
    fontSize: 11.5,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  selectedText: {
    color: Colors.full_whiteLThree,
  },
  downloadButton: {
    padding: 8,
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 2,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadingButton: {
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  selectedButton: {
    backgroundColor: Colors.primary_tints_bg_10,
  },
  downloadProgress: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadingAnimation: {
    width: 36,
    height: 36,
  },
});

export default SchemeListItem;
