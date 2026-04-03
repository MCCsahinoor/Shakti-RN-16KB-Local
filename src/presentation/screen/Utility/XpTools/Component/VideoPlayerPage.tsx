import React, { useEffect, useState, memo, useRef } from 'react';
import {
    Modal,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import VideoPlayer from 'react-native-video-player';



export interface I_ImageView {
    imagesList: { url: string; title: string }[];
    singleImage: { url: string; title: string };
    sendDataToParent: any;
}

const VideoPlayerPage = (props: I_ImageView) => {

    const [selectedImageList, setSelectedImageList] = useState<{ url: string; title: string }[]>([]);
    const [selectedImg, setSelectedImg] = useState({ url: '', title: '' });
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    function getFileExtension(url?: string) {
        if (!url) return '';
        return url.substring(url.lastIndexOf('.') + 1);
    }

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

    useEffect(() => {
        if (selectedImageList.length > 0) {
            setModalVisible(true);
        } else {
            setModalVisible(false);
        }
    }, [selectedImageList]);

    const handleError = (error: any) => {
        console.log('Error:', error);
    };
    const videoRef = useRef(null);
    return (
        <>
            <Modal visible={modalVisible} transparent={true} style={{ paddingBottom: 15 }} onRequestClose={() => { setModalVisible(!modalVisible); props.sendDataToParent(!modalVisible); }}>
                {getFileExtension(props.singleImage.url) === 'mp4' && (
                    <View style={styles.videoContainer}>
                        {props.singleImage.url && (

                            <VideoPlayer
                                //video={{ uri: props.singleImage.url }}
                                showDuration={true}
                                // videoWidth={utils.Scale.screenWidth}
                                // videoHeight={utils.Scale.screenHeight}
                                // resizeMode="contain"
                                source={{
                                    uri: props.singleImage.url,
                                }}
                            />


                            // <Video
                            //     source={{ uri: props.singleImage.url }}
                            //     style={styles.video}
                            //     resizeMode="contain"
                            //     controls={true}
                            //     onBuffer={() => console.log('Buffering...')}
                            //     onError={handleError}
                            // />
                        )}
                    </View>
                )}
            </Modal>
        </>
    )
}

const styles = StyleSheet.create({
    videoContainer: {
        backgroundColor: 'black',
        // height: utils.Scale.screenHeight,
        // width: utils.Scale.screenWidth,
        // display: 'flex',
        // alignItems: 'center',
    },
    video: {
        // height: utils.Scale.screenHeight,
        // width: utils.Scale.screenWidth,
    }
});

export default VideoPlayerPage
