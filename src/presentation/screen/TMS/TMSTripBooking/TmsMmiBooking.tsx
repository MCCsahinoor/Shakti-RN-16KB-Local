// import React, { useEffect, useState, useRef } from 'react';
// import { View, StyleSheet, TouchableOpacity, Text, TextInput, Platform, ScrollView } from 'react-native';
// import MapplsGL from 'mappls-map-react-native';
// import { mapplsKey } from '../../../../infrastructure/adopter/BaseUrl/BaseUrl';
// import { Colors, Fonts } from '../../../theme/theme';
// import FontAwesome from 'react-native-vector-icons/FontAwesome';
// import { useNavigation } from '@react-navigation/native';
// import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
// import AutocompleteSearch from './Components/autocompliteSearch';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import LinearGradient from 'react-native-linear-gradient';
// import CustomButton from '../../../components/AllInputs/CustomButtons';
// import { CommonToastModel } from '../../../utils/ToastMessageModel';
// import LocationMarker from '../../PositionRegistrationWithMap/pointer';
// import TMSLoader from './Components/TMSLoader';
// import PointerWithCount from '../../../components/svg/pointerWithCount';
// import CustomFullPageModal from '../../../components/CustomFullPageModal';
// import TripDetailsEntry from './Components/TripDetailsEntry';

// // Initialize Map My India SDK
// MapplsGL.setMapSDKKey(mapplsKey.MapSDKKey);
// MapplsGL.setRestAPIKey(mapplsKey.RestAPIKey);
// MapplsGL.setAtlasClientId(mapplsKey.ClientId);
// MapplsGL.setAtlasClientSecret(mapplsKey.ClientSecret);

// export interface ILocationResponse {
//   area: string;
//   city: string;
//   district: string;
//   formatted_address: string;
//   houseName: string;
//   houseNumber: string;
//   isRooftop: boolean;
//   lat: number;
//   lng: number;
//   locality: string;
//   pincode: string;
//   poi: string;
//   poi_dist: string;
//   state: string;
//   street: string;
//   street_dist: string;
//   subDistrict: string;
//   subLocality: string;
//   subSubLocality: string;
//   village: string;
//   mapplsPin: string;
// }

// export interface IRouteResponse {
//   code: string;
//   waypoints: Array<{
//     name: string;
//     location: [number, number];
//     distance: number;
//     hint: string;
//   }>;
//   routes: Array<{
//     distance: number;
//     duration: number;
//     geometry: string;
//     weight: number;
//     weight_name: string;
//     legs: Array<{
//       distance: number;
//       duration: number;
//       summary: string;
//       steps: any[];
//       weight: number;
//     }>;
//     routeOptions: {
//       baseUrl: string;
//       user: string;
//       profile: string;
//       resource: string;
//       coordinates: string[];
//       geometries: string;
//       overview: string;
//       isSort: boolean;
//     };
//   }>;
// }

// const TmsMmiBooking: React.FC = () => {

//   const navigation = useNavigation<any>();
//   const mapRef = useRef<any>(null);
//   const [selectedOriginLocation, setSelectedOriginLocation] = useState<ILocationResponse | null>(null);
//   const [selectedWaypointsLocation, setSelectedWaypointsLocation] = useState<ILocationResponse[]>([]);
//   const [selectedDestinationLocation, setSelectedDestinationLocation] = useState<ILocationResponse | null>(null);
//   const [routeData, setRouteData] = useState<IRouteResponse | null>(null);
//   const [routeCoordinates, setRouteCoordinates] = useState<number[][]>([]);
//   const [cameraCenter, setCameraCenter] = useState<[number, number]>([77.2090, 28.6139]);
//   const [cameraZoom, setCameraZoom] = useState<number>(12);
//   const [isResetAlert, setIsResetAlert] = useState<boolean>(false);
//   const [isLoadingLocation, setIsLoadingLocation] = useState<boolean>(false);
//   const [bookingDetailsModal, setBookingDetailsModal] = useState<boolean>(false);
//   const [bookingPointDetails, setBookingPointDetails] = useState<any>({});

//   // Function to decode polyline6 geometry
//   const decodePolyline6 = (encoded: string): number[][] => {
//     const coordinates: number[][] = [];
//     let index = 0;
//     let lat = 0;
//     let lng = 0;

//     while (index < encoded.length) {
//       let shift = 0;
//       let result = 0;
//       let b: number;

//       do {
//         b = encoded.charCodeAt(index++) - 63;
//         result |= (b & 0x1f) << shift;
//         shift += 5;
//       } while (b >= 0x20);

