import React, { useMemo, useState } from 'react';
import { Dimensions, Image, View } from 'react-native';
import RenderHtml, { HTMLContentModel, HTMLElementModel } from 'react-native-render-html';
import { Colors, Fonts } from '../../../theme/theme';
import { ScrollView } from 'react-native';

const { width } = Dimensions.get('window');

const FALLBACK_IMAGE_URI =
    'https://bpilmobile.bergerindia.com/VIRTUAL_DOCS/SUVIDHA_API/Application/Application_Image/no_image_available.jpg';

const ImageWithFallback: React.FC<{ src: string }> = ({ src }) => {
    const [imageError, setImageError] = useState(false);
    const uri = src?.startsWith('//') ? `https:${src}` : src;
    return (
        <Image
            style={{ width: '100%', height: 100, marginVertical: 8 }}
            source={{ uri: imageError ? FALLBACK_IMAGE_URI : uri }}
            onError={() => setImageError(true)}
        />
    );
};

const VirtualIDHTMLBind: React.FC<{ virtualIDText: string }> = ({ virtualIDText }) => {
    const customHTMLElementModels = useMemo(
        () => ({
            td: HTMLElementModel.fromCustomModel({
                tagName: 'td',
                mixedUAStyles: { paddingVertical: 4, paddingHorizontal: 6 },
                contentModel: HTMLContentModel.mixed,
            }),
        }),
        []
    );

    const tagsStyles = useMemo(
        () => ({
            body: {
                fontFamily: Fonts.PoppinsRegular,
                fontSize: 14,
                color: Colors.color_dark_gray,
                lineHeight: 22,
            },
            div: {
                fontFamily: Fonts.PoppinsRegular,
            },
            p: {
                fontFamily: Fonts.PoppinsRegular,
                fontSize: 13,
                color: Colors.color_dark_gray,
                lineHeight: 22,
                marginBottom: 12,
                textAlign: 'justify' as const,
                paddingRight: 8,
            },
            strong: {
                fontFamily: Fonts.PoppinsBold,
                fontWeight: '700' as const,
                color: Colors.color_black,
            },
            sup: {
                fontSize: 10,
                lineHeight: 14,
            },
            table: {
                borderWidth: 1,
                borderColor: Colors.color_light_gray,
                marginVertical: 12,
                overflow: 'hidden' as const,
            },
            tr: {
                borderBottomWidth: 1,
                borderBottomColor: Colors.color_light_gray,
                padding: 10,
            },
            td: {
                fontFamily: Fonts.PoppinsMedium,
                fontSize: 13,
                color: Colors.darkBlue,
                paddingVertical: 8,
                paddingHorizontal: 8,
            },
            ul: {
                marginTop: 6,
                marginBottom: 12,
                paddingLeft: 16,
            },
            li: {
                fontFamily: Fonts.PoppinsRegular,
                fontSize: 13,
                color: Colors.color_dark_gray,
                lineHeight: 20,
                marginBottom: 8,
            },
            br: {
                lineHeight: 22,
            },
        }),
        []
    );

    const baseStyle = useMemo(
        () => ({
            fontFamily: Fonts.PoppinsRegular,
            fontSize: 14,
            color: Colors.color_dark_gray,
            lineHeight: 22,
        }),
        []
    );

    const systemFonts = useMemo(
        () => [Fonts.PoppinsRegular, Fonts.PoppinsBold, Fonts.PoppinsMedium],
        []
    );

    const renderersProps = useMemo(
        () => ({
            img: { enableExperimentalPercentWidth: true },
        }),
        []
    );

    const customRenderers = useMemo(
        () => ({
            img: ({ tnode }: { tnode: { attributes: { src?: string } } }) => (
                <ImageWithFallback src={tnode.attributes?.src || ''} />
            ),
        }),
        []
    );

    return (
        <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ flexGrow: 1, paddingBottom: 24 }}
            showsVerticalScrollIndicator={true}>
            <View style={{ padding: 16 }}>
                {virtualIDText ? (
                    <RenderHtml
                        contentWidth={width - 32}
                        source={{ html: virtualIDText }}
                        baseStyle={baseStyle}
                        tagsStyles={tagsStyles}
                        systemFonts={systemFonts}
                        customHTMLElementModels={customHTMLElementModels}
                        renderersProps={renderersProps}
                        renderers={customRenderers}
                    />
                ) : null}
            </View>
        </ScrollView>
    );
};

export default VirtualIDHTMLBind;
