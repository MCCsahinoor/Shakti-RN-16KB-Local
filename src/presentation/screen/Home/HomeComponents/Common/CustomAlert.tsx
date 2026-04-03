import React, { useEffect } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import RenderHtml, { HTMLContentModel, HTMLElementModel } from 'react-native-render-html';

const CustomAlert = ({ visible, onClose, title, message, allowHtml = false }: any) => {

    useEffect(() => {
        console.log('visible', visible);
    }, [visible]);

    const renderersProps = {
        img: { enableExperimentalPercentWidth: true },
    };

    const customHTMLElementModels = {
        p: HTMLElementModel.fromCustomModel({
            tagName: 'p',
            mixedUAStyles: {
                marginLeft: 0,
            },
            contentModel: HTMLContentModel.block,
        }),
    };

    const customRenderers = {
        img: ({ tnode }: any) => {
            const { src } = tnode.attributes;
            return <View style={{ alignItems: 'center' }}>
                <Image
                    style={{ width: 150, height: 100, objectFit: 'contain' }}
                    source={{
                        uri: src.startsWith('//') ? `https:${src}` : src
                    }}
                />
            </View>;
        },
    };


    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            <View style={styles.overlay}>
                <View style={styles.alertBox}>
                    <Text style={styles.title}>{title}</Text>
                    {allowHtml ? (
                        <RenderHtml
                            contentWidth={300}
                            source={{
                                html: message,
                            }}
                            customHTMLElementModels={customHTMLElementModels}
                            renderersProps={renderersProps}
                            renderers={customRenderers}
                        />
                    ) : (
                        <Text style={styles.message}>
                                {typeof message === 'string' ? <Text style={{ fontSize: 12 }}>{message}</Text> : message}
                        </Text>
                    )}

                    <TouchableOpacity onPress={onClose} style={styles.button}>
                        <Text style={styles.buttonText}>OK</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    alertBox: {
        width: 300,
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 20,
        elevation: 10,
    },
    title: {
        fontSize: 14,
        marginBottom: 10,
        color: '#333',
        fontFamily: Fonts.PoppinsBold,
    },
    message: {
        fontSize: 12,
        marginBottom: 20,
        color: '#666',
        fontFamily: Fonts.PoppinsRegular,
    },
    button: {
        alignSelf: 'flex-end',
        backgroundColor: Colors.primary_shades_bg_5,
        borderRadius: 4,
        paddingVertical: 8,
        paddingHorizontal: 15,
    },
    buttonText: {
        color: '#fff',
        fontFamily: Fonts.PoppinsBold,
        lineHeight: 16,
        fontSize: 12,
    },
});

export default CustomAlert;
