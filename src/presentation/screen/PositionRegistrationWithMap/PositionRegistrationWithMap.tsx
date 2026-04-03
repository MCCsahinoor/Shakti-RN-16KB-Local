// import React, { useState, useEffect, useRef } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   Animated,
//   PermissionsAndroid,
//   Platform,
//   ActivityIndicator,
//   Pressable,
// } from 'react-native';
// import { Colors, Fonts, FontSize } from '../../theme/theme';
// import MapplsGL from 'mappls-map-react-native';
// import GetLocation from 'react-native-get-location'
// import { CommonToastModel } from '../../utils/ToastMessageModel';
// import LocationMarker from './pointer';
// import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import CustomShimmerEffect from '../../components/CustomShimmerEffect';
// import CustomButtons from '../../components/AllInputs/CustomButtons';
// import { COMMON_APP_ROUTE_NAME } from '../../routes/CommonAppRoutes';
// import { showAlertWithCallbacks } from '../../store/reducers/alertSlice';
// import { useDispatch } from 'react-redux';
// import { AppDispatch } from '../../store';
// import { useUserDetails } from '../../hooks/userDetailsHooks';
// import { DealerLocationSetUseCase } from '../../../domain/useCases/Dashboard/DealerLocationSet.useCase';
// import { DashboardRepository } from '../../../infrastructure/repositories/Dashboard/Dashboard.repository';
// import { IDealerLocationGetData, IDealerLocationSetCredentials, IDealerLocationSetData } from '../../../domain/repositories/IDashboardRepository';
// import { DealerLocationGetUseCase } from '../../../domain/useCases/Dashboard/DealerLocationGet.useCase';
// import { mapplsKey } from '../../../infrastructure/adopter/BaseUrl/BaseUrl';
// import TMSLoader from '../TMS/TMSTripBooking/Components/TMSLoader';

// MapplsGL.setMapSDKKey(mapplsKey.MapSDKKey);//place your mapsdkKey
// MapplsGL.setRestAPIKey(mapplsKey.RestAPIKey);//your restApiKey
// MapplsGL.setAtlasClientId(mapplsKey.ClientId);//your atlasClientId key
// MapplsGL.setAtlasClientSecret(mapplsKey.ClientSecret); //your atlasClientSecret key

// interface PositionRegistrationWithMapProps {
//   navigation: any;
// }

// interface SuggestionItem {
//   placeName: string;
//   placeAddress: string;
//   mapplsPin: string;
//   orderIndex: number;
// }

// const PositionRegistrationWithMap: React.FC<PositionRegistrationWithMapProps> = ({ navigation }) => {
//   const [searchText, setSearchText] = useState('');
//   const [suggestions, setSuggestions] = useState<SuggestionItem[]>([]);
//   const [isLoading, setIsLoading] = useState(false);
//   // const [selectedLocation, setSelectedLocation] = useState<{ latitude: number, longitude: number } | null>(null);
//   const [pulseAnim] = useState(new Animated.Value(1));
//   const [initialLocation, setInitialLocation] = useState<{ latitude: number, longitude: number, accuracy: number }>({ latitude: 21.7679, longitude: 78.8718, accuracy: 0 });
//   const [locationResponse, setLocationResponse] = useState<any>(null);
//   const [isLocationLoading, setIsLocationLoading] = useState<boolean>(false);
//   const [isProcessingSuggestion, setIsProcessingSuggestion] = useState<boolean>(false);
//   const dispatch = useDispatch<AppDispatch>();
//   const [userDetailsData, setUserDetailsData] = useState<any>(null);
//   const { userDetails, fetchUserDetails } = useUserDetails();
//   const DashboardRepo = new DashboardRepository();
//   const DealerLocationSet = new DealerLocationSetUseCase(DashboardRepo);
//   const DealerLocationGet = new DealerLocationGetUseCase(DashboardRepo);
//   const [submitLoading, setSubmitLoading] = useState<boolean>(false);
//   const [isLoadingLocation, setIsLoadingLocation] = useState<boolean>(false);
//   const [isDragging, setIsDragging] = useState<boolean>(false);
//   const [dragTimeout, setDragTimeout] = useState<NodeJS.Timeout | null>(null);
//   const [isProgrammaticUpdate, setIsProgrammaticUpdate] = useState<boolean>(false);
//   const [cameraKey, setCameraKey] = useState<number>(0);
//   const [cameraPosition, setCameraPosition] = useState<{ latitude: number, longitude: number }>({ latitude: 21.7679, longitude: 78.8718 });
//   const mapRef = useRef<any>(null);
//   const lastUserDragPosition = useRef<{ latitude: number, longitude: number } | null>(null);

