import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Icon from 'react-native-vector-icons/FontAwesome5';
import CustomImageViewer from '../../../../components/CustomImageViewer';
import CustomImageFilePicker from '../../../../components/CustomImageFilePicker';
import styles from './InvoiceConfiguration.styles';
import { Colors } from '../../../../theme/theme';

interface LogoCardProps {
  logo: string | null;
  setLogo: (logo: string | null) => void;
  showLogoPicker: boolean;
  setShowLogoPicker: (show: boolean) => void;
  showLogoViewer: boolean;
  setShowLogoViewer: (show: boolean) => void;
}

const LogoCard: React.FC<LogoCardProps> = ({
  logo,
  setLogo,
  showLogoPicker,
  setShowLogoPicker,
  showLogoViewer,
  setShowLogoViewer,
}) => {
  return (
    <>
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={{
          borderRadius: 8,
        }}>
        <View style={{
          paddingVertical: 10,
          paddingHorizontal: 10,
          borderRadius: 8,
          minHeight: 32,
          justifyContent: 'center',
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <Icon
            name="image"
            size={16}
            color={Colors.full_white}
            style={{ marginRight: 8 }}
          />
          <Text
            style={{
              color: Colors.full_white,
              fontWeight: '600',
              fontSize: 13,
              letterSpacing: 0.2,
              flex: 1,
              fontFamily: 'Poppins-SemiBold',
              lineHeight: 18,
            }}>
            LOGO
          </Text>
          <TouchableOpacity
            onPress={() => setShowLogoPicker(true)}
            style={{
              paddingVertical: 4,
              paddingHorizontal: 16,
              backgroundColor: Colors.full_white + '20',
              borderRadius: 6,
              alignSelf: 'flex-end',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Icon
              name="cloud-upload-alt"
              size={16}
              color={Colors.full_white}
              style={{ marginRight: 4 }}
            />
            <Text
              style={{
                color: Colors.full_white,
                fontWeight: 'bold',
                fontSize: 12,
                fontFamily: 'Poppins-SemiBold',
                letterSpacing: 0.2,
              }}>
              Upload
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
      <View
        style={{
          padding: 16,
          marginTop: 8,
          alignItems: 'center',
          width: '100%',
          position: 'relative',
        }}>
        {logo ? (
          <>
            <Image
              source={{ uri: logo }}
              style={{ width: 85, height: 85, borderRadius: 10 }}
              resizeMode="contain"
            />
            <TouchableOpacity
              style={styles.cornerIconBottomLeft}
              onPress={() => setShowLogoViewer(true)}
              activeOpacity={0.7}
              accessibilityLabel="Preview image"
              accessibilityRole="button">
              <FontAwesome
                name="eye"
                size={16}
                color={Colors.primary_shades_bg}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cornerIconBottomRight}
              onPress={() => setLogo(null)}
              activeOpacity={0.7}
              accessibilityLabel="Remove logo"
              accessibilityRole="button">
              <FontAwesome name="times" size={16} color={Colors.RedColor} />
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Image
              source={require('../../../../assets/images/no-picture.png')}
              style={{ width: 75, height: 75, borderRadius: 10 }}
              resizeMode="cover"
            />
            <Text style={{ marginTop: 8, color: '#888', fontSize: 11 }}>
              No Logo Found
            </Text>
          </>
        )}
        {showLogoViewer && (
          <CustomImageViewer
            imagesList={[]}
            singleImage={{
              url: logo
                ? logo
                : Image.resolveAssetSource(
                  require('../../../../assets/images/no-picture.png'),
                ).uri,
              title: 'Logo',
            }}
            sendDataToParent={setShowLogoViewer}
          />
        )}
      </View>
      <CustomImageFilePicker
        isBottomSheetVisible={showLogoPicker}
        onBottomSheetClose={() => setShowLogoPicker(false)}
        onImageSelected={img => {
          setLogo(img);
          setShowLogoPicker(false);
        }}
        showCamera={true}
        showGallery={true}
      />
    </>
  );
};

export default LogoCard;
