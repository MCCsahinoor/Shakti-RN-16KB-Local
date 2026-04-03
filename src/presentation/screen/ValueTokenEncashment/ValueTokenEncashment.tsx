import React, { useEffect, useState } from 'react';
import { View, Image, ScrollView, ImageBackground, Text, TouchableOpacity } from 'react-native';
import styles from './ValueTokenEncashment.style';
import CustomInputField from '../../components/AllInputs/CustomInputField';
import { Colors } from '../../theme/theme';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import { PaintersRepository } from '../../../infrastructure/repositories/Painters/painters.repositories';
import { PainterUseCase } from '../../../domain/useCases/Painters/Painter.useCase';
import { IPainterDetailsReq } from '../../../infrastructure/repositories/Painters/Painter.interface';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import { PainterDetailsEntity } from '../../../domain/entities/Painter/PainterDetails.entities';
import CustomCards from '../../components/CustomCards';
import PainterProfileCard from './Components/PainterProfileCard';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';
import { useTokenScanContext } from '../../context/TokenScanContext';

const painterUseCase = new PainterUseCase(new PaintersRepository());

const ValueTokenEncasement = ({ navigation }: any) => {

    const [mobileNo, setMobileNo] = useState('');
    const [painterDetails, setPainterDetails] = useState<PainterDetailsEntity | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const redirect = () => {
        if (navigation.canGoBack()) {
            navigation.goBack();
        }
    };

    const onChange = (text: string) => {
        setMobileNo(text);
    }

    useEffect(() => {
        if (mobileNo.length == 10) getPainterDetails();
    }, [mobileNo]);

    const getPainterDetails = async () => {
        try {
            const data: IPainterDetailsReq = {
                Mobile_No: mobileNo
            }
            setIsLoading(true);
            const response = await painterUseCase.execute(data);
            if (response.ValidUserYN == 'Y') {
                if (response.NoOfRecord > 0) {
                    const painterDetails = response.data;
                    // if (painterDetails.PainterCode == '' || painterDetails.PainterCode == null || painterDetails.PainterCode == undefined || painterDetails.PainterCode == 'N/A') {
                    //     CommonToastModel('error', 'The painter is not eligible for the token scan.', 5000);
                    //     return;
                    // }
                    setPainterDetails(painterDetails);
                } else {
                    CommonToastModel('error', response.Msg, 5000);
                }
            }
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }

    }

    const handleClose = () => {
        setPainterDetails(null);
        setMobileNo('');
    }



    return (
        <>
            <View style={{ backgroundColor: 'white' }}>
                <ImageBackground style={styles.loginBg} source={require('../../assets/images/bgImage.png')}>
                    <View style={{ flex: 1, justifyContent: 'center' }}>
                        <TouchableOpacity style={styles.menuButton} onPress={redirect}>
                            <FontAwesome name="reply" size={22} color={Colors.full_white} />
                        </TouchableOpacity>
                        <Text style={styles.hederMain}>Search Painter</Text>
                        <Text style={styles.subHederMain}>
                            Search Painter for Value Token Encasement
                        </Text>
                    </View>
                </ImageBackground>
                <View style={{ marginHorizontal: 20, marginTop: -20, position: 'relative' }}>
                    <CustomInputField
                        label="Search Painter"
                        requiredStar={true}
                        value={mobileNo}
                        onChangeText={onChange}
                        multiline={false}
                        maxLength={10}
                        error={mobileNo.length != 10 ? 'Please enter 10 digit number for search painter' : ''}
                        isFloatingLabel={false}
                        keyboardType={'numeric'}
                    />
                </View>
            </View>
            <ScrollView style={{ backgroundColor: 'white' }}>
                <View style={{ ...styles.container }}>
                    <View style={{ marginHorizontal: 15 }}>
                        {painterDetails && (
                            <PainterProfileCard painter={painterDetails} navigation={navigation} onClose={() => handleClose()} />
                        )}
                        {isLoading && (
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                <CustomShimmerEffect
                                    count={1}
                                    height={300}
                                    width="100%"
                                    borderRadius={8}
                                />
                            </View>
                        )}
                    </View>
                </View>
            </ScrollView>


        </>
    );
};

export default ValueTokenEncasement;
