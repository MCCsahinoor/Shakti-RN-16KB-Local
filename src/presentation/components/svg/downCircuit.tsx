import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface DetailsIconProps {
    color?: string;
    size?: number;
    width?: number;
    height?: number;
}

export const DownCircuit: React.FC<DetailsIconProps> = ({
    color = 'white',
    size = 16,
    width = 26,
    height = 15
}) => {
    return (

        <Svg width={width} height={height} viewBox="0 0 26 15" fill="none">
            <Path d="M17.7147 14.9068L20.5744 12.0621L14.4805 5.99997L9.48545 10.9689L0.232178 1.75154L1.99292 0L9.48545 7.45338L14.4805 2.48446L22.3476 10.2981L25.2073 7.45338V14.9068H17.7147Z" fill="#F93C65" />
        </Svg>

    );
};