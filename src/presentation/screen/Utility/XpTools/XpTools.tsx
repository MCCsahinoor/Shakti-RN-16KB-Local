import React, { useCallback, useEffect, useState } from "react";
import { ScrollView } from "react-native-gesture-handler";
import {
    View,
    Text,
    ImageBackground,
    TouchableOpacity,
    Dimensions,
    FlatList
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import styles from "./style";
import ToolCard from "./Component/ToolCard";
import { XpToolsData } from "../../../../domain/entities/XpTools/XpToolsData";
import { XpToolsRepository } from "../../../../infrastructure/repositories/utility/XpToolsRepository";
import { GetXpToolsListUseCase } from "../../../../domain/useCases/XpTools/XpToolsList.usecase";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import CustomPageHeader from "../../../components/Header/CustomPageHeader";
import CustomShimmerEffect from "../../../components/CustomShimmerEffect";
import CustomVideoPlayer from "../../../components/CustomVideoPlayer";
import { useFocusEffect } from "@react-navigation/native";
import ToolCardShimmer from "./Component/ToolCardShimmer";

const { width } = Dimensions.get("window");

const XpTools = ({ navigation }: any) => {
    const [getCategoryDetails, setCategoryDetails] = useState<XpToolsData[]>([]);
    const [showLoader, setShowLoader] = useState(false);
    const [photoViewerImg, setPhotoViewerImg] = useState<{ url: string; title: string }>({ url: '', title: '' });
    const [showPhotoViewer, setShowPhotoViewer] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const xpToolsRepo = new XpToolsRepository();
    const xpToolsRepoData = new GetXpToolsListUseCase(xpToolsRepo);

    const XPToolsList = async () => {
        try {
            setShowLoader(true);
            const response = await xpToolsRepoData.execute();
            setCategoryDetails(response.XpToolsList || []);
        } catch (error: any) {
            setCategoryDetails([]);
            CommonToastModel('error', error.message, 5000);
        } finally {
            setShowLoader(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            XPToolsList();
            return () => {
                setCategoryDetails([]);
            };
        }, []),
    );

    const playVideo = (url: string) => {
        setPhotoViewerImg({ url, title: '' });
        setShowPhotoViewer(true);
    };

    const handleSnapToItem = (event: any) => {
        const newIndex = Math.round(event.nativeEvent.contentOffset.x / (width * 0.8 + 20));
        setCurrentIndex(newIndex);
    };

    const renderToolCard = ({ item, index }: { item: XpToolsData, index: number }) => (
        <View style={{ width: width * 0.8, marginRight: 20 }}>
            <ToolCard item={item} showLoader={showLoader} />
        </View>
    );

    const currentTool = getCategoryDetails[currentIndex];
    const currentMediaList = currentTool?.XpToolsMedia || [];

    return (
        <>
            <CustomPageHeader navigation={navigation} headerTitle={'XP Tools'} height={100} />

            <ScrollView>
                {showLoader && (
                    <View style={styles.loaderContainer}>
                        <ToolCardShimmer />
                    </View>

                )}

                <View style={{ marginVertical: 20 }}>
                    <FlatList
                        data={getCategoryDetails}
                        keyExtractor={(_, index) => `tool-${index}`}
                        renderItem={renderToolCard}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        snapToAlignment="center"
                        snapToInterval={width * 0.8 + 20}
                        decelerationRate="fast"
                        contentContainerStyle={{ paddingHorizontal: 10 }}
                        onScroll={handleSnapToItem}
                        scrollEventThrottle={16}
                    />
                </View>

                {!showLoader && currentTool && currentMediaList.length > 0 && (
                    <View style={{ marginTop: 0, paddingHorizontal: 15, marginBottom: 20 }}>
                        <Text style={styles.toolsVideo}>{currentTool.XpToolsToolDesc} Tools Video</Text>

                        {currentMediaList.map((mediaItem: any, mediaIndex: number) => (
                            <View key={mediaIndex} style={{ marginBottom: 10 }}>
                                <TouchableOpacity
                                    onPress={() => playVideo(mediaItem.media_url)}
                                    style={styles.thumbContainer}
                                >
                                    <ImageBackground
                                        source={{ uri: mediaItem.thumbnail_url }}
                                        resizeMode="cover"
                                        style={styles.backgroundContainerCover}
                                        imageStyle={{ borderRadius: 0 }}
                                    />
                                    <View style={styles.videoControlButton}>
                                        <Ionicons name={'play-circle-outline'} size={28} color={'white'} />
                                    </View>
                                </TouchableOpacity>
                            </View>
                        ))}
                    </View>
                )}
            </ScrollView>

            {showPhotoViewer && photoViewerImg.url && (
                <View style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'black',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 999,
                }}>
                    <TouchableOpacity
                        onPress={() => setShowPhotoViewer(false)}
                        style={{
                            position: 'absolute',
                            top: 40,
                            right: 20,
                            zIndex: 1000,
                        }}
                    >
                        <Ionicons name="close-circle" size={36} color="white" />
                    </TouchableOpacity>
                    <View>
                        <CustomVideoPlayer
                            source={photoViewerImg.url}
                            autoPlay
                            loop={false}
                            muted={false}
                            controls
                            style={{ width: '100%', height: '100%' }}
                            onEnd={() => setShowPhotoViewer(false)}
                            onError={(e) => console.log('Video error:', e)}
                        />
                    </View>
                </View>
            )}

        </>
    );
};

export default XpTools;