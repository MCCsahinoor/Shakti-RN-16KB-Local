import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {Colors} from '../../../../theme/theme';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {IDistributorApplicableDealerItem} from '../../../../../domain/entities/AccountsWithBerger/DistributorApplicableDealerList';
import LinearGradient from 'react-native-linear-gradient';
import CustomDownloadModal from '../../../../components/CustomDownloadModal';

interface SchemeReconcilationDealerItemProps {
  item: IDistributorApplicableDealerItem;
  isSelected: boolean;
  onPress: (dealerCode: string) => void;
  isDownloading?: boolean;
  downloadProgress?: number;
}

const SchemeReconcilationDealerItem = ({
  item,
  isSelected,
  onPress,
  isDownloading = false,
}: SchemeReconcilationDealerItemProps) => {
  return (
    <View style={[styles.dealerCard, isSelected && styles.selectedDealerCard]}>
      <LinearGradient
        colors={
          isSelected
            ? [Colors.primary_tints_bg_8, Colors.primary_tints_bg_6]
            : [Colors.primary_tints_bg_10, Colors.primary_tints_bg_10]
        }
        style={styles.gradientContainer}>
        <View style={styles.dealerContent}>
          <View style={styles.textContainer}>
            <View style={styles.nameContainer}>
              <FontAwesome6
                name="store"
                size={18}
                color={
                  isSelected ? Colors.primary_shades_bg_5 : Colors.textColor
                }
                style={[
                  styles.dealerIcon,
                  {
                    backgroundColor: isSelected
                      ? Colors.primary_tints_bg_10
                      : Colors.full_white,
                  },
                ]}
              />
              <Text
                style={[styles.dealerName, isSelected && styles.selectedText]}
                numberOfLines={2}
                ellipsizeMode="tail">
                {item.dealer_name}
              </Text>
            </View>
            <View
              style={[styles.codeButton, isSelected && styles.selectedButton]}>
              <Text
                style={[styles.dealerCode, isSelected && styles.selectedText]}>
                {item.dealer_code}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={[
              styles.downloadButton,
              isSelected && styles.selectedButton,
              isDownloading && styles.downloadingButton,
            ]}
            onPress={() => onPress(item.dealer_code)}
            disabled={isDownloading}>
            {isDownloading ? (
              <View style={styles.downloadProgress}>
                <Icon
                  name="cloud-download"
                  size={20}
                  color={
                    isSelected ? Colors.primary_shades_bg_5 : Colors.textColor
                  }
                />
              </View>
            ) : (
              <Icon
                name="download"
                size={20}
                color={
                  isSelected ? Colors.primary_shades_bg_5 : Colors.textColor
                }
              />
            )}
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* CustomDownloadModal */}
      <CustomDownloadModal
        visible={isDownloading}
        onRequestClose={() => {}}
        title="Downloading Report"
        subtitle={`Preparing Report for ${item.dealer_name}`}
        progressText="Processing..."
        footerText="Your PDF will be ready shortly"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  dealerCard: {
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  selectedDealerCard: {
    elevation: 4,
    shadowOpacity: 0.15,
  },
  gradientContainer: {
    borderRadius: 10,
  },
  dealerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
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
  dealerIcon: {
    marginRight: 8,
    opacity: 0.85,
    padding: 4,
    borderRadius: 6,
  },
  dealerName: {
    color: Colors.textColor,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 18,
    flex: 1,
    marginRight: 6,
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
  dealerCode: {
    color: Colors.color_dark_gray,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  selectedText: {
    color: Colors.primary_shades_bg_5,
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
});

export default SchemeReconcilationDealerItem;
