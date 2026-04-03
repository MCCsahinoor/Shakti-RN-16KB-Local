import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors} from '../../../../theme/theme';
import SectionHeader from './SectionHeader';
import {PrimaryInfoItem} from '../../../../../domain/entities/ShopMeet/PrimaryInfo.entities';

interface MomSectionProps {
  primaryInfo: PrimaryInfoItem | null;
  isOpen: boolean;
  onToggle: (id: string) => void;
}

const MomSection: React.FC<MomSectionProps> = ({
  primaryInfo,
  isOpen,
  onToggle,
}) => {
  return (
    <View style={styles.cardContainer}>
      <SectionHeader
        title="MOM Details"
        id="mom"
        iconName="clipboard-list"
        isOpen={isOpen}
        onPress={onToggle}
      />
      {isOpen && (
        <View style={styles.accordionBody}>
          {primaryInfo?.MmMom ? (
            <Text style={styles.bodyText}>{primaryInfo?.MmMom}</Text>
          ) : (
            <Text style={styles.noDataText}>No records found.</Text>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 6,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.13,
    shadowRadius: 12,
    borderWidth: 0,
  },
  accordionBody: {
    backgroundColor: Colors.full_white,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  bodyText: {
    fontSize: 12,
    color: Colors.textColor,
    textAlign: 'left',
    lineHeight: 18,
  },
  noDataText: {
    fontSize: 12,
    color: Colors.RedColor,
    textAlign: 'left',
    lineHeight: 18,
  },
});

export default MomSection;
