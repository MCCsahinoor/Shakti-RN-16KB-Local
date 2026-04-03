import React from 'react';
import {View, Text, TouchableOpacity, Linking, StyleSheet} from 'react-native';
import {Colors, Fonts} from '../../../../theme/theme';
import SectionHeader from './SectionHeader';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {RecordingItem} from '../../../../../domain/entities/ShopMeet/Recording.entities';

interface RecordingsSectionProps {
  recordingList: RecordingItem[];
  isOpen: boolean;
  onToggle: (id: string) => void;
}

const RecordingsSection: React.FC<RecordingsSectionProps> = ({
  recordingList,
  isOpen,
  onToggle,
}) => {
  return (
    <View style={styles.cardContainer}>
      <SectionHeader
        title="Recordings"
        id="5"
        iconName="microphone"
        isOpen={isOpen}
        onPress={onToggle}
      />
      {isOpen && (
        <View style={styles.accordionBody}>
          {recordingList.length === 0 ? (
            <Text style={styles.noDataText}>No records found.</Text>
          ) : (
            <View>
              {recordingList.map((r: any, idx: number) => (
                <View key={idx} style={styles.tableRow}>
                  <Text style={[styles.tableCell, {flex: 3}]}>
                    RECORDING {idx + 1}
                  </Text>
                  <TouchableOpacity
                    style={[
                      styles.tableCell,
                      {flex: 5, alignItems: 'flex-end'},
                    ]}
                    onPress={() => {
                      if (r?.mr_recording_file) {
                        Linking.openURL(r.mr_recording_file).catch(() => {});
                      }
                    }}>
                    <View style={styles.playButton}>
                      <Icon name="play" color={Colors.full_white} size={12} />
                      <Text style={styles.playButtonText}>Play</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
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
  noDataText: {
    fontSize: 12,
    color: Colors.RedColor,
    textAlign: 'left',
    lineHeight: 18,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.color_light_gray,
  },
  tableCell: {
    fontSize: 12,
    color: Colors.textColor,
    paddingHorizontal: 8,
    textAlign: 'left',
    lineHeight: 18,
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_shades_bg_5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  playButtonText: {
    color: Colors.full_white,
    fontSize: 12,
    marginLeft: 6,
    lineHeight: 16,
  },
});

export default RecordingsSection;