//       const dlat = ((result & 1) !== 0 ? ~(result >> 1) : (result >> 1));
//       lat += dlat;

//       shift = 0;
//       result = 0;

//       do {
//         b = encoded.charCodeAt(index++) - 63;
//         result |= (b & 0x1f) << shift;
//         shift += 5;
//       } while (b >= 0x20);

//       const dlng = ((result & 1) !== 0 ? ~(result >> 1) : (result >> 1));
//       lng += dlng;

//       coordinates.push([lng / 1e6, lat / 1e6]);
//     }

//     return coordinates;
//   };

//   const redirect = () => {
//     if (navigation.canGoBack()) {
//       navigation.goBack();
//     } else {
//       navigation.navigate('DrawerStack', { screen: COMMON_APP_ROUTE_NAME.HomeScreen });
//     }
//   };

//   const handleSearchLocationResponse = (location: any, type: string) => {
//     console.log("location", location)
//     if (type === 'origin' && location) {
//       setSelectedOriginLocation(location);
//     } else if (type === 'destination' && location) {
//       setSelectedDestinationLocation(location)
//     } else if (type === 'waypoints' && location) {
//       setSelectedWaypointsLocation(prevWaypoints => [...prevWaypoints, location])
//     }
//   };

//   useEffect(() => {
//     if (selectedOriginLocation && selectedDestinationLocation) {
//       setIsLoadingLocation(true);
//       if (selectedWaypointsLocation) {
//         const mapplsPins = selectedWaypointsLocation.map(item => item.mapplsPin);
//         calculateRoute(selectedOriginLocation.mapplsPin, selectedDestinationLocation.mapplsPin, mapplsPins)
//       } else {
//         calculateRoute(selectedOriginLocation.mapplsPin, selectedDestinationLocation.mapplsPin)
//       }
//     }
//   }, [selectedOriginLocation, selectedWaypointsLocation, selectedDestinationLocation])

//   const calculateRoute = (origin: string, destination: string, waypoint?: string[]) => {
//     const directionParams: any = {
//       origin: origin,
//       destination: destination,
//       profile: 'driving',
//       overview: MapplsGL.RestApi.DirectionsCriteria.OVERVIEW_FULL,
//     };
//     if (waypoint && waypoint.length > 0) {
//       directionParams.waypoints = waypoint;
//     }

//     MapplsGL.RestApi.direction(directionParams).then(response => {
//       setIsLoadingLocation(false);
//       // console.log("response", response)
//       // Convert the response to match our interface
//       const routeResponse: IRouteResponse = {
//         code: response.code || 'Ok',
//         waypoints: response.waypoints?.map(wp => ({
//           name: wp.name || '',
//           location: [wp.location[0], wp.location[1]] as [number, number],
//           distance: (wp as any).distance || 0,
//           hint: (wp as any).hint || ''
//         })) || [],
//         routes: response.routes?.map(route => ({
//           distance: route.distance || 0,
//           duration: route.duration || 0,
//           geometry: route.geometry || '',
//           weight: route.weight || 0,
//           weight_name: route.weight_name || '',
//           legs: route.legs?.map(leg => ({
//             distance: leg.distance || 0,
//             duration: leg.duration || 0,
//             summary: leg.summary || '',
//             steps: leg.steps || [],
//             weight: (leg as any).weight || 0
//           })) || [],
//           routeOptions: {
//             baseUrl: route.routeOptions?.baseUrl || '',
//             user: route.routeOptions?.user || '',
//             profile: route.routeOptions?.profile || '',
//             resource: route.routeOptions?.resource || '',
//             coordinates: route.routeOptions?.coordinates || [],
//             geometries: route.routeOptions?.geometries || '',
//             overview: route.routeOptions?.overview || '',
//             isSort: route.routeOptions?.isSort || false
//           }
//         })) || []
//       };
//       setRouteData(routeResponse);

//       // Decode the polyline6 geometry
//       if (response.routes && response.routes.length > 0) {
//         const coordinates = decodePolyline6(response.routes[0].geometry);
//         setRouteCoordinates(coordinates);

//         // Calculate center and zoom to show the entire route
//         if (coordinates.length > 0) {
//           const bounds = coordinates.reduce((acc, coord) => {
//             return {
//               northEast: [
//                 Math.max(acc.northEast[0], coord[0]),
//                 Math.max(acc.northEast[1], coord[1])
//               ],
//               southWest: [
//                 Math.min(acc.southWest[0], coord[0]),
//                 Math.min(acc.southWest[1], coord[1])
//               ]
//             };
//           }, {
//             northEast: [coordinates[0][0], coordinates[0][1]],
//             southWest: [coordinates[0][0], coordinates[0][1]]
//           });

