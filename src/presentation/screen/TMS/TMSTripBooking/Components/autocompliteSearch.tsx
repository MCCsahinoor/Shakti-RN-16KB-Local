// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
// import { Colors, Fonts, FontSize } from '../../../../theme/theme';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import CustomShimmerEffect from '../../../../components/CustomShimmerEffect';
// import { CommonToastModel } from '../../../../utils/ToastMessageModel';
// import MapplsGL from 'mappls-map-react-native';
// import { mapplsKey } from '../../../../../infrastructure/adopter/BaseUrl/BaseUrl';

// MapplsGL.setMapSDKKey(mapplsKey.MapSDKKey);//place your mapsdkKey
// MapplsGL.setRestAPIKey(mapplsKey.RestAPIKey);//your restApiKey
// MapplsGL.setAtlasClientId(mapplsKey.ClientId);//your atlasClientId key
// MapplsGL.setAtlasClientSecret(mapplsKey.ClientSecret); //your atlasClientSecret key

// interface AutocompleteSearchProps {
//     placeholder: string;
//     type: string;
//     searchLocationResponse: (location: any, type: string) => void;
//     resetOrigin?: boolean;
//     resetWaypoints?: boolean;
//     resetDestination?: boolean;
// }

// interface SuggestionItem {
//     placeName: string;
//     placeAddress: string;
//     mapplsPin: string;
//     orderIndex: number;
// }

// const AutocompleteSearch: React.FC<AutocompleteSearchProps> = ({ placeholder, type, searchLocationResponse, resetOrigin, resetWaypoints, resetDestination }) => {

//     const [searchText, setSearchText] = useState('');
//     const [isLoading, setIsLoading] = useState(false);
//     const [suggestions, setSuggestions] = useState<SuggestionItem[]>([]);
//     const [isLocationLoading, setIsLocationLoading] = useState<boolean>(false);
//     const [isProcessingSuggestion, setIsProcessingSuggestion] = useState<boolean>(false);

//     useEffect(() => {
//         if (resetOrigin || resetWaypoints || resetDestination) {
//             setSearchText('');
//             setSuggestions([]);
//         }
//     }, [resetOrigin, resetWaypoints, resetDestination]);

//     const handleClearSearch = () => {
//         setSearchText('');
//     };

