import React from 'react';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import CustomCards from '../../../../components/CustomCards';
import { Colors, Fonts } from '../../../../theme/theme';

interface DealerInfoCardProps {
  dealerName: string;
  orderId?: string;
}

const DealerInfoCard: React.FC<DealerInfoCardProps> = ({
  dealerName,
  orderId,
}) => {
  return (
    <CustomCards>
      <LinearGradient
        colors={[
          Colors.primary_shades_bg_1,
          Colors.primary_shades_bg_3,
          Colors.primary_shades_bg_5,
        ]}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderRadius: 8,
          position: 'relative',
        }}>
        <View
          style={{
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
              backgroundColor: Colors.full_white + '20',
            }}
          />
          <View
            style={{
              position: 'absolute',
              bottom: -30,
              left: -30,
              width: 100,
              height: 100,
              borderRadius: 50,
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
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            flex: 1,
            zIndex: 2,
            paddingVertical: 10,
            paddingHorizontal: 10,
          }}>
          <FontAwesome5
            name="store"
            size={18}
            color={Colors.full_white}
            style={{ marginRight: 14 }}
          />
          <View
            style={{
              flex: 1,
              flexDirection: 'column',
              justifyContent: 'center',
            }}>
            <Text
              style={{
                fontSize: 12,
                color: Colors.full_white,
                fontFamily: Fonts.PoppinsBold,
                marginBottom: 2,
                textTransform: 'uppercase',
                lineHeight: 20,
              }}
              numberOfLines={1}>
              {dealerName?.toUpperCase() || ''}
            </Text>
            {orderId && (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}>
                <Text
                  style={{
                    fontSize: 10,
                    color: Colors.full_white,
                    fontFamily: Fonts.PoppinsMedium,
                    opacity: 0.8,
                  }}>
                  Order ID:
                </Text>
                <Text
                  style={{
                    fontSize: 10,
                    color: Colors.full_white,
                    fontFamily: Fonts.PoppinsBold,
                    marginRight: 8,
                    marginLeft: 4,
                  }}>
                  {orderId}
                </Text>
              </View>
            )}
          </View>
        </View>
      </LinearGradient>
    </CustomCards>
  );
};

export default DealerInfoCard;