//           // Calculate center point
//           const centerLng = (bounds.northEast[0] + bounds.southWest[0]) / 2;
//           const centerLat = (bounds.northEast[1] + bounds.southWest[1]) / 2;

//           // Calculate appropriate zoom level based on bounds
//           const lngDiff = bounds.northEast[0] - bounds.southWest[0];
//           const latDiff = bounds.northEast[1] - bounds.southWest[1];
//           const maxDiff = Math.max(lngDiff, latDiff);

//           // Simple zoom calculation - adjust these values based on your needs
//           let zoom = 10;
//           if (maxDiff > 0.1) zoom = 9;
//           else if (maxDiff > 0.05) zoom = 10;
//           else if (maxDiff > 0.02) zoom = 11;
//           else if (maxDiff > 0.01) zoom = 11;
//           else if (maxDiff > 0.005) zoom = 12;
//           else zoom = 12;

//           setCameraCenter([centerLng, centerLat]);
//           setCameraZoom(zoom);
//         }
//       }
//     }).catch(error => {
//       setIsLoadingLocation(false);
//       console.log("error", error)
//     });
//   }

//   const resetAction = () => {
//     setSelectedOriginLocation(null)
//     setSelectedWaypointsLocation([])
//     setSelectedDestinationLocation(null)
//     setRouteData(null)
//     setRouteCoordinates([])
//     setCameraCenter([77.2090, 28.6139])
//     setCameraZoom(12)
//     setIsResetAlert(true)
//     setTimeout(() => {
//       setIsResetAlert(false)
//     }, 3000)
//   }

//   const confirmAction = () => {
//     console.log("routeData", routeData)

//     // console.log("selectedOriginLocation", selectedOriginLocation)
//     // console.log("selectedWaypointsLocation", selectedWaypointsLocation)
//     // console.log("selectedDestinationLocation", selectedDestinationLocation)
//     if (!selectedOriginLocation && !selectedDestinationLocation && !routeData) {
//       CommonToastModel('error', 'Please select trip origin and destination', 3000);
//       return;
//     }

//     if (selectedOriginLocation && selectedDestinationLocation && routeData) {
//       const meters = routeData.routes[0].distance; // example value in meters
//       let km = meters / 1000;
//       if (km < 1) km = 1;
//       km = Math.round(km);
//       console.log("km", km)

//       var dtlObjArray = new Array();
//       // for origin
//       var dtlObj: any = new Object();
//       dtlObj.location_seq = 1;
//       dtlObj.place_id = selectedOriginLocation.mapplsPin;
//       dtlObj.latitude = selectedOriginLocation.lat.toString();
//       dtlObj.longitude = selectedOriginLocation.lng.toString();
//       dtlObj.alt = '0';
//       dtlObj.address = selectedOriginLocation.formatted_address;
//       dtlObj.typ = 'origin';
//       dtlObjArray.push(dtlObj);
//       // for waypoints
//       if (selectedWaypointsLocation && selectedWaypointsLocation.length > 0) {
//         for (let i = 0; i < selectedWaypointsLocation.length; i++) {
//           var dtlObj: any = new Object();
//           dtlObj.location_seq = i + 2;
//           dtlObj.place_id = selectedWaypointsLocation[i].mapplsPin;
//           dtlObj.latitude = selectedWaypointsLocation[i].lat.toString();
//           dtlObj.longitude = selectedWaypointsLocation[i].lng.toString();
//           dtlObj.alt = '0';
//           dtlObj.address = selectedWaypointsLocation[i].formatted_address;
//           dtlObj.typ = 'waypoints';
//           dtlObjArray.push(dtlObj);
//         }
//       }
//       // for destination
//       var dtlObj: any = new Object();
//       dtlObj.location_seq = selectedWaypointsLocation.length + 2;
//       dtlObj.place_id = selectedDestinationLocation.mapplsPin;
//       dtlObj.latitude = selectedDestinationLocation.lat.toString();
//       dtlObj.longitude = selectedDestinationLocation.lng.toString();
//       dtlObj.alt = '0';
//       dtlObj.address = selectedDestinationLocation.formatted_address;
//       dtlObj.typ = 'destination';
//       dtlObjArray.push(dtlObj);

