import React, { useState } from 'react';
import { View, StyleSheet, Text, Image, ScrollView } from 'react-native';
import RenderHtml, { HTMLContentModel, HTMLElementModel } from 'react-native-render-html';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import { showAlertWithCallbacks } from '../../../../store/reducers/alertSlice';
import { hideAlert } from '../../../../store/reducers/alertSlice';
import { AppDispatch } from '../../../../store';
import { useDispatch } from 'react-redux';
import { DashboardRepository } from '../../../../../infrastructure/repositories/Dashboard/Dashboard.repository';
import { EsambandhAcknowledgementUpdateUseCase } from '../../../../../domain/useCases/Dashboard/EsambandhAcknowledgementUpdate.useCase';
import { CommonToastModel } from '../../../../utils/ToastMessageModel';
import { IEsambandhAcknowledgementUpdateCredentials, IEsambandhAcknowledgementUpdateResponse } from '../../../../../domain/repositories/IDashboardRepository';

interface DealerAcknowledgementModelProps {
    data: string;
    userDetailsInfo: any;
    ackId: number;
    reCallApi: () => void;
}

const DealerAcknowledgementModel: React.FC<DealerAcknowledgementModelProps> = ({ data, userDetailsInfo, ackId, reCallApi }) => {

    const EsambandhAcknowledgementUpdate = new EsambandhAcknowledgementUpdateUseCase(new DashboardRepository());

    const dispatch = useDispatch<AppDispatch>();
    const [isLoading, setIsLoading] = useState(false);

    const customHTMLElementModels = {
        ul: HTMLElementModel.fromCustomModel({
            tagName: 'ul',
            mixedUAStyles: {
                marginLeft: 5,
                width: '95%',
                textAlign: 'justify',
                fontSize: 10,
            },
            contentModel: HTMLContentModel.block,
        }),
        li: HTMLElementModel.fromCustomModel({
            tagName: 'li',
            mixedUAStyles: {
                textAlign: 'justify',
                marginBottom: 10,
                fontSize: 12,
            },
            contentModel: HTMLContentModel.block,
        }),
        p: HTMLElementModel.fromCustomModel({
            tagName: 'p',
            mixedUAStyles: {
                marginLeft: 0,
                fontSize: 9,
                marginBottom: 10,
            },
            contentModel: HTMLContentModel.block,
        }),
    };
    const renderersProps = {
        img: {
            enableExperimentalPercentWidth: true,
        },
    };

    const customRenderers = {
        p: ({ tnode }: any) => {
            const getTextContent = (node: any): string => {
                if (node.type === 'text') {
                    return node.data || '';
                }
                if (node.children && node.children.length > 0) {
                    return node.children.map((child: any) => getTextContent(child)).join('');
                }
                return '';
            };

            return (
                <Text style={{
                    fontSize: 12,
                    marginBottom: 15,
                    lineHeight: 18,
                    color: Colors.color_dark_gray,
                    fontFamily: Fonts.PoppinsRegular,
                    textAlign: 'justify',
                    paddingRight: 10,
                }}>
                    {getTextContent(tnode)}
                </Text>
            );
        },
        img: ({ tnode }: any) => {
            const { src } = tnode.attributes;
            const [imageError, setImageError] = useState(false);
            return !imageError ? (
                <Image
                    style={{ width: '100%', height: 100 }}
                    source={{ uri: src.startsWith('//') ? `https:${src}` : src }}
                    onError={() => setImageError(true)}
                />
            ) : (
                <Image
                    style={{ width: '100%', height: 100 }}
                    source={{
                        uri: 'https://bpilmobile.bergerindia.com/VIRTUAL_DOCS/SUVIDHA_API/Application/Application_Image/no_image_available.jpg',
                    }}
                />
            );
        },
    };

    const acceptOrReject = (flag: 'R' | 'A') => {
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Esambandh Agreement',
                subHeaderText: 'Do you want to ' + (flag == 'A' ? 'Accept' : 'Reject') + ' it?',
                confirmActionButtonText: 'Yes',
                skipButtonText: 'No',
                allowSkip: true,
                iconName: 'alert',
                onConfirm: () => {
                    onFinalSubmit(flag);
                },
                onSkip: () => {
                    dispatch(hideAlert());
                },
            }) as any,
        );
    }

    const onFinalSubmit = async (flag: 'R' | 'A') => {
        try {
            setIsLoading(true);
            let postObj: IEsambandhAcknowledgementUpdateCredentials = {
                user_id: userDetailsInfo.userId,
                dealer_code: userDetailsInfo.default_dlr_code,
                ack_id: ackId,
                ack_agree_yn: flag == 'A' ? 'Y' : 'N',
            };
            const res: IEsambandhAcknowledgementUpdateResponse = await EsambandhAcknowledgementUpdate.execute(postObj);
            if (res && res.response_code == 1) {
                CommonToastModel('success', 'Acknowledgement updated successfully', 5000);
                setTimeout(() => {
                    reCallApi();
                }, 6000);
            } else {
                CommonToastModel('error', res.response_message, 5000);
            }
        } catch (error: any) {
            CommonToastModel('error', error, 5000);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            <ScrollView style={{ height: '100%', flex: 1 }}>
                <View style={styles.container}>
                    <RenderHtml
                        contentWidth={50}
                        source={{ html: data }}
                        customHTMLElementModels={customHTMLElementModels}
                        renderersProps={renderersProps}
                        renderers={customRenderers}
                    />
                </View>
            </ScrollView>
            <View style={{ padding: 10, paddingTop: 15, flexDirection: 'row', gap: 10 }}>
                <View style={{ width: '48%' }}>
                    <CustomButton
                        title={'Reject'}
                        onPress={() => acceptOrReject('R')}
                        type={'Flat'}
                        key={'reject'}
                        paddingVertical={10}
                        paddingHorizontal={5}
                        fontSize={13}
                        disabled={isLoading}
                        bgColor={Colors.primary_shades_bg_5}
                        isAPICall={isLoading}
                        radius={8}
                        useGradient={true}
                        gradientColors={[
                            Colors.color_dark_red,
                            Colors.color_Soft_red,
                        ]}
                    />
                </View>
                <View style={{ width: '48%' }}>
                    <CustomButton
                        title={'Accept'}
                        onPress={() => acceptOrReject('A')}
                        type={'Flat'}
                        key={'accept'}
                        paddingVertical={10}
                        paddingHorizontal={5}
                        fontSize={13}
                        disabled={isLoading}
                        bgColor={Colors.primary_shades_bg_5}
                        isAPICall={isLoading}
                        radius={8}
                        useGradient={true}
                        gradientColors={[
                            Colors.color_medium_green,
                            Colors.color_greenBlue,
                        ]}
                    />
                </View>
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
        margin: 10,
    },
});

export default DealerAcknowledgementModel; 