import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import CustomImageViewer from '../../../components/CustomImageViewer';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

interface Props {
    item: {
        doc_path: string;
        latitude: string;
        longitude: string;
        accuracy: string;
        address: string;
        remarks: string;
    };
}

const FlexMonitoringFlexDataCard = ({ item }: Props) => {
    const [showImageViewer, setShowImageViewer] = useState(false);
    const preViewData = () => {
        setShowImageViewer(true);
    };
    return (
        <>
            <View style={styles.card}>
                <Pressable onPress={() => preViewData()}>
                    <Image
                        source={{ uri: item.doc_path }}
                        style={styles.image}
                        resizeMode="cover"
                    />
                </Pressable>


                <View style={styles.content}>
                    <Text style={styles.address}>{item.address}</Text>
                </View>
            </View>
            <TouchableOpacity
                style={styles.cornerIconBottomLeft}
                onPress={() => preViewData()}
                activeOpacity={0.7}
                accessibilityLabel="Preview image"
                accessibilityRole="button">
                <FontAwesome
                    name="eye"
                    size={12}
                    color={Colors.primary_shades_bg}
                />
            </TouchableOpacity>

            {showImageViewer && (
                <CustomImageViewer
                    imagesList={[]}
                    singleImage={{ url: item.doc_path || '', title: 'Photo' }}
                    sendDataToParent={setShowImageViewer}
                />
            )}
        </>

    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: Colors.full_white,
        borderRadius: 10,
        padding: 10,
        marginBottom: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    image: {
        width: 70,
        height: 70,
        borderRadius: 8,
        backgroundColor: Colors.primary_tints_bg_10,
    },
    content: {
        flex: 1,
        marginLeft: 10,
    },
    address: {
        fontFamily: Fonts.PoppinsMedium,
        fontSize: 11,
        color: Colors.color_black,
        marginBottom: 4,
    },

    cornerIconBottomLeft: {
        position: 'absolute',
        top: 0,
        left: 4,
        backgroundColor: 'rgba(255,255,255,0.85)',
        borderRadius: 14,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.primary_shades_bg,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.12,
        shadowRadius: 2,
        elevation: 2,
    },
});


export default FlexMonitoringFlexDataCard;
