import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface DetailsIconProps {
    color?: string;
    size?: number;
}

export const DetailsIcon: React.FC<DetailsIconProps> = ({
    color = 'white',
    size = 16
}) => {
    const height = size + 1; // Maintain original aspect ratio

    return (
        <Svg width={size} height={height} viewBox="0 0 16 17" fill="none">
            <Path
                d={`M11.2762 8.63156L5.55347 8.63156M11.2762 8.63156C11.2762 8.11043 9.84958 7.1368 9.48784 6.771M11.2762 8.63156C11.2762 9.15269 9.84958 10.1263 9.48784 10.4921`}
                stroke={color}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Path
                d={`M1.61914 8.63154C1.61914 5.29865 1.61914 3.6322 2.61435 2.5968C3.60956 1.5614 5.21133 1.5614 8.41487 1.5614C11.6184 1.5614 13.2202 1.5614 14.2154 2.5968C15.2106 3.6322 15.2106 5.29865 15.2106 8.63154C15.2106 11.9644 15.2106 13.6309 14.2154 14.6663C13.2202 15.7017 11.6184 15.7017 8.41487 15.7017C5.21133 15.7017 3.60956 15.7017 2.61435 14.6663C1.61914 13.6309 1.61914 11.9644 1.61914 8.63154Z`}
                stroke={color}
                strokeWidth="1.4"
            />
        </Svg>
    );
};
