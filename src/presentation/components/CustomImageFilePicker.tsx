import React, { memo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
import { Image as CompressedImage } from 'react-native-compressor';
import RNFS from 'react-native-fs';
import RNBlobUtil from 'react-native-blob-util';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Colors } from '../theme/theme';
import { pick } from '@react-native-documents/picker';
import CustomBottomSheet from './CustomBottomSheet';
import LinearGradient from 'react-native-linear-gradient';

type I_ImageCrop = {
  onImageSelected: (imageBase64: string) => void;
  onRawImageSelected?: (fileObj: {
    name: string;
    filename: string;
    type: string;
    data: any;
  }) => void;
  showCamera?: boolean;
  showGallery?: boolean;
  showFile?: boolean;
  allowPdf?: boolean;
  allowWord?: boolean;
  allowExcel?: boolean;
  onFileSelected?: (file: {
    name: string;
    uri: string;
    type: string;
    size?: any;
    fileBase64?: string;
  }) => void;
  isBottomSheetVisible?: boolean;
  onBottomSheetClose?: () => void;
};

const CustomImageFilePicker = ({
  onImageSelected,
  onRawImageSelected,
  showCamera = true,
  showGallery = true,
  showFile = false,
  allowPdf = false,
  allowWord = false,
  allowExcel = false,
  onFileSelected,
  isBottomSheetVisible = false,
  onBottomSheetClose,
}: I_ImageCrop) => {
  const handleImagePick = async (source: 'camera' | 'gallery') => {
    try {
      const image = await (source === 'camera'
        ? ImagePicker.openCamera({ width: 300, height: 300, cropping: false })
        : ImagePicker.openPicker({ width: 300, height: 300, cropping: false }));

      // Close bottom sheet instantly after picking
      onBottomSheetClose?.();

      if (image.path) {
        // Call onRawImageSelected with file object structure
        const filename = `${Date.now()}.jpg`;
        onRawImageSelected?.({
          name: 'file',
          filename: filename,
          type: image.mime || 'image/jpeg',
          data: image.path,
        });

        const compressedPath = await CompressedImage.compress(image.path, {
          quality: 0.8,
        });

        // Convert to Base64
        const base64Image = await RNFS.readFile(compressedPath, 'base64');

        onImageSelected(`data:image/jpeg;base64,${base64Image}`); // Pass Base64 image
      }
    } catch (error) {
      console.log('Image picking error:', error);
    }
  };

  const handleFilePick = async () => {
    // Build type array dynamically
    const typeArr: string[] = [];
    if (allowPdf) typeArr.push('application/pdf');
    if (allowWord)
      typeArr.push(
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      );
    if (allowExcel)
      typeArr.push(
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
    // fallback: if none selected, allow all
    if (typeArr.length === 0)
      typeArr.push(
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
    try {
      const [file] = await pick({
        type: typeArr,
        allowMultiSelection: false,
      });
      // Close bottom sheet instantly after picking
      onBottomSheetClose?.();
      if (file) {
        let fileBase64 = undefined;
        try {
          // Read file as base64 using RNFS
          if (file.uri) {
            // Remove file:// prefix if present (for iOS)
            const filePath = file.uri.startsWith('file://')
              ? file.uri.replace('file://', '')
              : file.uri;
            fileBase64 = await RNFS.readFile(filePath, 'base64');
          }
        } catch (err) {
          console.log('Base64 conversion error:', err);
        }
        onFileSelected &&
          onFileSelected({
            name: file.name || '',
            uri: file.uri,
            type: file.type || '',
            size: file.size,
            fileBase64: fileBase64
              ? `data:${file.type};base64,${fileBase64}`
              : undefined,
          });
      }
    } catch (err: any) {
      if (err.code === 'DOCUMENT_PICKER_CANCELED') {
        console.log('User cancelled');
      } else {
        console.log('File picking error:', err);
      }
    }
  };

  return (
    <CustomBottomSheet
      isVisible={isBottomSheetVisible}
      onClose={onBottomSheetClose || (() => { })}
      sheetTitle=""
      hideCloseButton={false}>
      <View style={styles.bottomSheetContent}>
        {showCamera && (
          <TouchableOpacity
            onPress={() => handleImagePick('camera')}
            style={styles.optionContainer}
            activeOpacity={0.8}>
            <LinearGradient
              colors={[Colors.primary_shades_bg_4, Colors.primary_shades_bg]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.gradientBackground}>
                <View style={styles.iconContainer}>
                  <FontAwesome
                    name="camera"
                    size={20}
                    color={Colors.full_white}
                  />
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.optionTitle}>Camera</Text>
                  <Text style={styles.optionSubtitle}>Take a new photo</Text>
                </View>
                <FontAwesome
                  name="chevron-right"
                  size={16}
                  color={Colors.full_white}
                  style={styles.chevron}
                />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {showGallery && (
          <TouchableOpacity
            onPress={() => handleImagePick('gallery')}
            style={styles.optionContainer}
            activeOpacity={0.8}>
            <LinearGradient
              colors={[Colors.color_amber, Colors.yellowColor]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.gradientBackground}>
                <View style={styles.iconContainer}>
                  <FontAwesome name="image" size={20} color={Colors.full_white} />
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.optionTitle}>Gallery</Text>
                  <Text style={styles.optionSubtitle}>Choose from photos</Text>
                </View>
                <FontAwesome
                  name="chevron-right"
                  size={16}
                  color={Colors.full_white}
                  style={styles.chevron}
                />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {showFile && (
          <TouchableOpacity
            onPress={handleFilePick}
            style={styles.optionContainer}
            activeOpacity={0.8}>
            <LinearGradient
              colors={[Colors.color_dark_green, Colors.color_greenBlue]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.gradientBackground}>
                <View style={styles.iconContainer}>
                  <FontAwesome name="file" size={20} color={Colors.full_white} />
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.optionTitle}>File</Text>
                  <Text style={styles.optionSubtitle}>Select documents</Text>
                </View>
                <FontAwesome
                  name="chevron-right"
                  size={16}
                  color={Colors.full_white}
                  style={styles.chevron}
                />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}
      </View>
    </CustomBottomSheet>
  );
};

const styles = StyleSheet.create({
  bottomSheetContent: {
    paddingVertical: 16,
    paddingHorizontal: 4,
    paddingBottom: 10,
    gap: 12,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.color_dark_gray,
    textAlign: 'center',
    marginBottom: 8,
    fontFamily: 'Roboto-Regular',
  },
  optionContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 6,
  },
  gradientBackground: {
    paddingVertical: 14,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  optionTitle: {
    color: Colors.full_white,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
    fontFamily: 'Roboto-Medium',
  },
  optionSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    fontFamily: 'Roboto-Regular',
  },
  chevron: {
    opacity: 0.8,
  },
});

export default memo(CustomImageFilePicker);
