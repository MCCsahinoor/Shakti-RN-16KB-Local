import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface DetailsIconProps {
    color?: string;
    size?: number;
    width?: number;
    height?: number;
}

export const UpperCircuit: React.FC<DetailsIconProps> = ({
    color = 'white',
    size = 16,
    width = 23,
    height = 14
}) => {
    return (
        <Svg width={width} height={height} viewBox="0 0 23 14" fill="none">
            <Path d="M16.1 0L18.7335 2.67167L13.1215 8.365L8.5215 3.69833L0 12.355L1.6215 14L8.5215 7L13.1215 11.6667L20.3665 4.32833L23 7V0H16.1Z" fill="#00B69B" />
        </Svg>
    );
};