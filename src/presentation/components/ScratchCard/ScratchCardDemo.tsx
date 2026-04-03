import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Alert,
    TouchableOpacity,
} from 'react-native';
import ScratchCard from './ScratchCard';

const ScratchCardDemo: React.FC = () => {
    const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set());

    const handleScratchComplete = (cardId: number) => {
        setRevealedCards(prev => new Set([...prev, cardId]));
        Alert.alert('Congratulations!', 'You revealed the content!');
    };

    const resetCard = (cardId: number) => {
        setRevealedCards(prev => {
            const newSet = new Set(prev);
            newSet.delete(cardId);
            return newSet;
        });
    };

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>Scratch Card Demo</Text>

            {/* Basic Scratch Card */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Basic Scratch Card</Text>
                <ScratchCard
                    width={300}
                    height={150}
                    content={
                        <View style={styles.content}>
                            <Text style={styles.contentTitle}>🎉 Congratulations!</Text>
                            <Text style={styles.contentText}>You won a prize!</Text>
                        </View>
                    }
                    scratchColor="#FFD700"
                    onScratchComplete={() => handleScratchComplete(1)}
                />
            </View>

            {/* Scratch Card with Pattern */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Scratch Card with Pattern</Text>
                <ScratchCard
                    width={300}
                    height={150}
                    content={
                        <View style={styles.content}>
                            <Text style={styles.contentTitle}>💰 $50 Gift Card</Text>
                            <Text style={styles.contentText}>Redeem at any store</Text>
                        </View>
                    }
                    scratchPattern="https://example.com/pattern.jpg"
                    scratchThreshold={0.5}
                    onScratchComplete={() => handleScratchComplete(2)}
                />
            </View>

            {/* Custom Threshold Scratch Card */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>High Threshold (70%)</Text>
                <ScratchCard
                    width={300}
                    height={150}
                    content={
                        <View style={styles.content}>
                            <Text style={styles.contentTitle}>🏆 Grand Prize!</Text>
                            <Text style={styles.contentText}>You need to scratch more!</Text>
                        </View>
                    }
                    scratchColor="#FF6B6B"
                    scratchThreshold={0.7}
                    onScratchComplete={() => handleScratchComplete(3)}
                />
            </View>

            {/* Disabled Scratch Card */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Disabled Scratch Card</Text>
                <ScratchCard
                    width={300}
                    height={150}
                    content={
                        <View style={styles.content}>
                            <Text style={styles.contentTitle}>🔒 Locked</Text>
                            <Text style={styles.contentText}>This card is disabled</Text>
                        </View>
                    }
                    scratchColor="#999999"
                    disabled={true}
                />
            </View>

            {/* Custom Reset Button */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Custom Reset Button</Text>
                <ScratchCard
                    width={300}
                    height={150}
                    content={
                        <View style={styles.content}>
                            <Text style={styles.contentTitle}>🎁 Special Offer</Text>
                            <Text style={styles.contentText}>20% off your next purchase</Text>
                        </View>
                    }
                    scratchColor="#4ECDC4"
                    resetButtonText="Scratch Again"
                    onScratchComplete={() => handleScratchComplete(4)}
                />
            </View>

            {/* Revealed Cards Summary */}
            {revealedCards.size > 0 && (
                <View style={styles.summarySection}>
                    <Text style={styles.summaryTitle}>Revealed Cards: {revealedCards.size}</Text>
                    <TouchableOpacity
                        style={styles.resetAllButton}
                        onPress={() => setRevealedCards(new Set())}
                    >
                        <Text style={styles.resetAllButtonText}>Reset All Cards</Text>
                    </TouchableOpacity>
                </View>
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#333',
    },
    section: {
        marginBottom: 30,
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 15,
        color: '#555',
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
    },
    contentTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    contentText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
    },
    summarySection: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 12,
        marginTop: 20,
        alignItems: 'center',
    },
    summaryTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 15,
    },
    resetAllButton: {
        backgroundColor: '#FF4757',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
    },
    resetAllButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default ScratchCardDemo; 