//   useEffect(() => {
//     setSearchText('');
//     setSuggestions([]);
//     // requestLocationPermission();
//   }, []);

//   useEffect(() => {
//     if (!userDetailsData) {
//       fetchUserDetails();
//       setIsLocationLoading(true);
//       setIsLoadingLocation(true);
//       setUserDetailsData(userDetails);
//     }
//   }, [userDetails]);

//   // Cleanup timeout on component unmount
//   useEffect(() => {
//     return () => {
//       if (dragTimeout) {
//         clearTimeout(dragTimeout);
//       }
//     };
//   }, [dragTimeout]);

//   const getReverseGeocode = async (latitude: number, longitude: number) => {
//     setIsLoadingLocation(true);
//     setIsLocationLoading(true);
//     MapplsGL.RestApi.reverseGeocode({ latitude: latitude, longitude: longitude }).then(response => {
//       if (response && response.responseCode === 200) {
//         if (response && response.results && response.results.length > 0) {
//           setLocationResponse(response.results[0]);
//         } else {
//           setLocationResponse(null);
//         }
//       }
//     }).catch(error => {
//       CommonToastModel('error', error.message, 3000);
//     }).finally(() => {
//       setIsLoadingLocation(false);
//       setIsLocationLoading(false);
//     });
//   }

//   const handleDragStart = () => {
//     if (!isProgrammaticUpdate) {
//       setIsDragging(true);
//     }
//   };

//   const handleDragEnd = (latitude: number, longitude: number) => {
//     // Don't process if this is a programmatic update
//     if (isProgrammaticUpdate) {
//       return;
//     }

//     // Store the user's drag position
//     lastUserDragPosition.current = { latitude, longitude };

//     // Clear any existing timeout
//     if (dragTimeout) {
//       clearTimeout(dragTimeout);
//     }

//     // Set a new timeout to call reverseGeocode after drag ends
//     const timeout = setTimeout(() => {
//       // Update the location data without triggering camera movement
//       setInitialLocation(prev => ({ ...prev, latitude: latitude, longitude: longitude }));
//       setCameraPosition({ latitude: latitude, longitude: longitude });
//       getReverseGeocode(latitude, longitude);
//       setIsDragging(false);
//     }, 500); // 500ms delay after drag ends

//     setDragTimeout(timeout);
//   };

//   useEffect(() => {
//     try {
//       setIsLoadingLocation(true);
//       const getDealerLocation = async () => {
//         if (userDetailsData) {
//           const res: IDealerLocationGetData = await DealerLocationGet.execute({ dealerCode: userDetailsData.default_dlr_code });
//           if (res.NoOfRecord > 0) {
//             setIsProgrammaticUpdate(true);
//             const newLocation = {
//               latitude: parseFloat(res.Data.Latitude),
//               longitude: parseFloat(res.Data.Longitude),
//               accuracy: parseFloat(res.Data.Accuracy),
//             };
//             setInitialLocation(newLocation);
//             setCameraPosition({ latitude: newLocation.latitude, longitude: newLocation.longitude });
//             setCameraKey(prev => prev + 1);
//             getReverseGeocode(parseFloat(res.Data.Latitude), parseFloat(res.Data.Longitude));
//             setTimeout(() => setIsProgrammaticUpdate(false), 1000);
//           } else {
//             requestLocationPermission();
//           }
//         }
//       };
//       getDealerLocation();
//     } catch (error: any) {
//       CommonToastModel('error', error.message, 3000);
//       requestLocationPermission();
//     } finally {
//       setIsLocationLoading(false);
//     }
//   }, [userDetailsData]);

