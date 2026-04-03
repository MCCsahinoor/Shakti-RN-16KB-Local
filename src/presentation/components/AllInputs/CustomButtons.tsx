import React from 'react';
import Buttons from 'react-native-cosmos-button';
import {Colors} from '../../theme/theme';
import {Fonts} from '../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';

interface ButtonProps {
  title: string;
  onPress: () => void;
  isAPICall: boolean;
  disabled: boolean;
  radius: number;
  fontSize: number;
  paddingVertical: number;
  paddingHorizontal: number;
  type: 'Raised' | 'Stroked' | 'Flat';
  bgColor: string;
  fontFamily?: string;
  iconName?: string;
  iconFamily?: string;
  iconPosition?: 'left' | 'right';
  gradientColors?: string[];
  gradientStart?: {x: number; y: number};
  gradientEnd?: {x: number; y: number};
  gradientAngle?: number;
  useGradient?: boolean;
}

const CustomButton: React.FC<ButtonProps> = ({
  title,
  onPress,
  isAPICall,
  disabled,
  radius,
  fontSize,
  paddingVertical,
  paddingHorizontal,
  type,
  bgColor,
  fontFamily,
  iconName,
  iconFamily,
  iconPosition,
  gradientColors,
  gradientStart,
  gradientEnd,
  gradientAngle,
  useGradient = false,
}) => {
  const buttonComponent = (
    <Buttons
      title={title}
      onPress={onPress}
      type={type}
      paddingVertical={paddingVertical}
      paddingHorizontal={paddingHorizontal}
      fontSize={fontSize}
      isAPICall={isAPICall}
      disabled={isAPICall || disabled}
      bgColor={useGradient ? 'transparent' : bgColor}
      fontFamily={fontFamily ?? Fonts.RobotoBold}
      radius={radius}
      iconName={iconName}
      iconFamily={iconFamily as any}
      iconPosition={iconPosition}
    />
  );

  if (useGradient && gradientColors && gradientColors.length > 0) {
    return (
      <LinearGradient
        colors={gradientColors}
        start={gradientStart}
        end={gradientEnd}
        useAngle={!!gradientAngle}
        angle={gradientAngle}
        style={{borderRadius: radius}}>
        {buttonComponent}
      </LinearGradient>
    );
  }

  return buttonComponent;
};

export default CustomButton;