//     const handleAutoSuggest = async (text: string) => {
//         if (text.length < 3) {
//             setSuggestions([]);
//             return;
//         }
//         setIsLoading(true);
//         try {
//             setSuggestions([]);
//             const response = await MapplsGL.RestApi.autoSuggest({ query: text });
//             if (response && response.suggestedLocations) {
//                 const formattedSuggestions: SuggestionItem[] = response.suggestedLocations.map((item: any) => ({
//                     placeName: item.placeName || '',
//                     placeAddress: item.placeAddress || '',
//                     mapplsPin: item.mapplsPin || '',
//                     orderIndex: item.orderIndex,
//                 }));
//                 setSuggestions(formattedSuggestions);
//             } else {
//                 setSuggestions([]);
//             }
//         } catch (error) {
//             CommonToastModel('error', `Auto-suggest error: ${error}`, 3000);
//             setSuggestions([]);
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     const handleSuggestionSelect = async (item: SuggestionItem) => {
//         if (isProcessingSuggestion) {
//             return;
//         }
//         setIsProcessingSuggestion(true);
//         setSearchText(item.placeName);
//         try {
//             setIsLocationLoading(true);
//             const response = await MapplsGL.RestApi.placeDetail({ mapplsPin: item.mapplsPin });
//             if (response && response.latitude && response.longitude) {
//                 getReverseGeocode(response.latitude, response.longitude, item.mapplsPin);
//                 setSuggestions([]);
//             } else {
//                 CommonToastModel('error', "No geocoding results found", 3000);
//             }
//         } catch (error: any) {
//             CommonToastModel('error', error.message, 3000);
//         } finally {
//             setIsLocationLoading(false);
//             setTimeout(() => {
//                 setIsProcessingSuggestion(false);
//             }, 500);
//         }
//     };

//     const getReverseGeocode = async (latitude: number, longitude: number, eLoc: string) => {
//         MapplsGL.RestApi.reverseGeocode({ latitude: latitude, longitude: longitude }).then(response => {
//             if (response && response.responseCode === 200) {
//                 if (response && response.results && response.results.length > 0) {
//                     searchLocationResponse({ ...response.results[0], mapplsPin: eLoc }, type);
//                 } else {
//                     searchLocationResponse(null, type);
//                 }
//             }
//         }).catch(error => {
//             CommonToastModel('error', error.message, 3000);
//         }).finally(() => {
//             setIsLocationLoading(false);
//         });
//     }

//     const renderSuggestionItem = ({ item }: { item: SuggestionItem }) => (
//         <TouchableOpacity
//             style={[styles.suggestionItem, (isLocationLoading || isProcessingSuggestion) && styles.disabledSuggestion]}
//             onPress={() => !isLocationLoading && !isProcessingSuggestion && handleSuggestionSelect(item)}
//             disabled={isLocationLoading || isProcessingSuggestion}
//             activeOpacity={0.7}
//         >
//             <Text style={styles.placeName}>{item.placeName}</Text>
//             <Text style={styles.placeAddress}>{item.placeAddress}</Text>
//         </TouchableOpacity>
//     );

//     return (
//         <View>
//             <View style={{ position: 'relative', marginBottom: 5 }}>
//                 <View style={styles.inputContainer}>
//                     <Ionicons name={type === 'origin' ? 'locate-outline' : type === 'waypoints' ? 'pin-outline' : 'location-outline'} size={20} color={Colors.primary_shades_bg} style={styles.locationIcon} />
//                     <TextInput
//                         style={styles.searchInput}
//                         placeholder={placeholder}
//                         value={searchText}
//                         onChangeText={(text) => {
//                             setSearchText(text);
//                             handleAutoSuggest(text);
//                         }}
//                         placeholderTextColor={Colors.placeHolderColor}
//                     />
//                     {searchText && searchText.length > 0 && (
//                         <Ionicons name="close-circle-outline" size={20} color={Colors.color_gray} style={styles.clearIcon} onPress={handleClearSearch} />
//                     )}
//                 </View>
//             </View>
//             <View style={{ position: 'relative', zIndex: 10, overflow: 'visible' }}>
//                 <View style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 1000 }}>
//                     {isLoading && (
//                         <View style={{ backgroundColor: Colors.full_white, borderRadius: 8, padding: 5, marginTop: 5 }}>
//                             <CustomShimmerEffect count={2} height={50} width="100%" borderRadius={8} marginBottom={5} />
//                         </View>
//                     )}
//                     {!isLoading && suggestions.length > 0 && (
//                         <View style={styles.suggestionsContainer}>
//                             <FlatList
//                                 data={suggestions}
//                                 renderItem={renderSuggestionItem}
//                                 keyExtractor={(item, index) => index.toString()}
//                                 style={styles.suggestionsList}
//                             />
//                         </View>
//                     )}
//                 </View>
//             </View>

//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     suggestionItem: {
//         padding: 12,
//         borderBottomWidth: 1,
//         borderBottomColor: Colors.color_light_gray,
//     },
//     suggestionsList: {
//         borderRadius: 8,
//     },
//     placeName: {
//         fontSize: FontSize.bodyFontsSize,
//         fontFamily: Fonts.RobotoMedium,
//         color: Colors.textColor,
//         marginBottom: 2,
//     },
//     disabledSuggestion: {
//         opacity: 0.7,
//     },
//     placeAddress: {
//         fontSize: FontSize.smallFontsSize,
//         fontFamily: Fonts.RobotoRegular,
//         color: Colors.lightGreyText,
//     },
//     text: {
//         fontSize: 16,
//         fontWeight: 'bold',
//     },
//     inputContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         backgroundColor: Colors.full_white,
//         borderRadius: 8,
//         borderWidth: 1,
//         borderColor: Colors.color_light_gray,
//         shadowColor: '#000',
//         shadowOffset: {
//             width: 0,
//             height: 2,
//         },
//         shadowOpacity: 0.25,
//         shadowRadius: 3.84,
//         elevation: 5,
//     },
//     locationIcon: {
//         marginLeft: 8,
//         marginRight: 0,
//     },
//     searchInput: {
//         flex: 1,
//         padding: 8,
//         fontSize: 13,
//         fontFamily: Fonts.RobotoRegular,
//         color: Colors.textColor,
//         backgroundColor: 'transparent',
//     },
//     clearIcon: {
//         marginRight: 12,
//     },
//     suggestionsContainer: {
//         backgroundColor: Colors.full_white,
//         borderRadius: 8,
//         marginTop: 4,
//         maxHeight: 200,
//         shadowColor: '#000',
//         shadowOffset: {
//             width: 0,
//             height: 2,
//         },
//         shadowOpacity: 0.25,
//         shadowRadius: 3.84,
//         elevation: 5,
//     },
// });

// export default AutocompleteSearch;