//   const requestLocationPermission = async () => {
//     if (Platform.OS === 'ios') {
//       setIsLoadingLocation(true);
//       getLocation();
//       return true;
//     }

//     try {
//       const granted = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//         {
//           title: 'Location Permission',
//           message: 'This app needs access to your location to show your current position on the map.',
//           buttonNeutral: 'Ask Me Later',
//           buttonNegative: 'Cancel',
//           buttonPositive: 'OK',
//         }
//       );

//       if (granted === PermissionsAndroid.RESULTS.GRANTED) {
//         setIsLoadingLocation(true);
//         getLocation();
//       } else {
//         CommonToastModel('error', 'Location permission denied', 3000);
//       }
//     } catch (err) {
//       CommonToastModel('error', `Permission request error: ${err}`, 3000);
//       return false;
//     }
//   };

//   const getLocation = async () => {
//     setIsLocationLoading(true);
//     GetLocation.getCurrentPosition({
//       enableHighAccuracy: true,
//       timeout: 60000,
//     }).then(location => {
//       setIsProgrammaticUpdate(true);
//       const newLocation = {
//         latitude: location.latitude,
//         longitude: location.longitude,
//         accuracy: location.accuracy,
//       };
//       setInitialLocation(newLocation);
//       setCameraPosition({ latitude: newLocation.latitude, longitude: newLocation.longitude });
//       setCameraKey(prev => prev + 1);
//       setIsLoadingLocation(false);
//       setIsLocationLoading(false);
//       getReverseGeocode(location.latitude, location.longitude);
//       setTimeout(() => setIsProgrammaticUpdate(false), 1000);
//     }).catch(error => {
//       CommonToastModel('error', `Location permission error: ${error.code} - ${error.message}`, 3000);
//       setIsLoadingLocation(false);
//       setIsLocationLoading(false);
//     });
//   };

//   useEffect(() => {
//     if (initialLocation) {
//       const pulseAnimation = Animated.loop(
//         Animated.sequence([
//           Animated.timing(pulseAnim, {
//             toValue: 1.2,
//             duration: 1000,
//             useNativeDriver: true,
//           }),
//           Animated.timing(pulseAnim, {
//             toValue: 1,
//             duration: 1000,
//             useNativeDriver: true,
//           }),
//         ])
//       );
//       pulseAnimation.start();
//       return () => pulseAnimation.stop();
//     }
//   }, [initialLocation, pulseAnim]);

//   const handleAutoSuggest = async (text: string) => {
//     if (text.length < 3) {
//       setSuggestions([]);
//       return;
//     }
//     setIsLoading(true);
//     try {
//       const response = await MapplsGL.RestApi.autoSuggest({ query: text });
//       if (response && response.suggestedLocations) {
//         const formattedSuggestions: SuggestionItem[] = response.suggestedLocations.map((item: any) => ({
//           placeName: item.placeName || '',
//           placeAddress: item.placeAddress || '',
//           mapplsPin: item.mapplsPin || '',
//           orderIndex: item.orderIndex,
//         }));
//         setSuggestions(formattedSuggestions);
//       } else {
//         setSuggestions([]);
//       }
//     } catch (error) {
//       CommonToastModel('error', `Auto-suggest error: ${error}`, 3000);
//       setSuggestions([]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleSuggestionSelect = async (item: SuggestionItem) => {
//     if (isProcessingSuggestion) {
//       return;
//     }
//     setIsProcessingSuggestion(true);
//     setSearchText(item.placeName);
//     try {
//       setIsLocationLoading(true);
//       const response = await MapplsGL.RestApi.placeDetail({ mapplsPin: item.mapplsPin });
//       console.log('response place detail', response);
//       if (response && response.latitude && response.longitude) {
//         setIsProgrammaticUpdate(true);
//         const newLocation = { ...initialLocation, latitude: response.latitude, longitude: response.longitude };
//         setInitialLocation(newLocation);
//         setCameraPosition({ latitude: response.latitude, longitude: response.longitude });
//         setCameraKey(prev => prev + 1);
//         getReverseGeocode(response.latitude, response.longitude);
//         setSuggestions([]);
//         setTimeout(() => setIsProgrammaticUpdate(false), 1000);
//       } else {
//         CommonToastModel('error', "No geocoding results found", 3000);
//         setIsLocationLoading(false);
//       }
//     } catch (error: any) {
//       CommonToastModel('error', error.message, 3000);
//       setIsLocationLoading(false);
//     } finally {
//       setTimeout(() => {
//         setIsProcessingSuggestion(false);
//       }, 500);
//     }
//   };