//       const mainData = {
//         trip_distance: km || 0,
//         trip_data: dtlObjArray
//       }
//       setBookingPointDetails(mainData);
//       setBookingDetailsModal(true);

//     }

//   }

//   return (
//     <SafeAreaProvider>
//       {/* // HEADER SECTION */}
//       <LinearGradient
//         useAngle={true}
//         colors={['#FED36B', '#FEB159',]}
//         style={styles.headerGradient}
//       >
//         <View style={styles.headerContainer}>
//           <View style={styles.headerTitleContainer}>
//             <TouchableOpacity style={styles.menuButton} onPress={redirect}>
//               <FontAwesome name="reply" size={15} color={Colors.full_white} />
//             </TouchableOpacity>
//             <Text style={styles.title}>Trip Booking</Text>
//           </View>
//           <View style={styles.searchContainer}>
//             <AutocompleteSearch placeholder="Search for an origin" type="origin" resetOrigin={isResetAlert} searchLocationResponse={handleSearchLocationResponse} />
//             {selectedOriginLocation && selectedDestinationLocation && (
//               <AutocompleteSearch placeholder="Add Waypoints." type="waypoints" resetWaypoints={isResetAlert} searchLocationResponse={handleSearchLocationResponse} />
//             )}
//             <AutocompleteSearch placeholder="Search for a destination." type="destination" resetDestination={isResetAlert} searchLocationResponse={handleSearchLocationResponse} />
//           </View>
//         </View>
//       </LinearGradient>

//       {/* // MAP SECTION */}
//       <View style={styles.container}>
//         <MapplsGL.MapView
//           ref={mapRef}
//           style={styles.map}
//           onMapError={error => console.log(error.code + ' ' + error.message)}
//           logoEnabled={true}
//           attributionEnabled={true}
//           compassEnabled={true}
//           zoomEnabled={true}
//           scrollEnabled={true}
//           pitchEnabled={true}
//           rotateEnabled={true}
//         >
//           <MapplsGL.Camera
//             zoomLevel={cameraZoom}
//             centerCoordinate={cameraCenter}
//             animationDuration={1000}
//           />

//           {/* Origin Marker */}
//           {selectedOriginLocation && (
//             <MapplsGL.PointAnnotation
//               id="origin"
//               coordinate={[selectedOriginLocation.lng, selectedOriginLocation.lat]}
//             >
//               <LocationMarker size={35} color="#2196F3" />
//             </MapplsGL.PointAnnotation>
//           )}

//           {/* Waypoint Markers */}
//           {selectedWaypointsLocation.map((waypoint, index) => (
//             <MapplsGL.PointAnnotation
//               key={`waypoint-${index}`}
//               id={`waypoint-${index}`}
//               coordinate={[waypoint.lng, waypoint.lat]}
//             >
//               {/* <View style={styles.waypointMarker}>
//                 <Text style={styles.waypointText}>{index + 1}</Text>
//               </View> */}
//               <PointerWithCount size={20} text={(index + 1).toString()} color="rgb(7,69,150)" />
//             </MapplsGL.PointAnnotation>
//           ))}

//           {/* Destination Marker */}
//           {selectedDestinationLocation && (
//             <MapplsGL.PointAnnotation
//               id="destination"
//               coordinate={[selectedDestinationLocation.lng, selectedDestinationLocation.lat]}
//             >
//               <LocationMarker size={35} color="rgb(238,0,8)" />
//             </MapplsGL.PointAnnotation>
//           )}

//           {routeCoordinates.length > 0 && (
//             <MapplsGL.ShapeSource
//               id="routeSource"
//               shape={{
//                 type: 'Feature',
//                 properties: {},
//                 geometry: {
//                   type: 'LineString',
//                   coordinates: routeCoordinates,
//                 },
//               }}
//             >
//               <MapplsGL.LineLayer
//                 id="routeLine"
//                 style={{
//                   lineColor: Colors.RedColor,
//                   lineWidth: 4,
//                   lineOpacity: 0.8,
//                 }}
//               />
//             </MapplsGL.ShapeSource>
//           )}
//         </MapplsGL.MapView>
//       </View>

