import React from 'react';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../../theme/theme';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import CustomCards from '../../../../components/CustomCards';

interface DealerInfoGradientCardProps {
  dealerName: string;
  children?: React.ReactNode;
  style?: any;
}

const DealerInfoGradientCard: React.FC<DealerInfoGradientCardProps> = ({
  dealerName,
  children,
  style,
}) => {
  return (
    <CustomCards>
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={[
          {

            borderRadius: 5,
          },
          style,
        ]}>
        <View
          pointerEvents="none"
          style={{
            zIndex: 0,
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            overflow: 'hidden',
          }}>
          <View
            style={{
              position: 'absolute',
              top: -20,
              right: -20,
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: Colors.full_white + '15',
            }}
          />
          <View
            style={{
              position: 'absolute',
              bottom: -25,
              left: -25,
              width: 90,
              height: 90,
              borderRadius: 45,
              backgroundColor: Colors.full_white + '10',
            }}
          />
          <View
            style={{
              position: 'absolute',
              top: '50%',
              right: '20%',
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: Colors.full_white + '12',
            }}
          />
        </View>
        <View style={{
          flexDirection: 'row', alignItems: 'center', zIndex: 1, paddingTop: 10,
          paddingBottom: 10,
          paddingHorizontal: 16,
        }}>
          <View style={{ marginRight: 10 }}>
            <View
              style={{
                width: 35,
                height: 35,
                borderRadius: 16,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: Colors.full_white + '20',
              }}>
              <FontAwesome5 name="store" size={16} color={Colors.full_white} />
            </View>
          </View>
          <View
            style={{
              flex: 1,
              flexDirection: 'column',
              justifyContent: 'center',
            }}>
            <Text
              style={{
                color: Colors.full_white,
                fontSize: 12,
                fontFamily: Fonts.PoppinsSemiBold,
                letterSpacing: 0.2,
                textShadowColor: Colors.primary_shades_bg_5,
                textShadowOffset: { width: 0, height: 1 },
                textShadowRadius: 2,
                lineHeight: 18,
              }}>
              {dealerName}
            </Text>
          </View>
        </View>
        {children}
      </LinearGradient>
    </CustomCards>
  );
};

export default DealerInfoGradientCard;