//   const renderSuggestionItem = ({ item }: { item: SuggestionItem }) => (
//     <TouchableOpacity
//       style={[styles.suggestionItem, (isLocationLoading || isProcessingSuggestion) && styles.disabledSuggestion]}
//       onPress={() => !isLocationLoading && !isProcessingSuggestion && handleSuggestionSelect(item)}
//       disabled={isLocationLoading || isProcessingSuggestion}
//       activeOpacity={0.7}
//     >
//       <Text style={styles.placeName}>{item.placeName}</Text>
//       <Text style={styles.placeAddress}>{item.placeAddress}</Text>
//     </TouchableOpacity>
//   );

//   const handleClearSearch = () => {
//     setSearchText('');
//     setSuggestions([]);
//   };

//   const skipLocation = () => {
//     navigation.replace('DrawerStack', { screen: COMMON_APP_ROUTE_NAME.HomeScreen });
//   };

//   const confirmLocation = () => {
//     dispatch(
//       showAlertWithCallbacks({
//         isVisible: true,
//         headerText: 'Are you sure want to confirm this location?',
//         subHeaderText: `Location: ${locationResponse && locationResponse.formatted_address}`,
//         confirmActionButtonText: 'Yes, Confirm!',
//         allowSkip: true,
//         skipButtonText: 'Close',
//         iconName: 'alert',
//         onConfirm: () => {
//           submitLocation()
//         },
//       }),
//     );
//   };

//   const submitLocation = async () => {
//     try {
//       setSubmitLoading(true);
//       let data: IDealerLocationSetCredentials = {
//         id: 0,
//         dealer_code: userDetailsData.default_dlr_code,
//         depot_code: '',
//         booking_id: 0,
//         latitude: initialLocation.latitude,
//         longitude: initialLocation.longitude,
//         accuracy: initialLocation.accuracy
//       }
//       const response: IDealerLocationSetData = await DealerLocationSet.execute(data);
//       if (response.NoOfRecord > 0) {
//         CommonToastModel('success', response.Msg, 3000);
//       } else {
//         CommonToastModel('error', response.Msg, 3000);
//       }
//     } catch (error: any) {
//       CommonToastModel('error', error.message, 3000);
//     } finally {
//       setSubmitLoading(false);
//     }

//   };

//   return (
//     <View style={styles.container}>
//       <CustomInnerPageHeader
//         navigation={navigation}
//         headerTitle="Location Entry"
//         height={100}
//       />
//       <View style={styles.mainContainer}>
//         <View style={styles.searchContainer}>
//           <View style={{ position: 'relative' }}>
//             <TextInput
//               style={styles.searchInput}
//               placeholder="Search for a location..."
//               value={searchText}
//               onChangeText={(text) => {
//                 setSearchText(text);
//                 handleAutoSuggest(text);
//               }}
//               placeholderTextColor={Colors.textColor}
//             />
//             {searchText && searchText.length > 0 && (
//               <Ionicons name="close-circle-outline" size={24} color={Colors.color_gray} style={{ position: 'absolute', right: 10, top: 10 }} onPress={handleClearSearch} />
//             )}
//           </View>
//           {isLoading && (
//             <View style={{ backgroundColor: Colors.full_white, borderRadius: 8, padding: 5, marginTop: 5 }}>
//               <CustomShimmerEffect count={2} height={50} width="100%" borderRadius={8} marginBottom={5} />
//             </View>
//           )}
//           {!isLoading && suggestions.length > 0 && (
//             <View style={styles.suggestionsContainer}>
//               <FlatList
//                 data={suggestions}
//                 renderItem={renderSuggestionItem}
//                 keyExtractor={(item, index) => index.toString()}
//                 style={styles.suggestionsList}
//               />
//             </View>
//           )}
//         </View>

