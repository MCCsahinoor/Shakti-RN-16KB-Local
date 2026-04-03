import React, { useEffect } from "react";
import { View } from "react-native";

import {
    Blur,
    Canvas,
    Group,
    RoundedRect,
    SweepGradient,
    vec,
    Text as SkiaText,
} from "@shopify/react-native-skia";
import {
    Easing,
    useDerivedValue,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";

const BoxHeight = 100

const GLOW_COLOR = "#2B4D99";
const GLOW_BG_COLOR = "#FF22D6";
const BOX_COLOR = "#FFFFFF95";

const GlowingBorder = ({
    width = 200,
    height = 200,
    glowSize = 0.2,
    blurRadius = 2,
    children,
}: {
    width?: number;
    height?: number;
    glowSize?: number;
    blurRadius?: number;
    children?: React.ReactNode;
}) => {
    const rotation = useSharedValue(0);

    const centerX = width / 2;
    const centerY = height / 2;
    const centerVec = vec(centerX, centerY);

    useEffect(() => {
        rotation.value = withRepeat(
            withTiming(2, {
                duration: 2000,
                easing: Easing.linear,
            }),
            -1,
            false,
        );
    }, []);

    const animatedRotation = useDerivedValue(() => {
        return [{ rotate: Math.PI * rotation.value }];
    }, [rotation]);

    const GlowGradient = () => {
        return (
            <RoundedRect r={10} x={0} y={0} width={width} height={height}>
                <SweepGradient
                    origin={centerVec}
                    c={centerVec}
                    colors={[GLOW_BG_COLOR, GLOW_COLOR, GLOW_COLOR, GLOW_BG_COLOR]}
                    start={0}
                    end={360 * glowSize}
                    transform={animatedRotation}
                />
            </RoundedRect>
        );
    };

    return (
        <View style={{ width: width, height: BoxHeight + 20, position: 'relative' }}>
            <Canvas
                style={{
                    width: width,
                    height: BoxHeight + 20,
                    position: 'absolute',
                }}
            >
                <Group
                    origin={{ x: width / 2, y: (BoxHeight + 50) / 2 }}
                    transform={[{ translate: [0, ((BoxHeight + 20) - height) / 2] }]}
                >
                    {/* Blurred Glow */}
                    <Group>
                        <GlowGradient />
                        <Blur blur={blurRadius} />
                    </Group>

                    {/* Outline */}
                    <GlowGradient />

                    {/* Box overlay */}
                    <RoundedRect
                        r={10}
                        x={3}
                        y={3}
                        width={width - 6}
                        height={height - 6}
                        color={BOX_COLOR}
                    />
                </Group>
            </Canvas>

            {/* Regular React Native content */}
            <View
                style={{
                    position: 'absolute',
                    top: 3,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    width: '100%',
                }}
            >
                {children}
            </View>
        </View>
    );
};

export default GlowingBorder;