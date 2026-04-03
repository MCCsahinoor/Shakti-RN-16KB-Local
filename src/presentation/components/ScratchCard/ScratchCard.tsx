import React, { useRef, useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  Image,
  TouchableOpacity,
} from 'react-native';
import {
  Canvas,
  Path,
  Skia,
  useCanvasRef,
  SkPath,
  PaintStyle,
  BlendMode,
} from '@shopify/react-native-skia';
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-reanimated';

const { width: screenWidth } = Dimensions.get('window');

interface ScratchCardProps {
  width?: number;
  height?: number;
  content: React.ReactNode;
  scratchPattern?: string;
  scratchColor?: string;
  onScratchComplete?: () => void;
  scratchThreshold?: number;
  showResetButton?: boolean;
  resetButtonText?: string;
  disabled?: boolean;
  style?: any;
  pathWidth?: number;
  pathHeight?: number;
}

const ScratchCard: React.FC<ScratchCardProps> = ({
  width = screenWidth - 40,
  height = 300,
  content,
  scratchPattern,
  scratchColor = '#CCCCCC01',
  onScratchComplete,
  scratchThreshold = 0.3,
  showResetButton = true,
  resetButtonText = 'Reset',
  disabled = false,
  style,
  pathWidth = 15,
  pathHeight = 15,
}) => {
  const canvasRef = useCanvasRef();
  const [paths, setPaths] = useState<SkPath[]>([]);
  const [currentPath, setCurrentPath] = useState<SkPath | null>(null);
  const [scratchedPercentage, setScratchedPercentage] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const startScratch = useCallback((x: number, y: number) => {
    if (disabled || isRevealed) return;

    const path = Skia.Path.Make();
    path.moveTo(x, y);
    setCurrentPath(path);
  }, [disabled, isRevealed]);

  const updateScratch = useCallback((x: number, y: number) => {
    if (disabled || isRevealed) return;

    setCurrentPath((prevPath) => {
      if (!prevPath) {
        const newPath = Skia.Path.Make();
        newPath.moveTo(x, y);
        return newPath;
      }

      const newPath = prevPath.copy();
      newPath.lineTo(x, y);
      return newPath;
    });
  }, [disabled, isRevealed]);

  const endScratch = useCallback(() => {
    if (disabled || isRevealed) return;

    setCurrentPath((prevPath) => {
      if (prevPath) {
        setPaths((prevPaths) => [...prevPaths, prevPath]);
      }
      return null;
    });
  }, [disabled, isRevealed]);

  // Calculate percentage and handle reveal logic
  useEffect(() => {
    if (paths.length > 0) {
      const totalArea = width * height;
      const scratchedArea = paths.length * Math.PI * pathWidth * pathHeight;
      const percent = Math.min(scratchedArea / totalArea, 1);

      setScratchedPercentage(percent);
      console.log('percent', percent);

      if (percent >= scratchThreshold && !isRevealed) {
        setIsRevealed(true);
        onScratchComplete?.();

        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }).start();
      }
    }
  }, [paths.length, width, height, pathWidth, pathHeight, scratchThreshold, isRevealed, onScratchComplete, fadeAnim]);

  const pan = Gesture.Pan()
    .onStart((event) => {
      const { x, y } = event;
      runOnJS(startScratch)(x, y);
    })
    .onUpdate((event) => {
      const { x, y } = event;
      runOnJS(updateScratch)(x, y);
    })
    .onEnd(() => {
      runOnJS(endScratch)();
    });

  const resetScratchCard = useCallback(() => {
    setPaths([]);
    setCurrentPath(null);
    setScratchedPercentage(0);
    setIsRevealed(false);
    fadeAnim.setValue(0);
  }, [fadeAnim]);

  return (
    <GestureHandlerRootView style={[styles.container, style]}>
      <GestureDetector gesture={pan}>
        <View style={[styles.scratchCard, { width, height }]}>
          <Animated.View style={[styles.contentLayer]}>
            {content}
          </Animated.View>

          {/* Scratch Layer */}
          {!isRevealed && (
            <View style={styles.scratchLayer}>
              <Canvas style={[styles.canvas, { width, height }]} ref={canvasRef}>
                <Path
                  path={Skia.Path.Make().addRect(Skia.XYWHRect(0, 0, width, height))}
                  style="fill"
                  color={scratchColor}
                />

                {/* Completed paths - these create transparent holes */}
                {paths.map((path, index) => (
                  <Path
                    key={`completed-${index}`}
                    path={path}
                    style="fill"
                    color="transparent"
                    blendMode="clear"
                    strokeWidth={pathWidth}
                  />
                ))}

                {/* Current path being drawn */}
                {currentPath && (
                  <Path
                    key="current"
                    path={currentPath}
                    style="fill"
                    color="transparent"
                    blendMode="clear"
                    strokeWidth={pathWidth}
                  />
                )}
              </Canvas>

              {/* Pattern overlay (if provided) */}
              {scratchPattern && (
                <Image
                  source={{ uri: scratchPattern }}
                  style={[styles.overlay, { width, height }]}
                  resizeMode="cover"
                />
              )}
            </View>
          )}

          {/* Progress Indicator */}
          {/* {!isRevealed && (
            <View style={styles.progressContainer}>
              <Text style={styles.progressText}>
                {Math.round(scratchedPercentage * 100)}% scratched
              </Text>
            </View>
          )} */}
        </View>
      </GestureDetector>

      {/* Reset Button */}
      {/* {showResetButton && isRevealed && (
        <TouchableOpacity
          style={styles.resetButton}
          onPress={resetScratchCard}
          disabled={disabled}
        >
          <Text style={styles.resetButtonText}>{resetButtonText}</Text>
        </TouchableOpacity>
      )} */}
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scratchCard: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 4,
  },
  contentLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  scratchLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 2,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  canvas: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 2,
  },
  progressContainer: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 3,
  },
  progressText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  resetButton: {
    marginTop: 12,
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ScratchCard;