//         <View style={styles.mapContainer}>
//           <MapplsGL.MapView
//             ref={mapRef}
//             onMapError={error => console.log(error.code + ' ' + error.message)}
//             onRegionWillChange={() => {
//               handleDragStart();
//             }}
//             onRegionDidChange={(region) => {
//               const [longitude, latitude] = region.geometry.coordinates;
//               console.log('longitude', longitude);
//               console.log('latitude', latitude);

//               // Don't process if this is a programmatic update
//               if (isProgrammaticUpdate) {
//                 return;
//               }

//               // Only process if this is a user drag
//               if (isDragging) {
//                 handleDragEnd(latitude, longitude);
//               }
//             }}
//             style={styles.map}
//           >
//             <MapplsGL.Camera
//               key={cameraKey}
//               zoomLevel={18}
//               maxZoomLevel={18}
//               minZoomLevel={15}
//               animationMode={isProgrammaticUpdate ? 'flyTo' : undefined}
//               centerCoordinate={[cameraPosition.longitude, cameraPosition.latitude]}
//             />
//           </MapplsGL.MapView>
//           <View style={styles.pointerFixed}>
//             <LocationMarker size={35} color="#2196F3" />
//           </View>
//           <Pressable style={styles.relocateButton} onPress={() => {
//             getLocation();
//             handleClearSearch();
//           }}>
//             <Ionicons name="locate" size={24} color={Colors.primary_shades_bg} />
//           </Pressable>
//         </View>
//         <View style={styles.locationContainer}>
//           {isLocationLoading ? (
//             <View style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10 }}>
//               <ActivityIndicator size="small" color={Colors.primary_shades_bg} />
//               <Text style={{ ...styles.locationLoader }}>Please wait.. Fetching your current location</Text>
//             </View>
//           ) : (
//             <>
//               <Text style={{ ...styles.locationLoader }}>{locationResponse ? locationResponse.formatted_address : 'Failed to fetch location. Please try again later.'}</Text>
//               <View style={styles.buttonWrapper}>
//                 <View style={styles.buttonContainer}>
//                   <CustomButtons
//                     title="Skip"
//                     onPress={() => skipLocation()}
//                     isAPICall={false}
//                     disabled={submitLoading}
//                     radius={6}
//                     fontSize={12}
//                     paddingVertical={8}
//                     paddingHorizontal={12}
//                     type="Flat"
//                     bgColor={Colors.secondary_tint_bg_4}
//                     fontFamily={Fonts.PoppinsMedium}
//                   />
//                 </View>
//                 <View style={styles.buttonContainer}>
//                   <CustomButtons
//                     title="Confirm Location"
//                     onPress={() => confirmLocation()}
//                     isAPICall={submitLoading}
//                     disabled={submitLoading}
//                     radius={6}
//                     fontSize={12}
//                     paddingVertical={8}
//                     paddingHorizontal={12}
//                     type="Flat"
//                     bgColor={Colors.color_medium_green}
//                     fontFamily={Fonts.PoppinsMedium}
//                   />
//                 </View>
//               </View>
//             </>
//           )}

//         </View>
//       </View>
//       <TMSLoader
//         visible={isLoadingLocation}
//         onClose={() => { }}
//         title={'Loading...'}  >
//       </TMSLoader>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.full_white,
//   },

//   buttonWrapper: {
//     flexDirection: 'row',
//     gap: 8,
//     width: '100%',
//     marginTop: 10,
//   },

