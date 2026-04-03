import React, {useEffect, useRef, useState} from 'react';
import {View, Text, StyleSheet, Pressable, Animated} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors, Fonts} from '../../theme/theme';
import {DetailsIcon} from '../svg/details';
import CustomSwitchBox from '../AllInputs/CustomSwitchBox';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  directionUrl?: boolean;
  navigation?: any;
  allowSwitch?: boolean;
  onSwitchChange?: (value: string) => void;
  goDetailsScreen?: () => void;
  requiredStar?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  directionUrl,
  navigation,
  allowSwitch = false,
  onSwitchChange,
  goDetailsScreen,
  requiredStar = false,
}) => {
  const slideAnim = useRef(new Animated.Value(0)).current;
  const [selectedSwitchValue, setSelectedSwitchValue] = useState('primary');

  useEffect(() => {
    // Start the sliding border animation loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(slideAnim, {
          toValue: 350,
          duration: 5000,
          useNativeDriver: false,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 5000,
          useNativeDriver: false,
        }),
      ]),
    ).start();
  }, [slideAnim]);

  return (
    <View style={{paddingVertical: 10, marginTop: 15}}>
      <View style={[styles.container]}>
        <LinearGradient
          colors={['#D4E1FE', '#EFF3FC']}
          style={{width: '100%'}}
          useAngle={true}
          angle={90}>
          <Animated.View
            style={[
              {transform: [{rotate: '15deg'}]},
              styles.animatedBorder,
              {left: slideAnim},
            ]}
          />
          <View style={styles.titleContainer}>
            <View style={{zIndex: 100}}>
              <Text style={styles.title}>
                {title}
                {requiredStar && <Text style={styles.requiredStar}>*</Text>}
              </Text>
              {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            </View>
            {directionUrl && (
              <Pressable
                onPress={() => goDetailsScreen?.()}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  alignContent: 'center',
                  gap: 5,
                  zIndex: 100,
                }}>
                <Text
                  style={{
                    color: Colors.primary_shades_bg,
                    fontSize: 13,
                    fontFamily: Fonts.PoppinsRegular,
                    marginBottom: -4,
                  }}>
                  Details
                </Text>
                <DetailsIcon color={Colors.primary_shades_bg} />
              </Pressable>
            )}

            {allowSwitch && (
              <View style={{width: '50%', zIndex: 100}}>
                <CustomSwitchBox
                  defaultTrue={false}
                  onPress={value => {
                    setSelectedSwitchValue(value);
                    onSwitchChange?.(value);
                  }}
                  boxheight={28}
                  fontSize={12}
                  disabled={false}
                  options={[
                    {title: 'Primary', value: 'primary'},
                    {title: 'Secondary', value: 'secondary'},
                  ]}
                  selectedValue={selectedSwitchValue}
                />
              </View>
            )}
          </View>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    position: 'relative',
  },
  title: {
    fontSize: 15,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_5,
  },
  subtitle: {
    fontSize: 10,
    color: '#666',
    marginTop: 0,
  },
  titleContainer: {
    padding: 15,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  animatedBorder: {
    position: 'absolute',
    width: 50,
    height: 100,
    backgroundColor: Colors.full_white,
    opacity: 0.3,
    zIndex: 5,
    top: -10,
  },
  requiredStar: {
    color: Colors.RedColor,
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    marginLeft: 5,
  },
});

export default SectionHeader;
