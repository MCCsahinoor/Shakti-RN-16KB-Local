import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    Platform,
    Animated,
    Pressable,
} from 'react-native';
import Video, { VideoRef } from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../../../theme/theme';

interface FullPageVideoPlayerProps {
    source: string;
    poster?: string;
    autoPlay?: boolean;
    loop?: boolean;
    muted?: boolean;
    controls?: boolean;
    style?: any;
    onError?: (error: any) => void;
    onEnd?: () => void;
    onLoad?: () => void;
}

const FullPageVideoPlayer: React.FC<FullPageVideoPlayerProps> = ({
    source,
    poster,
    autoPlay = false,
    loop = false,
    muted = false,
    controls = true,
    style,
    onError,
    onEnd,
    onLoad,
}) => {
    const [isPlaying, setIsPlaying] = useState(autoPlay);
    const [isLoading, setIsLoading] = useState(true);
    const [showControls, setShowControls] = useState(controls);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [isMuted, setIsMuted] = useState(muted);
    const [isRotated, setIsRotated] = useState(false);
    const videoRef = useRef<VideoRef>(null);
    const controlsTimeoutRef = useRef<ReturnType<typeof setTimeout>>(null);
    const soundRotationAnim = useRef(new Animated.Value(0)).current;

    const handlePlayPause = () => {
        setIsPlaying(!isPlaying);
    };

    const handleSoundToggle = () => {
        const newMutedState = !isMuted;
        setIsMuted(newMutedState);

        // Animate the sound button rotation
        Animated.timing(soundRotationAnim, {
            toValue: newMutedState ? 1 : 0,
            duration: 300,
            useNativeDriver: true,
        }).start();
    };

    const handleRotate = () => {
        setIsRotated(!isRotated);
    };

    const handleLoad = (data: any) => {
        setIsLoading(false);
        setDuration(data.duration);
        onLoad?.();
    };

    const handleProgress = (data: any) => {
        setCurrentTime(data.currentTime);
    };

    const handleError = (error: any) => {
        setIsLoading(false);
        onError?.(error);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const seekTo = (value: number) => {
        videoRef.current?.seek(value);
    };

    const toggleControls = () => {
        setShowControls(prev => !prev);
        if (controlsTimeoutRef.current) {
            clearTimeout(controlsTimeoutRef.current);
        }
        if (showControls) {
            controlsTimeoutRef.current = setTimeout(() => {
                setShowControls(false);
            }, 3000);
        }
    };

    useEffect(() => {
        return () => {
            if (controlsTimeoutRef.current) {
                clearTimeout(controlsTimeoutRef.current);
            }
        };
    }, []);

    useEffect(() => {
        soundRotationAnim.setValue(muted ? 1 : 0);
    }, [muted, soundRotationAnim]);

    return (
        <View style={[styles.container, style]}>
            <View style={[
                styles.videoWrapper,
                {
                    transform: [{ rotate: isRotated ? '90deg' : '0deg' }],
                }
            ]}>
                <TouchableOpacity
                    activeOpacity={1}
                    onPress={toggleControls}
                    style={styles.videoTouchable}>
                    <Video
                        ref={videoRef}
                        source={{ uri: source }}
                        poster={poster}
                        posterResizeMode="contain"
                        style={styles.video}
                        resizeMode="contain"
                        paused={!isPlaying}
                        repeat={loop}
                        muted={isMuted}
                        onLoad={handleLoad}
                        onProgress={handleProgress}
                        onEnd={onEnd}
                        onError={handleError}
                        playInBackground={false}
                        playWhenInactive={false}
                        ignoreSilentSwitch="ignore"
                        progressUpdateInterval={1000}
                    />

                    {isLoading && (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator
                                size="large"
                                color={Colors.primary_shades_bg}
                            />
                        </View>
                    )}
                </TouchableOpacity>
            </View>

            {/* Bottom Controls */}
            <View style={styles.bottomControls}>
                <Pressable
                    onPress={handlePlayPause}
                    style={styles.playButton}>
                    <Icon
                        name={isPlaying ? 'pause' : 'play-arrow'}
                        size={32}
                        color={Colors.full_white}
                    />
                </Pressable>
                <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                        <View
                            style={[
                                styles.progress,
                                { width: `${(currentTime / duration) * 100}%` },
                            ]}
                        />
                    </View>
                    <View style={styles.timeContainer}>
                        <Text style={{ ...styles.timeText, marginLeft: -4 }}> {formatTime(currentTime)} </Text>
                        <Text style={styles.timeText}>{formatTime(duration)}</Text>
                    </View>
                </View>
                <Pressable
                    onPress={handleSoundToggle}
                    style={styles.soundButton}>
                    <Icon
                        name={isMuted ? 'volume-off' : 'volume-up'}
                        size={24}
                        color={Colors.full_white}
                    />
                </Pressable>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        aspectRatio: 16 / 28, // Changed from 16/15 to 16/12 for taller video player
        backgroundColor: 'transparent',
        borderRadius: 16,
        overflow: 'hidden',
        padding: 16,
    },
    videoWrapper: {
        flex: 1,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: Colors.color_black,
        ...Platform.select({
            ios: {
                shadowColor: Colors.color_black,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 6,
            },
            android: {
                elevation: 8,
            },
        }),
    },
    videoTouchable: {
        flex: 1,
    },
    video: {
        width: '100%',
        height: '100%',
    },
    loadingContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    controlsContainer: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    controls: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
    },
    topControls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    soundButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginTop: 10,
        backgroundColor: Colors.color_GradHead_green,
        justifyContent: 'center',
        alignItems: 'center',
        ...Platform.select({
            ios: {
                shadowColor: Colors.color_black,
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    centerControls: {
        alignItems: 'center',
        marginBottom: 16,
    },
    playButton: {
        width: 40,
        height: 40,
        borderRadius: 26,
        backgroundColor: Colors.color_GradHead_green,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        ...Platform.select({
            ios: {
                shadowColor: Colors.color_black,
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    progressContainer: {
        width: '70%',
        marginTop: 20,
    },
    progressBar: {
        width: '100%',
        height: 6,
        backgroundColor: Colors.color_gray + 50,
        borderRadius: 10,
        overflow: 'hidden',
    },
    progress: {
        height: '100%',
        backgroundColor: Colors.primary_shades_bg_4,
    },
    timeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 5,
    },
    timeText: {
        color: Colors.primary_shades_bg_4,
        fontSize: 13,
        fontFamily: 'Roboto-Regular',
        letterSpacing: 0.3,
    },
    bottomControls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    rotateButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginTop: 10,
        backgroundColor: Colors.color_GradHead_green,
        justifyContent: 'center',
        alignItems: 'center',
        ...Platform.select({
            ios: {
                shadowColor: Colors.color_black,
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
            },
            android: {
                elevation: 4,
            },
        }),
    },
});

export default FullPageVideoPlayer;

