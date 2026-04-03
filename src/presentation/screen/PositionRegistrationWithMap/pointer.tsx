import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

const LocationMarker = ({ size = 100, color = '#007bff' }) => {
    return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill={color} />
            <Circle cx="12" cy="9" r="3" fill="white" />
        </Svg>
    );
};

export default LocationMarker;
