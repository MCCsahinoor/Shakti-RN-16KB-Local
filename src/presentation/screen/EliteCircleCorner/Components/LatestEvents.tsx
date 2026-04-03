import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';


const LatestEvents: React.FC<any> = ({ }) => {

    return (
        <>
            <View style={styles.container}>
                <Text>Latest Events</Text>
            </View>
        </>
    );
};

export default LatestEvents;


const styles = StyleSheet.create({
    container: {
        backgroundColor: '#231f20',
        padding: 10,
        borderRadius: 8,
        margin: 10,
    }
})