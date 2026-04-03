import React, { memo, useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Modal, Text, View, TouchableOpacity } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import ImageViewer from 'react-native-image-zoom-viewer';
import { Colors } from '../theme/theme';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface I_ImageView {
  imagesList: { url: string; title: string }[];
  singleImage: { url: string; title: string };
  sendDataToParent: any;
}

const CustomImageViewer = (props: I_ImageView) => {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [selectedImageList, setSelectedImageList] = useState<
    { url: string; title: string }[]
  >([]);
  const [selectedImg, setSelectedImg] = useState({ url: '', title: '' });

  const handleMove = (index: any) => {
    setSelectedImg(selectedImageList[index]);
  };

  useEffect(() => {
    let imagesList: any[] = [];
    if (props.singleImage.url) {
      imagesList.push(props.singleImage);
      setSelectedImg(props.singleImage);
    } else if (props.imagesList.length > 0) {
      imagesList = props.imagesList;
    }
    setSelectedImageList(imagesList);
  }, [props]);

  useFocusEffect(
    useCallback(() => {
      // Do something when the screen is focused
      if (selectedImageList.length > 0) {
        setModalVisible(true);
      } else {
        setModalVisible(false);
      }
      return () => {
        // Do something when the screen is unfocused
      };
    }, [selectedImageList]),
  );

  return (
    <Modal
      visible={modalVisible}
      transparent={true}
      onRequestClose={() => {
        setModalVisible(!modalVisible);
        props.sendDataToParent(!modalVisible);
      }}>
      {/* Close Button (bottom center) */}
      <SafeAreaView edges={['bottom', 'top']} style={{ flex: 1, }}>
        <View
          style={{
            position: 'absolute',
            top: 10,
            right: 10, 
            zIndex: 20,
          }}>
          <TouchableOpacity
            style={{
              backgroundColor: Colors.full_white,
              borderRadius: 100,
              paddingHorizontal: 1,
              paddingVertical: 1,
              borderWidth: 1.5,
              borderColor: Colors.RedColor,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 4,
              elevation: 3,
              width: 41,
              height: 41
            }}
            onPress={() => {
              setModalVisible(false);
              props.sendDataToParent(false);
            }}
            activeOpacity={0.85}>
            <IonIcon name="close" size={36} color={Colors.RedColor} />
          </TouchableOpacity>
        </View>
        <ImageViewer imageUrls={selectedImageList as any} onChange={handleMove} />
        <View
          style={{
            position: 'absolute',
            bottom: 40,
            width: '100%',
            padding: 10,
          }}>
          <View>
            <Text
              numberOfLines={2}
              style={{ fontSize: 14, color: 'white', textAlign: 'center', fontFamily: 'Poppins-Medium' }}>
              {selectedImg.title}
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

export default memo(CustomImageViewer);
