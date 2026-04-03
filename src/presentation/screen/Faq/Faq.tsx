import {
  LayoutAnimation,
  ScrollView,
  View,
} from 'react-native';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import { StyleSheet } from 'react-native';
import { Colors } from '../../theme/theme';
import FAQCard from './components/FaqCard';
import { useState } from 'react';

const FaqPage = ({ navigation }: any) => {
  const faqData = [
    {
      id: '1',
      title: 'How can I track my sales performance?',
      description: 'Go to the Sales section to view daily, weekly, and monthly sales reports.',
    },
    {
      id: '2',
      title: 'What is E-Val?',
      description: 'E-Val is a digital evaluation tool to track business performance metrics with Berger.',
    },
    {
      id: '3',
      title: 'What is Account Reconciliation?',
      description: 'It helps you match your financial records with Berger’s statements.',
    },
  ];

  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(prevId => (prevId === id ? null : id));
  };

  return (
    <View style={styles.container}>
      <CustomInnerPageHeader navigation={navigation} headerTitle={'FAQ'} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {faqData.map(item => (
          <FAQCard
            key={item.id}
            id={item.id}
            title={item.title}
            description={item.description}
            expanded={expandedId === item.id}
            onToggle={handleToggle}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  scrollContent: {
    padding: 10,
    paddingBottom: 20,
  },
});

export default FaqPage;
