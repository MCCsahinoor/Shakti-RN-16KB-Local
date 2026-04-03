import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface DetailsIconProps {
    color?: string;
    size?: number;
}

export const Check: React.FC<DetailsIconProps> = ({
    color = 'white',
    size = 16
}) => {
    const height = size + 1; // Maintain original aspect ratio

    return (

        <Svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <Path d="M6.30636 9.0083H5.51469C2.8948 9.0083 2.34802 9.55508 2.34802 12.175V14.55C2.34802 17.1699 2.8948 17.7166 5.51469 17.7166H15.0147C17.6346 17.7166 18.1814 17.1699 18.1814 14.55V12.175C18.1814 10.4245 17.9373 9.59953 16.9939 9.24474" stroke="#0D3D65" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <Path d="M10.2646 14.5499L15.0146 14.5499" stroke="#0D3D65" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <Path d="M14.4164 2.78019C14.7704 2.39613 14.9474 2.2041 15.1354 2.09209C15.5892 1.82182 16.148 1.81342 16.6093 2.06992C16.8005 2.17623 16.9829 2.36285 17.3478 2.73609C17.7126 3.10934 17.8951 3.29596 17.999 3.49156C18.2497 3.96354 18.2415 4.53516 17.9773 4.99938C17.8678 5.19178 17.6801 5.37283 17.3047 5.73494L12.8379 10.0434C11.6545 11.1848 10.9216 11.4215 9.28245 11.3786C8.98488 11.3708 8.83609 11.3669 8.7496 11.2686C8.66311 11.1703 8.67492 11.0185 8.69853 10.715C8.8074 9.31557 9.05397 8.59851 10.0064 7.56514L14.4164 2.78019Z" stroke="#0D3D65" stroke-width="1.5" stroke-linejoin="round" />
        </Svg>

    );
};
