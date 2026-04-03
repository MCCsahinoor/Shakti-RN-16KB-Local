import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Icon from 'react-native-vector-icons/Ionicons';
import { GetIdeaLeadListData, GetIdeaLeadListDataProps } from '../../../../../domain/entities/IdeaLeads/GetIdeaLeadListData';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import CustomButtons from '../../../../components/AllInputs/CustomButtons';

interface IdeaLeadCardProps {
  item: GetIdeaLeadListData;
  onPressMR?: (item: GetIdeaLeadListData) => void;
}

const IdeaLeadCard: React.FC<IdeaLeadCardProps> = ({ item, onPressMR }) => {
  const getBadgeColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'COMPLETED':
      case 'WON':
        return Colors.GreenColor;
      case 'LOST':
      case 'REJECTED':
        return Colors.RedColor;
      case 'WIP':
        return Colors.yellowColor;
      case 'NEW':
        return Colors.color_amber;
      default:
        return Colors.full_white;
    }
  };

  return (
    <View style={{ padding: 10 }}>
      <CustomCards>
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientContainer}
        >
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <FontAwesome5 name="building" size={18} color={Colors.full_white} style={styles.headerIcon} />
              <Text style={styles.name}>{item.LeadId}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getBadgeColor(item.LeadStatus) }]}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>{item.LeadStatus}</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.singleLine}>
            <Icon name="business-outline" size={16} color={Colors.primary_shades_bg_7} style={styles.icon} />
            <Text style={styles.label}>Name:</Text>
            <Text style={styles.value}>{item.ContactName}</Text>
          </View>
          <View style={styles.singleLine}>
            <Icon name="call-outline" size={16} color={Colors.primary_shades_bg_7} style={styles.icon} />
            <Text style={styles.label}>Phone:</Text>
            <Text style={styles.value}>{item.ContactNo}</Text>
          </View>
          <View style={styles.singleLine}>
            <Icon name="calendar-outline" size={16} color={Colors.primary_shades_bg_7} style={styles.icon} />
            <Text style={styles.label}>Project Date:</Text>
            <Text style={styles.value}>{item.LeadDate}</Text>
          </View>
          <View style={styles.singleLineColumn}>
            <View style={styles.labelRow}>
              <Icon name="location-outline" size={16} color={Colors.primary_shades_bg_7} style={styles.icon} />
              <Text style={styles.label}>Address:</Text>
              <Text style={styles.value} numberOfLines={1} ellipsizeMode="middle">{item.ContactAddr}</Text>
            </View>
          </View>
        </View>

        {onPressMR && (
          <View style={styles.actionButtonsContainer}>
            <View style={styles.buttonWrapper}>
              <View style={styles.buttonContainer}>
                <CustomButtons
                  title="MR"
                  onPress={() => onPressMR(item)}
                  isAPICall={false}
                  disabled={false}
                  radius={6}
                  fontSize={12}
                  paddingVertical={8}
                  paddingHorizontal={22}
                  type="Raised"
                  bgColor={Colors.primary_shades_bg_3}
                  fontFamily={Fonts.PoppinsMedium}
                />
              </View>
            </View>
          </View>
        )}

      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    borderRadius: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerIcon: {
    marginRight: 12,
    opacity: 0.85,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.full_white,
    flex: 1,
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
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  content: {
    padding: 8,
  },
  singleLine: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  icon: {
    marginRight: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.color_dark_gray,
    marginRight: 4,
  },
  value: {
    fontSize: 12,
    color: Colors.textColor,
    flexShrink: 1,
    lineHeight: 19,
    fontFamily: Fonts.PoppinsRegular,
  },
  singleLineColumn: {
    flexDirection: 'column',
    marginBottom: 8,
  },
  labelRow: {
    flexDirection: 'row',
  },
  actionButtonsContainer: {
    marginTop: 0,
  },
  buttonWrapper: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  buttonContainer: {
    flex: 1,
  },
});

export default IdeaLeadCard;
