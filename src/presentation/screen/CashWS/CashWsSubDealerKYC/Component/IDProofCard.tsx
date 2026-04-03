import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialDesignIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { getFileIcon } from '../../../../utils/getFileIcon';

interface IDProofCardProps {
  card: any;
  isAvailable: boolean;
  submitted: boolean;
  cardNumber: string;
  cardImage: string;
  cardFile: any;
  hasDetails: boolean;
  label: string;
  buttonText: string;
  icon: any;
  statusIcon: any;
  isLoading?: boolean;
  onPress: () => void;
}

const IDProofCard: React.FC<IDProofCardProps> = ({
  card,
  isAvailable,
  submitted,
  cardNumber,
  cardImage,
  cardFile,
  hasDetails,
  label,
  buttonText,
  statusIcon,
  icon,
  onPress,
  isLoading = false,
}) => {
  return (
    <View style={styles.cardContainer}>
      <CustomCards>
        <View style={styles.cardWrapper}>
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.7}
            onPress={onPress}>
            <View style={styles.cardRow}>
              <View style={{ marginRight: 8 }}>{statusIcon}</View>
              {cardImage ? (
                <Image source={{ uri: cardImage }} style={styles.thumbnail} />
              ) : cardFile ? (
                <FontAwesome
                  name={getFileIcon(cardFile.type).name}
                  size={48}
                  color={getFileIcon(cardFile.type).color}
                  style={styles.thumbnail}
                />
              ) : (
                <View style={styles.thumbnailPlaceholder}>
                  <MaterialDesignIcons
                    name="file-document-outline"
                    size={24}
                    color={Colors.primary_shades_bg_5}
                  />
                </View>
              )}

              <View style={styles.textContainer}>
                <Text
                  style={[
                    styles.documentLabel,
                    { marginBottom: 4, marginTop: 10 },
                  ]}>
                  {label}
                </Text>
                {submitted && hasDetails && (
                  <Text style={styles.documentNumber}>{cardNumber}</Text>
                )}
                {!hasDetails && (
                  <Text style={styles.noDetailsText}>No details added yet</Text>
                )}
              </View>

              {/* <View style={styles.buttonContainer}>
                <View style={styles.iconWrapper}>{icon}</View>
                {buttonText !== '' && (
                  <Text style={[styles.buttonText, {position: 'absolute'}]}>
                    {buttonText}
                  </Text>
                )}
              </View> */}

              <View style={styles.buttonContainer}>
                {isLoading ? (
                  <>
                    <FontAwesome name="spinner" size={22} color={Colors.primary_shades_bg_5} />
                    <Text style={[styles.buttonText, { marginTop: 4 }]}>Fetching...</Text>
                  </>
                ) : (
                  <>
                    <View style={styles.iconWrapper}>{icon}</View>
                    {buttonText !== '' && (
                      <Text style={[styles.buttonText, { position: 'absolute' }]}>
                        {buttonText}
                      </Text>
                    )}
                  </>
                )}
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    paddingBottom: 5,
    flex: 1,
  },
  cardWrapper: {
    borderRadius: 8,
    padding: 10,
    justifyContent: 'center',
  },
  buttonContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 0,
    paddingVertical: 1,
  },
  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 1,
  },
  documentLabel: {
    fontSize: 12,
    color: Colors.primary_shades_bg_5,
    fontWeight: '600',
    marginBottom: 1,
    fontFamily: Fonts.RobotoBold,
    lineHeight: 16,
  },
  card: {
    borderRadius: 6,
    padding: 3,
    justifyContent: 'center',
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 0,
    margin: 0,
  },
  thumbnail: {
    width: 40,
    height: 40,
    borderRadius: 4,
    marginRight: 8,
    marginTop: 0,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '50',
    resizeMode: 'contain',
  },
  thumbnailPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 4,
    marginRight: 8,
    marginTop: 0,
    backgroundColor: Colors.color_bg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '50',
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingTop: 0,
    paddingVertical: 0,
  },
  documentNumber: {
    fontSize: 12,
    color: '#666',
    marginBottom: 0,
    fontFamily: Fonts.RobotoBold,
    lineHeight: 15,
  },
  noDetailsText: {
    fontSize: 10,
    color: Colors.color_dark_gray,
    fontStyle: 'italic',
    marginTop: 0,
    marginBottom: 0,
    fontFamily: Fonts.RobotoRegular,
    lineHeight: 12,
  },
  buttonText: {
    color: Colors.primary_shades_bg_5,
    fontSize: 11,
    marginTop: 1,
    fontWeight: '800',
    textAlign: 'center',
  },
});

export default IDProofCard;
