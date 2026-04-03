import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Alert,
} from 'react-native';
import ScratchCard from './ScratchCard';

const ScratchCardExample: React.FC = () => {
    const [revealedCount, setRevealedCount] = useState(0);

    const handleScratchComplete = () => {
        setRevealedCount(prev => prev + 1);
        Alert.alert(
            '🎉 Congratulations!',
            'You revealed the content!',
            [{ text: 'OK' }]
        );
    };

    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.title}>Scratch Card Examples</Text>

                <View style={styles.statsContainer}>
                    <Text style={styles.statsText}>
                        Cards Revealed: {revealedCount}
                    </Text>
                </View>

                {/* Example 1: Basic Scratch Card */}
                <View style={styles.exampleSection}>
                    <Text style={styles.sectionTitle}>Basic Scratch Card</Text>
                    <ScratchCard
                        width={320}
                        height={160}
                        content={
                            <View style={styles.cardContent}>
                                <Text style={styles.cardTitle}>🎉 Congratulations!</Text>
                                <Text style={styles.cardSubtitle}>You won a prize!</Text>
                                <Text style={styles.cardDescription}>
                                    Tap the reset button to scratch again
                                </Text>
                            </View>
                        }
                        scratchColor="#FFD700"
                        onScratchComplete={handleScratchComplete}
                    />
                </View>

                {/* Example 2: Gift Card */}
                <View style={styles.exampleSection}>
                    <Text style={styles.sectionTitle}>Gift Card</Text>
                    <ScratchCard
                        width={320}
                        height={160}
                        content={
                            <View style={styles.cardContent}>
                                <Text style={styles.cardTitle}>💰 $50 Gift Card</Text>
                                <Text style={styles.cardSubtitle}>Redeem at any store</Text>
                                <Text style={styles.cardDescription}>
                                    Code: GIFT2024
                                </Text>
                            </View>
                        }
                        scratchColor="#4ECDC4"
                        scratchThreshold={0.5}
                        onScratchComplete={handleScratchComplete}
                    />
                </View>

                {/* Example 3: Special Offer */}
                <View style={styles.exampleSection}>
                    <Text style={styles.sectionTitle}>Special Offer</Text>
                    <ScratchCard
                        width={320}
                        height={160}
                        content={
                            <View style={styles.cardContent}>
                                <Text style={styles.cardTitle}>🎁 Special Offer</Text>
                                <Text style={styles.cardSubtitle}>20% off your next purchase</Text>
                                <Text style={styles.cardDescription}>
                                    Valid until Dec 31, 2024
                                </Text>
                            </View>
                        }
                        scratchColor="#FF6B6B"
                        scratchThreshold={0.7}
                        onScratchComplete={handleScratchComplete}
                    />
                </View>

                {/* Example 4: Disabled Card */}
                <View style={styles.exampleSection}>
                    <Text style={styles.sectionTitle}>Disabled Card</Text>
                    <ScratchCard
                        width={320}
                        height={160}
                        content={
                            <View style={styles.cardContent}>
                                <Text style={styles.cardTitle}>🔒 Locked</Text>
                                <Text style={styles.cardSubtitle}>This card is disabled</Text>
                                <Text style={styles.cardDescription}>
                                    Try the other cards above
                                </Text>
                            </View>
                        }
                        scratchColor="#999999"
                        disabled={true}
                    />
                </View>

                {/* Instructions */}
                <View style={styles.instructionsContainer}>
                    <Text style={styles.instructionsTitle}>How to Use:</Text>
                    <Text style={styles.instructionsText}>
                        • Swipe your finger across the card to scratch{'\n'}
                        • Reveal 30-70% of the card to see the content{'\n'}
                        • Tap "Reset" to scratch again{'\n'}
                        • Try different cards with various thresholds
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#2C3E50',
    },
    statsContainer: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 12,
        marginBottom: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    statsText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#27AE60',
    },
    exampleSection: {
        marginBottom: 30,
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 15,
        color: '#34495E',
    },
    cardContent: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        padding: 20,
    },
    cardTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#2C3E50',
        marginBottom: 8,
        textAlign: 'center',
    },
    cardSubtitle: {
        fontSize: 16,
        color: '#7F8C8D',
        marginBottom: 8,
        textAlign: 'center',
    },
    cardDescription: {
        fontSize: 14,
        color: '#95A5A6',
        textAlign: 'center',
    },
    instructionsContainer: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 12,
        marginTop: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    instructionsTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2C3E50',
        marginBottom: 10,
    },
    instructionsText: {
        fontSize: 14,
        color: '#7F8C8D',
        lineHeight: 20,
    },
});

export default ScratchCardExample; 
