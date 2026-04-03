import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Colors, Fonts} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import CustomButtons from '../../../../components/AllInputs/CustomButtons';

interface ContractorCardProps {
  item: {
    m_project_name: string;
    pap_org_name: string;
    mp_acceptace_status: string;
  };
  onPressYes?: () => void;
  onPressNo?: () => void;
}

const ContractorTermCard: React.FC<ContractorCardProps> = ({
  item,
  onPressYes,
  onPressNo,
}) => {
  const getBadgeColor = (status: string): string => {
    switch (status?.toUpperCase()) {
      case 'APPROVED':
        return Colors.GreenColor;
      case 'PENDING':
        return Colors.yellowColor;
      case 'REJECTED':
        return Colors.RedColor;
      default:
        return Colors.color_gray;
    }
  };

  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.cardShadow}>
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={styles.gradientContainer}>
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <FontAwesome6
                name="store"
                size={18}
                color={Colors.full_white}
                style={styles.headerIcon}
              />
              <Text style={styles.name}>{item.m_project_name}</Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                {backgroundColor: getBadgeColor(item.mp_acceptace_status)},
              ]}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>{item.mp_acceptace_status}</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.infoRow}>
            <Text
              style={{
                backgroundColor: Colors.primary_shades_bg_1,
                padding: 8,
                borderRadius: 20,
                marginRight: 4,
              }}>
              <FontAwesome6
                name="user"
                size={12}
                color={Colors.full_white}
                style={styles.icon}
              />
            </Text>
            <Text style={styles.label}>{item.pap_org_name}</Text>
          </View>
          <View style={styles.agreementBox}>
            <View style={{display: 'flex', flexDirection: 'row'}}>
              <FontAwesome6
                name="circle-check"
                size={16}
                color={Colors.GreenColor}
                style={styles.icon}
              />
              <Text style={styles.agreementText}>
                I agree to supply to this project and I take the payment
                responsibility for supplies to concerned contractor/builder
              </Text>
            </View>
          </View>
        </View>
        {item.mp_acceptace_status.toUpperCase() == 'PENDING' && (
          <View style={styles.buttonRow}>
            <View style={styles.buttonWrapper}>
              <CustomButtons
                title="Yes"
                onPress={onPressYes ?? (() => {})}
                isAPICall={false}
                disabled={false}
                radius={6}
                fontSize={14}
                paddingVertical={10}
                type="Raised"
                bgColor={Colors.GreenColor}
                fontFamily={Fonts.PoppinsMedium}
                paddingHorizontal={5}
              />
            </View>
            <View style={styles.buttonWrapper}>
              <CustomButtons
                title="No"
                onPress={onPressNo ?? (() => {})}
                isAPICall={false}
                disabled={false}
                radius={6}
                fontSize={14}
                paddingVertical={10}
                type="Raised"
                bgColor={Colors.RedColor}
                fontFamily={Fonts.PoppinsMedium}
                paddingHorizontal={5}
              />
            </View>
          </View>
        )}
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 5,
    paddingVertical: 5,
  },
  cardShadow: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    borderRadius: 10,
  },
  gradientContainer: {
    borderRadius: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  headerIcon: {
    marginRight: 10,
  },
  headerText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: Colors.full_white,
    flex: 1,
  },
  content: {
    padding: 14,
    backgroundColor: Colors.full_white,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    marginRight: 4,
  },
  iconStatus: {
    marginBottom: -2,
    marginRight: 4,
  },
  label: {
    fontWeight: '600',
    fontSize: 12,
    color: Colors.color_dark_gray,
    marginRight: 4,
    lineHeight: 20,
  },
  value: {
    fontSize: 12,
    color: Colors.textColor,
    flexShrink: 1,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  agreementBox: {
    //borderWidth: 1,
    //borderColor: Colors.primary_shades_bg_5,
    borderRadius: 6,
    padding: 8,
    marginVertical: 12,
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 14,
  },
  agreementText: {
    fontSize: 11,
    color: Colors.color_dark_gray,
    lineHeight: 14,
    fontFamily: Fonts.PoppinsMedium,
    //textAlign: 'justify',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    gap: 5,
  },
  buttonWrapper: {
    width: 160,
    height: 40,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  name: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.full_white,
    flex: 1,
    fontFamily: Fonts.PoppinsMedium,
  },

  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary_tints_bg_10,
    marginRight: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.primary_tints_bg_10,
    textTransform: 'uppercase',
    fontFamily: Fonts.PoppinsMedium,
  },
});

export default ContractorTermCard;