//   buttonContainer: {
//     flex: 1,
//   },
//   locationLoader: {
//     fontSize: FontSize.smallFontsSize,
//     fontFamily: Fonts.RobotoRegular,
//     color: Colors.textColor
//   },
//   relocateButton: {
//     position: 'absolute',
//     bottom: 10,
//     right: 10,
//     zIndex: 10,
//     backgroundColor: Colors.full_white,
//     borderRadius: 100,
//     padding: 10,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
//   mainContainer: {
//     flex: 1,
//   },
//   pointerFixed: {
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: [{ translateX: -17.5 }, { translateY: -35 }],
//     // half of marker size to perfectly center (for 35px marker)
//     zIndex: 10,
//   },
//   searchContainer: {
//     position: 'absolute',
//     top: 10,
//     left: 16,
//     right: 16,
//     zIndex: 1000,
//   },
//   searchInput: {
//     backgroundColor: Colors.full_white,
//     borderRadius: 8,
//     padding: 12,
//     fontSize: FontSize.bodyFontsSize,
//     fontFamily: Fonts.RobotoRegular,
//     color: Colors.textColor,
//     borderWidth: 1,
//     borderColor: Colors.color_light_gray,
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
//   loadingText: {
//     textAlign: 'center',
//     marginTop: 8,
//     fontSize: FontSize.smallFontsSize,
//     fontFamily: Fonts.RobotoRegular,
//     color: Colors.textColor,
//   },
//   suggestionsContainer: {
//     backgroundColor: Colors.full_white,
//     borderRadius: 8,
//     marginTop: 4,
//     maxHeight: 200,
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
//   suggestionsList: {
//     borderRadius: 8,
//   },
//   suggestionItem: {
//     padding: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: Colors.color_light_gray,
//   },
//   disabledSuggestion: {
//     opacity: 0.7,
//   },
//   placeName: {
//     fontSize: FontSize.bodyFontsSize,
//     fontFamily: Fonts.RobotoMedium,
//     color: Colors.textColor,
//     marginBottom: 2,
//   },
//   placeAddress: {
//     fontSize: FontSize.smallFontsSize,
//     fontFamily: Fonts.RobotoRegular,
//     color: Colors.lightGreyText,
//   },
//   mapContainer: {
//     flex: 1,
//   },
//   map: {
//     flex: 1,
//   },
//   annotationContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     position: 'relative',
//   },
//   pulseRing: {
//     position: 'absolute',
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: Colors.primary_shades_bg,
//     borderWidth: 2,
//     borderColor: Colors.primary_shades_bg,
//   },
//   locationPointer: {
//     position: 'relative',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   pointerDot: {
//     width: 16,
//     height: 16,
//     borderRadius: 8,
//     backgroundColor: Colors.primary_shades_bg,
//     borderWidth: 3,
//     borderColor: Colors.full_white,
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 4,
//     elevation: 5,
//   },
//   pointerShadow: {
//     position: 'absolute',
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: Colors.primary_shades_bg,
//     opacity: 0.6,
//     top: 20,
//   },
//   locationLabel: {
//     backgroundColor: Colors.full_white,
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 12,
//     marginTop: 8,
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 1,
//     },
//     shadowOpacity: 0.2,
//     shadowRadius: 2,
//     elevation: 3,
//   },
//   locationLabelText: {
//     fontSize: FontSize.smallFontsSize,
//     fontFamily: Fonts.RobotoMedium,
//     color: Colors.textColor,
//   },
//   annotationDot: {
//     width: 12,
//     height: 12,
//     borderRadius: 6,
//     backgroundColor: Colors.primary_shades_bg,
//     borderWidth: 2,
//     borderColor: Colors.full_white,
//   },
//   content: {
//     flex: 1,
//     padding: 16,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: FontSize.headerFontsSize,
//     fontFamily: Fonts.RobotoBold,
//     color: Colors.textColor,
//     textAlign: 'center',
//   },
//   locationContainer: {
//     padding: 16,
//     borderTopWidth: 1,
//     borderColor: Colors.color_light_gray,

//   },
// });

// export default PositionRegistrationWithMap;
