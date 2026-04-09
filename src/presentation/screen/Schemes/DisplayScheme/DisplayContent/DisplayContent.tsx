import React, { useCallback, useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, ActivityIndicator } from "react-native";
import { useDispatch } from 'react-redux';
import { useFocusEffect } from "@react-navigation/native";
import IonIcon from 'react-native-vector-icons/Ionicons';
import FontAwesome from "react-native-vector-icons/FontAwesome";
import styles from "./style";
import { AppDispatch } from "../../../../store";
import { AuthRepository } from "../../../../../infrastructure/repositories/AuthRepository/AuthRepository";
import { GetUserDetailsUseCase } from "../../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase";
import { SchemeListRepository } from "../../../../../infrastructure/repositories/Schemes/SchemeListRepository";
import { DisplaySchemeSlotListUseCase } from "../../../../../domain/useCases/Schemes/DisplaySchemeSlotList.UseCase";
import { InsertUpdateDisplaySchemeImageUseCase } from "../../../../../domain/useCases/Schemes/InsertUpdateDisplaySchemeImage.UseCase";
import { DeleteDisplaySchemeImageUseCase } from "../../../../../domain/useCases/Schemes/DeleteDisplaySchemeImage.UseCase";
import { DisplaySchemeSlotListData } from "../../../../../domain/entities/Schemes/DisplayContent/DisplaySchemeSlotListData";
import { setFilter } from "../../../../store/reducers/filterSlice";
import { I_Delete_Display_Scheme_Image_Request, I_Display_Scheme_Slot_List_Request, I_Insert_Update_Display_Scheme_Image_Request } from "../../../../../domain/repositories/ISchemesRepository";
import { CommonToastModel } from "../../../../utils/ToastMessageModel";
import { hideAlert, showAlertWithCallbacks } from "../../../../store/reducers/alertSlice";
import { Colors } from "../../../../theme/theme";
import CustomShimmerEffect from "../../../../components/CustomShimmerEffect";
import NoDataFound from "../../../../components/NoDataFound";
import CustomCards from "../../../../components/CustomCards";
import CustomImageViewer from "../../../../components/CustomImageViewer";
import CustomImageFilePicker from "../../../../components/CustomImageFilePicker";
import CustomInnerPageHeader from "../../../../components/Header/CustomInnerPageHeader";



