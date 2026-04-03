import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Colors } from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ActivityIndicator } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export type FeedbackListItemModel = {
  id: string;
  title: string;
  date: string;
  pdfLink?: string;
  otherFeedback?: string;
  dealerName?: string;
};

type Props = {
  item: FeedbackListItemModel;
  onDownload?: (item: FeedbackListItemModel) => void;
  onNavigate?: (item: FeedbackListItemModel) => void;
  isDownloading?: boolean;
};

const FeedbackListItem: React.FC<Props> = ({
  item,
  onDownload = () => { },
  onNavigate = () => { },
  isDownloading = false,
}) => {
  return (
    <View style={styles.wrapper}>
      <CustomCards>
        <View style={styles.cardContent}>
          <View style={styles.textBlock}>
            {/* <Text style={styles.itemTitle} numberOfLines={1} ellipsizeMode="tail">
              {item.title}
            </Text> */}
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Feedback ID: {item.id}</Text>
            </View>
            {/* <Text style={styles.dateText}>Submitted on {item.date}</Text> */}
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => !isDownloading && onDownload(item)}
              disabled={isDownloading}>
              {isDownloading ? (
                <ActivityIndicator size="small" color={Colors.textColor} />
              ) : (
                <Icon name="download" size={20} color={Colors.textColor} />
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.iconButton, styles.arrowButton]}
              onPress={() => onNavigate(item)}>
              <Ionicons name="arrow-redo-outline" size={18} color={Colors.primary_shades_bg_9} />
            </TouchableOpacity>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
  },
  textBlock: {
    flex: 1,
    marginRight: 12,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textColor,
    marginBottom: 6,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.full_white,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    marginBottom: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.color_dark_gray,
    letterSpacing: 0.2,
  },
  dateText: {
    fontSize: 12,
    color: Colors.color_medium_gray,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: Colors.full_white,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
  },
  arrowButton: {
    paddingHorizontal: 2,
  },
});

export default FeedbackListItem;
