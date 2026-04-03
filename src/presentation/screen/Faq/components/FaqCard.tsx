import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  LayoutAnimation,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors, Fonts } from '../../../theme/theme';

interface FAQCardProps {
  id: string;
  title: string;
  description: string;
  expanded: boolean;
  onToggle: (id: string) => void;
}

const FAQCard: React.FC<FAQCardProps> = ({
  id,
  title,
  description,
  expanded,
  onToggle,
}) => {
  // const [expanded, setExpanded] = useState(false);

  // const toggleExpand = () => {
  //   LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  //   setExpanded(!expanded);
  // };

  return (
    <View style={[styles.card, expanded && styles.expandedCard]}>
      <TouchableOpacity style={styles.header} onPress={() => onToggle(id)}>
        <Text style={styles.title}>{title}</Text>
        <Icon
          name={expanded ? 'remove-circle-outline' : 'add-circle-outline'}
          size={24}
          color="#24407F"
        />
      </TouchableOpacity>
      {expanded && <Text style={styles.description}>{description}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    marginBottom: 0,
    elevation: 3,
    marginTop: 10,
    marginLeft: 9,
    marginRight: 10,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary_shades_bg_5,
  },
  expandedCard: {
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 13,
    color: Colors.primary_shades_bg_3,
    fontFamily: Fonts.PoppinsMedium,
    flex: 1,
  },
  description: {
    marginTop: 12,
    fontSize: 12,
    color: '#333',
    lineHeight: 20,
    fontFamily: Fonts.PoppinsRegular,
  },
});

export default FAQCard;