//       {/* // FIXED BUTTON SECTION */}
//       <View style={styles.fixedButton}>
//         <View style={styles.resetButtonContainer}>
//           <CustomButton
//             title={'Reset'}
//             onPress={() => resetAction()}
//             type={'Flat'}
//             key={'skip'}
//             paddingVertical={10}
//             paddingHorizontal={5}
//             fontSize={13}
//             disabled={false}
//             bgColor={Colors.primary_shades_bg_5}
//             isAPICall={false}
//             radius={0}
//             useGradient={true}
//             gradientColors={[
//               Colors.primary_shades_bg_2,
//               Colors.primary_shades_bg_5,
//             ]}
//             iconName='refresh'
//             iconFamily='FontAwesome'
//             iconPosition='left'
//           />
//         </View>
//         <View style={styles.bookingButtonContainer}>
//           <CustomButton
//             title={'Add Booking Details'}
//             onPress={() => confirmAction()}
//             type={'Flat'}
//             key={'skip'}
//             paddingVertical={10}
//             paddingHorizontal={5}
//             fontSize={13}
//             disabled={false}
//             bgColor={Colors.primary_shades_bg_5}
//             isAPICall={false}
//             radius={0}
//             useGradient={true}
//             gradientColors={[
//               Colors.color_medium_green,
//               Colors.color_switch_thumbF,
//             ]}
//             iconName='plus'
//             iconFamily='FontAwesome'
//             iconPosition='left'
//           />
//         </View>
//       </View>
//       <TMSLoader
//         visible={isLoadingLocation}
//         onClose={() => { }}
//         title={'Loading...'}  >
//       </TMSLoader>

//       <CustomFullPageModal
//         visible={bookingDetailsModal}
//         onClose={() => setBookingDetailsModal(false)}
//         title={'Booking Details'}
//         headerIconFamily="Ionicons"
//         headerIconName="car-outline"
//         themeOne={'#FDC02E'}
//         themeTwo={'#FED36B'}
//         textTheme={'#236561'}>
//         <TripDetailsEntry
//           details={bookingPointDetails}
//           closeBookingModal={() => setBookingDetailsModal(false)}
//           navigation={navigation}
//         />
//       </CustomFullPageModal>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     position: 'relative',
//     zIndex: 1,
//     overflow: 'visible',
//   },
//   map: {
//     flex: 1,
//     zIndex: -1
//   },
//   headerGradient: {
//     borderBottomLeftRadius: 10,
//     borderBottomRightRadius: 10,
//     position: 'relative',
//     zIndex: 10,
//     overflow: 'visible',
//   },
//   fixedButton: {
//     backgroundColor: Colors.full_white,
//     display: 'flex',
//     flexDirection: 'row',
//     alignItems: 'center',
//     alignContent: 'center',
//     justifyContent: 'space-between',
//   },
//   resetButtonContainer: {
//     width: '29.5%',
//   },
//   bookingButtonContainer: {
//     width: '70%',
//   },
//   headerTitleContainer: {
//     flexDirection: 'row',
//     justifyContent: 'flex-start',
//     alignItems: 'center',
//     alignContent: 'center',
//   },
//   title: {
//     fontSize: 16,
//     color: '#00000090',
//     textAlign: 'left',
//     fontFamily: Fonts.PoppinsSemiBold,
//     lineHeight: 24,
//     marginLeft: 10,
//   },
//   headerContainer: {
//     paddingHorizontal: 10,
//     width: '100%',
//     position: 'relative',
//     zIndex: 10,
//     paddingTop: Platform.OS === 'android' ? 30 : 60,
//   },
//   searchContainer: {
//     width: '100%',
//     paddingBottom: 5,
//     paddingTop: 10,
//     overflow: 'visible',
//   },
//   searchInput: {
//     backgroundColor: Colors.full_white,
//     borderRadius: 8,
//     padding: 8,
//     fontSize: 13,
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
//   menuButton: {
//     padding: 8,
//     borderRadius: 8,
//     backgroundColor: '#00000070',
//   },
//   containerAction: {
//     position: 'absolute',
//     top: 100,
//     right: 20,
//     backgroundColor: '#00000070',
//     padding: 10,
//     borderRadius: 8,
//   },
//   originMarker: {
//     width: 24,
//     height: 24,
//     borderRadius: 12,
//     backgroundColor: '#10B981',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 2,
//     borderColor: 'white',
//   },
//   destinationMarker: {
//     width: 24,
//     height: 24,
//     borderRadius: 12,
//     backgroundColor: '#EF4444',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 2,
//     borderColor: 'white',
//   },
//   waypointMarker: {
//     width: 20,
//     height: 20,
//     borderRadius: 10,
//     backgroundColor: '#F59E0B',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 2,
//     borderColor: 'white',
//   },
//   waypointText: {
//     color: 'white',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
// });

// export default TmsMmiBooking;
