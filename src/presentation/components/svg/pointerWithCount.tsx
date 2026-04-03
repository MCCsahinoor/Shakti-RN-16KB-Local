import React from 'react';
import Svg, { Circle, Text } from 'react-native-svg';

const PointerWithCount = ({ size = 100, text = '0', color = '#000000' }) => {
    return (
        <Svg width={size} height={size} viewBox="0 0 100 100">
            {/* Black background */}
            <Circle cx="50" cy="50" r="50" fill={color} />
            
            {/* White circle */}
            <Circle cx="50" cy="50" r="35" fill="#FFFFFF" />
            
            {/* Black text "1" */}
            <Text
                x="50"
                y="60"
                fontSize="40"
                fontWeight="bold"
                textAnchor="middle"
                fill="#000000"
                fontFamily="Arial, sans-serif"
            >
                {text}
            </Text>
        </Svg>
    );
};

export default PointerWithCount;