const DisplayContent = ({ navigation }: any) => {
    const dispatch = useDispatch<AppDispatch>();
    const authRepository = new AuthRepository();
    const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
    const schemeRepository = new SchemeListRepository();
    const displaySchemeSlotListUseCase = new DisplaySchemeSlotListUseCase(schemeRepository);
    const insertUpdateDisplaySchemeImageUseCase = new InsertUpdateDisplaySchemeImageUseCase(schemeRepository);
    const deleteDisplaySchemeImageUseCase = new DeleteDisplaySchemeImageUseCase(schemeRepository);
    const [displaySchemeList, setDisplaySchemeList] = useState<DisplaySchemeSlotListData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isUpLoading, setIsUpLoading] = useState(false);
    const [isApiCall, setIsApiCall] = useState(false);
    const [isImagePickerVisible, setIsImagePickerVisible] = useState(false);
    const [showImageViewer, setShowImageViewer] = useState(false);
    const [image, setImage] = useState<string | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [selectedSlotId, setSelectedSlotId] = useState<string>('');
    const [selectedImageBySlot, setSelectedImageBySlot] = useState<{ [key: string]: string }>({});
    const [dsiId, setDsiId] = useState<string>('');
    const [uploadingSlotId, setUploadingSlotId] = useState<string | null>(null);

    useFocusEffect(
        useCallback(() => {
            displaySchemeSlotListData();
            return () => {
                dispatch(setFilter({ isOpen: false }));
                setIsApiCall(false);
                setDisplaySchemeList([]);
            };
        }, []),
    );
    const displaySchemeSlotListData = async () => {
        setIsLoading(true);
        setIsApiCall(true);
        try {
            const user = await getUserDetailsUseCase.execute();
            if (!user?.default_dlr_code) throw new Error("Invalid user");
            const req: I_Display_Scheme_Slot_List_Request = {
                Dlr_Code: user.default_dlr_code,
                scheme_id: '2'
            };
            const displaySchemeDocsList = await displaySchemeSlotListUseCase.execute(req);
            const displaySchemes = displaySchemeDocsList.data;
            setDisplaySchemeList(displaySchemes);
            //setDsiId(displaySchemeList.DsiId);
        } catch (e) {
            CommonToastModel('error', 'Error fetching schemes', 4000);
        } finally {
            setIsLoading(false);
        }
    };

    const preViewData = (url: string) => {
        setPreviewUrl(url);
        setShowImageViewer(true);
    };

    const uploadSelectedImages = async (slotId: string, selectedImage: string) => {
        const getBase64SizeInMB = (base64String: string): number => {
            const base64 = base64String.split(',')[1] || base64String;
            const sizeInBytes = (base64.length * 3) / 4 - (base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0);
            return sizeInBytes / (1024 * 1024);
        };
        const imageSizeMB = getBase64SizeInMB(selectedImage);
        if (imageSizeMB > 3) {
            CommonToastModel('error', 'Image size should be less than 3MB', 4000);
            return;
        }
        try {
            setIsUpLoading(true);
            const user = await getUserDetailsUseCase.execute();
            if (!user?.default_dlr_code) throw new Error("Invalid user");
            const req: I_Insert_Update_Display_Scheme_Image_Request = {
                Dlr_Code: user.default_dlr_code,
                slot_id: slotId,
                img: selectedImage,
            };
            const insertupdateimage = await insertUpdateDisplaySchemeImageUseCase.execute(req);
            CommonToastModel('success', insertupdateimage.Msg, 2000);
            setSelectedImageBySlot(prev => {
                const updated = { ...prev };
                delete updated[slotId];
                return updated;
            });
            displaySchemeSlotListData();
        } catch (e) {
            CommonToastModel('error', "Failed to insert", 2000);
        } finally {
            setIsUpLoading(false);
            setUploadingSlotId(null);
        }
    };

    const handleImageSelected = useCallback((img: string) => {
        if (selectedSlotId && img) {
            setUploadingSlotId(selectedSlotId);

            setSelectedImageBySlot(prev => ({
                ...prev,
                [selectedSlotId]: img,
            }));

            uploadSelectedImages(selectedSlotId, img);
        }
        setIsImagePickerVisible(false);
    }, [selectedSlotId]);

    const onUpdateImage = (item: any) => {
        setSelectedSlotId(String(item.DssSlotId));
        setIsImagePickerVisible(true);
    }
    const onDeleteImage = (item: any) => {
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Delete Image',
                subHeaderText: 'Are you sure you want to delete this image?',
                confirmActionButtonText: 'Yes',
                skipButtonText: 'No',
                allowSkip: true,
                iconName: 'alert',
                onConfirm: async () => {
                    dispatch(hideAlert());

                    setIsLoading(true);
                    setIsApiCall(true);

                    try {
                        const user = await getUserDetailsUseCase.execute();
                        if (!user?.default_dlr_code) throw new Error("Invalid user");

                        const req: I_Delete_Display_Scheme_Image_Request = {
                            img_upload_id: item.DsiId,
                        };

                        const response = await deleteDisplaySchemeImageUseCase.execute(req);
                        CommonToastModel('success', response.Msg, 5000);

                        await displaySchemeSlotListData();
                    } catch (error) {
                        CommonToastModel('error', "Failed to delete image", 5000);
                    } finally {
                        setIsLoading(false);
                        setIsApiCall(false);
                    }
                },
                onSkip: () => {
                    dispatch(hideAlert());
                },
            }) as any,
        );
    };

    useEffect(() => {
        console.log('isUpLoading:', isUpLoading);
        console.log('uploadingSlotId:', uploadingSlotId);
    }, [])

    return (
        <View style={{ flex: 1, backgroundColor: Colors.pageBackground }}>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle={"Display Content"}
                height={100}
            />
            {isLoading ? (
                <View style={{ marginHorizontal: 14, marginTop: 10 }}>
                    <CustomShimmerEffect count={5} height={100} width="100%" borderRadius={10} />
                </View>
            ) : displaySchemeList.length === 0 ? (
                <NoDataFound isApiCall={isApiCall} />
            ) : (
                <>
                    <ScrollView contentContainerStyle={styles.container}>
                        {displaySchemeList.map((item, index) => (
                            <View key={`${item.DssSlotId || 'slot'}-${index}`} style={{ marginBottom: 16 }}>
                                <CustomCards>
                                    <View style={styles.card}>
                                        <Text style={styles.title}>{item.DssName}</Text>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                                <IonIcon name="calendar-outline" size={15} />
                                                <Text style={styles.labelValue}>Valid From:</Text>
                                                <Text style={styles.labelTitle}>{item.DssFromDate}</Text>
                                            </View>
                                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                                <IonIcon name="calendar-outline" size={15} />
                                                <Text style={styles.labelValue}>Valid Upto:</Text>
                                                <Text style={styles.labelTitle}>{item.DssToDate}</Text>
                                            </View>
                                        </View>
                                        {item.CurrentSchemeYn === "Y" &&
                                            !selectedImageBySlot[item.DssSlotId] &&
                                            !item.DsiImgUrl && (
                                                <View style={styles.uploadSection}>
                                                    <TouchableOpacity
                                                        onPress={() => onUpdateImage(item)}
                                                        style={styles.premiumUploadButton}
                                                        activeOpacity={0.85}
                                                    >
                                                        <View style={styles.premiumUploadGradient}>
                                                            <Text style={styles.premiumUploadText}>
                                                                {isUpLoading && uploadingSlotId === String(item.DssSlotId) ? 'Uploading...' : 'Add Image'}
                                                            </Text>

                                                            {!(isUpLoading && uploadingSlotId === String(item.DssSlotId)) && (
                                                                <FontAwesome name="plus" size={13} color={Colors.full_white} />
                                                            )}
                                                        </View>

                                                    </TouchableOpacity>
                                                </View>
                                            )}
                                        {(selectedImageBySlot[item.DssSlotId] || item.DsiImgUrl) && (
                                            <View style={styles.imageContainer}>
                                                <Image
                                                    source={{
                                                        uri: (selectedImageBySlot[item.DssSlotId] || item.DsiImgUrl)?.replace(/\\/g, '/'),
                                                    }}
                                                    style={{
                                                        width: 120,
                                                        height: 120,
                                                        borderRadius: 12,
                                                        opacity:
                                                            isUpLoading && uploadingSlotId === String(item.DssSlotId) ? 0.4 : 1,
                                                    }}
                                                    resizeMode="cover"
                                                />
                                                {isUpLoading && uploadingSlotId === String(item.DssSlotId) && (
                                                    <View style={styles.imageUploadOverlay}>
                                                        <ActivityIndicator size="small" color={Colors.primary_shades_bg} />
                                                        <Text style={styles.uploadingText}>Uploading...</Text>
                                                    </View>
                                                )}
                                                {!isUpLoading && (
                                                    <>
                                                        <TouchableOpacity
                                                            style={styles.cornerIconTopRight}
                                                            onPress={() => onDeleteImage(item)}
                                                        >
                                                            <FontAwesome name="times" size={16} color={Colors.RedColor} />
                                                        </TouchableOpacity>
                                                        <TouchableOpacity
                                                            style={styles.cornerIconBottomLeft}
                                                            onPress={() =>
                                                                preViewData(selectedImageBySlot[item.DssSlotId] || item.DsiImgUrl)
                                                            }
                                                        >
                                                            <FontAwesome name="eye" size={16} color={Colors.primary_shades_bg} />
                                                        </TouchableOpacity>
                                                    </>
                                                )}
                                            </View>
                                        )}
                                    </View>
                                </CustomCards>
                            </View>
                        ))}

                        {showImageViewer && (
                            <CustomImageViewer
                                imagesList={[]}
                                singleImage={{ url: previewUrl || '', title: 'Photo' }}
                                sendDataToParent={setShowImageViewer}
                            />
                        )}
                    </ScrollView>
                    <CustomImageFilePicker
                        onImageSelected={handleImageSelected}
                        showCamera={true}
                        showGallery={true}
                        isBottomSheetVisible={isImagePickerVisible}
                        onBottomSheetClose={() => setIsImagePickerVisible(false)}
                    />
                </>
            )}
        </View>

    );
};

export default DisplayContent;

