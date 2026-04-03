// utils/fontUtils.ts
import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const BASE_WIDTH = 375; // Reference width (iPhone 6/7/8)

const scale = SCREEN_WIDTH / BASE_WIDTH;

export const normalizeFont = (size: number): number => {
    const newSize = size * scale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};
