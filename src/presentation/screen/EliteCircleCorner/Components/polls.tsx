import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';


const Polls: React.FC<any> = ({ }) => {

    return (
        <>
            <View style={styles.container}>
                <Text>Polls</Text>
            </View>
        </>
    );
};

export default Polls;


const styles = StyleSheet.create({
    container: {
        backgroundColor: '#231f20',
        padding: 10,
        borderRadius: 8,
        margin: 10,
    }
})