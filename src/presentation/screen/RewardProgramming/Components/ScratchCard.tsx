import React, { useRef, useState, useEffect } from 'react';
import {
    StyleProp,
    StyleSheet,
    Text,
    View,
    ViewStyle,
    Animated,
} from 'react-native';
import {
    Canvas,
    Group,
    Path,
    Skia,
    Mask,
    Rect,
    SkImage,
    Image,
    Circle,
    vec,
    RadialGradient,
    Paint,
    BlurMask,
    LinearGradient,
} from '@shopify/react-native-skia';

type Props = {
    style?: StyleProp<ViewStyle>;
    image: SkImage | null;
    children?: React.ReactNode;
};

interface Particle {
    x: number;
    y: number;
    id: number;
    scale: Animated.Value;
    opacity: Animated.Value;
    rotation: Animated.Value;
}

const ScratchCard: React.FC<Props> = ({ style, image, children }) => {
    const [[width, height], setSize] = useState<[number, number]>([0, 0]);
    const [isScratched, setScratched] = useState(false);
    const [showParticles, setShowParticles] = useState(false);
    const path = useRef(Skia.Path.Make());
    const scratchCount = useRef(0);
    const isTouching = useRef(false);

    // Animation values
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const opacityAnim = useRef(new Animated.Value(1)).current;
    const childrenScaleAnim = useRef(new Animated.Value(0.8)).current;
    const childrenOpacityAnim = useRef(new Animated.Value(0)).current;
    const glowAnim = useRef(new Animated.Value(0)).current;

    // Particle positions with animations
    const [particles, setParticles] = useState<Particle[]>([]);

    const onLayout = (e: any) => {
        setSize([e.nativeEvent.layout.width, e.nativeEvent.layout.height]);
    };

    const createParticles = (x: number, y: number) => {
        const newParticles: Particle[] = [];
        for (let i = 0; i < 15; i++) {
            const scale = new Animated.Value(0);
            const opacity = new Animated.Value(0);
            const rotation = new Animated.Value(0);

            newParticles.push({
                x: x + (Math.random() - 0.5) * 100,
                y: y + (Math.random() - 0.5) * 100,
                id: Date.now() + i,
                scale,
                opacity,
                rotation,
            });

            // Animate particle appearance
            Animated.parallel([
                Animated.timing(scale, {
                    toValue: Math.random() * 0.8 + 0.2,
                    duration: 400,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.timing(rotation, {
                    toValue: Math.random() * 720,
                    duration: 1200,
                    useNativeDriver: true,
                }),
            ]).start();
        }
        setParticles(prev => [...prev, ...newParticles]);

        // Remove particles after animation
        setTimeout(() => {
            newParticles.forEach(particle => {
                Animated.parallel([
                    Animated.timing(particle.scale, {
                        toValue: 0,
                        duration: 300,
                        useNativeDriver: true,
                    }),
                    Animated.timing(particle.opacity, {
                        toValue: 0,
                        duration: 300,
                        useNativeDriver: true,
                    }),
                ]).start();
            });

            setTimeout(() => {
                setParticles(prev =>
                    prev.filter(p => !newParticles.find(np => np.id === p.id)),
                );
            }, 300);
        }, 1000);
    };

    const handleTouchStart = ({ nativeEvent }: any) => {
        isTouching.current = true;
        path.current.moveTo(nativeEvent.locationX, nativeEvent.locationY);
        scratchCount.current = 0;
    };

    const handleTouchMove = ({ nativeEvent }: any) => {
        if (!isTouching.current) return;

        path.current.lineTo(nativeEvent.locationX, nativeEvent.locationY);
        scratchCount.current += 1;

        // Create particles every few scratches
        if (scratchCount.current % 3 === 0) {
            createParticles(nativeEvent.locationX, nativeEvent.locationY);
        }

        // Consider scratched if user has made enough scratch movements
        if (scratchCount.current > 8) {
            handleScratchComplete();
        }
    };

    const handleTouchEnd = () => {
        isTouching.current = false;

        // If user has scratched enough, mark as scratched
        if (scratchCount.current > 5) {
            handleScratchComplete();
        }
    };

    const handleScratchComplete = () => {
        if (isScratched) return; // Prevent multiple triggers

        setScratched(true);
        setShowParticles(true);

        // Animate glow effect
        Animated.timing(glowAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: false,
        }).start();

        // Animate the scratch overlay disappearing with more dramatic effect
        Animated.parallel([
            Animated.timing(scaleAnim, {
                toValue: 1.3,
                duration: 400,
                useNativeDriver: true,
            }),
            Animated.timing(opacityAnim, {
                toValue: 0,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start(() => {
            // Animate children appearing with enhanced spring
            Animated.parallel([
                Animated.spring(childrenScaleAnim, {
                    toValue: 1,
                    tension: 60,
                    friction: 7,
                    useNativeDriver: true,
                }),
                Animated.timing(childrenOpacityAnim, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ]).start();
        });
    };

    return (
        <View onLayout={onLayout} style={[styles.container, style]}>
            {image && width > 0 && height > 0 && (
                <>
                    {/* Show children when scratched with animation */}
                    {isScratched && (
                        <Animated.View
                            style={[
                                styles.childrenContainer,
                                {
                                    transform: [{ scale: childrenScaleAnim }],
                                    opacity: childrenOpacityAnim,
                                },
                            ]}>
                            {children}
                        </Animated.View>
                    )}

                    {/* Scratch overlay with animation */}
                    {!isScratched && (
                        <Animated.View
                            style={[
                                styles.canvasContainer,
                                {
                                    transform: [{ scale: scaleAnim }],
                                    opacity: opacityAnim,
                                },
                            ]}>
                            <Canvas
                                style={styles.canvas}
                                onTouchStart={handleTouchStart}
                                onTouchMove={handleTouchMove}
                                onTouchEnd={handleTouchEnd}>
                                <Rect x={0} y={0} width={width} height={height}>
                                    <LinearGradient
                                        start={vec(0, 0)}
                                        end={vec(width, height)}
                                        colors={['#4285f4', '#34a853', '#fbbc04', '#ea4335']}
                                    />
                                </Rect>

                                {/* Scratch pattern overlay */}
                                <Rect x={0} y={0} width={width} height={height}>
                                    <Paint>
                                        <BlurMask blur={2} style="normal" />
                                    </Paint>
                                    <LinearGradient
                                        start={vec(0, 0)}
                                        end={vec(width, height)}
                                        colors={[
                                            'rgba(255, 255, 255, 0.1)',
                                            'rgba(255, 255, 255, 0.05)',
                                        ]}
                                    />
                                </Rect>

                                <Mask
                                    mode="luminance"
                                    mask={
                                        <Group>
                                            <Rect
                                                x={0}
                                                y={0}
                                                width={width}
                                                height={height}
                                                color="white"
                                            />
                                            <Path
                                                path={path.current}
                                                color="black"
                                                style="stroke"
                                                strokeJoin="round"
                                                strokeCap="round"
                                                strokeWidth={60}
                                            />
                                        </Group>
                                    }>
                                    <Rect
                                        x={0}
                                        y={0}
                                        width={width}
                                        height={height}
                                        color="transparent"
                                    />
                                </Mask>

                                {/* Enhanced particle effects */}
                                {particles.map(particle => (
                                    <Group key={particle.id}>
                                        {/* Glow effect for particles */}
                                        <Circle
                                            cx={particle.x}
                                            cy={particle.y}
                                            r={12}
                                            color="rgba(255, 255, 255, 0.4)">
                                            <BlurMask blur={6} style="normal" />
                                        </Circle>
                                        {/* Main particle */}
                                        <Circle
                                            cx={particle.x}
                                            cy={particle.y}
                                            r={6}
                                            color="#ffffff"
                                        />
                                        {/* Inner glow */}
                                        <Circle
                                            cx={particle.x}
                                            cy={particle.y}
                                            r={3}
                                            color="#fbbc04"
                                        />
                                    </Group>
                                ))}

                                {/* Scratch progress indicator */}
                                {scratchCount.current > 0 && (
                                    <Group>
                                        <Circle
                                            cx={width - 30}
                                            cy={30}
                                            r={20}
                                            color="rgba(255, 255, 255, 0.2)"
                                        />
                                    </Group>
                                )}
                            </Canvas>
                        </Animated.View>
                    )}
                </>
            )}
        </View>
    );
};

export default ScratchCard;

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        width: 300,
        height: 300,
        overflow: 'hidden',
    },
    canvasContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    canvas: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    childrenContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
    },
});