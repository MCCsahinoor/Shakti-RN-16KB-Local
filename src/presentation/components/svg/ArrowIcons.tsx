import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface ArrowIconProps {
    size?: number;
    color?: string;
    direction?: 'up' | 'down' | 'left' | 'right';
}

const ArrowIcon: React.FC<ArrowIconProps> = ({ 
    size = 24, 
    color = '#000000', 
    direction = 'right'
}) => {
    const getPath = () => {
        switch (direction) {
            case 'up':
                return "M12 19V5M5 12l7-7 7 7";
            case 'down':
                return "M12 5v14M19 12l-7 7-7-7";
            case 'left':
                return "M19 12H5M12 19l-7-7 7-7";
            case 'right':
            default:
                return "M5 12h14M12 5l7 7-7 7";
        }
    };

    return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path
                d={getPath()}
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    );
};

// Chevron variants
interface ChevronIconProps {
    size?: number;
    color?: string;
    direction?: 'up' | 'down' | 'left' | 'right';
}

const ChevronIcon: React.FC<ChevronIconProps> = ({ 
    size = 24, 
    color = '#000000', 
    direction = 'right'
}) => {
    const getPath = () => {
        switch (direction) {
            case 'up':
                return "M18 15l-6-6-6 6";
            case 'down':
                return "M6 9l6 6 6-6";
            case 'left':
                return "M15 18l-6-6 6-6";
            case 'right':
            default:
                return "M9 18l6-6-6-6";
        }
    };

    return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path
                d={getPath()}
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    );
};

export { ArrowIcon, ChevronIcon };
