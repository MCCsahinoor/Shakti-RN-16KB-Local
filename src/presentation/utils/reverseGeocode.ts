// import MapplsGL from 'mappls-map-react-native';
// import { CommonToastModel } from './ToastMessageModel';

// export interface LocationResult {
//   // Add the properties that your location response contains
//   // This is a basic structure - adjust based on your actual response
//   [key: string]: any;
// }

// export interface ReverseGeocodeParams {
//   latitude: number;
//   longitude: number;
//   onSuccess?: (location: LocationResult | null) => void;
//   onError?: (error: any) => void;
//   showToast?: boolean;
// }

// /**
//  * Common utility function for reverse geocoding using MapplsGL
//  * @param params - Parameters for reverse geocoding
//  * @returns Promise that resolves with the location result
//  */
// export const reverseGeocode = async (params: ReverseGeocodeParams): Promise<LocationResult | null> => {
//   const { latitude, longitude, onSuccess, onError, showToast = true } = params;

//   try {
//     // Check if MapplsGL is available
//     if (typeof MapplsGL === 'undefined' || !MapplsGL.RestApi) {
//       throw new Error('MapplsGL is not available');
//     }

//     const response = await MapplsGL.RestApi.reverseGeocode({ 
//       latitude: parseFloat(latitude.toString()), 
//       longitude: parseFloat(longitude.toString()) 
//     });

//     if (response && response.responseCode === 200) {
//       if (response && response.results && response.results.length > 0) {
//         const locationResult = response.results[0];
        
//         // Call success callback if provided
//         if (onSuccess) {
//           onSuccess(locationResult);
//         }
        
//         return locationResult;
//       } else {
//         // Call success callback with null if no results
//         if (onSuccess) {
//           onSuccess(null);
//         }
        
//         return null;
//       }
//     } else {
//       throw new Error('Invalid response from reverse geocoding API');
//     }
//   } catch (error: any) {
//     const errorMessage = error?.message || 'Reverse geocoding failed';
    
//     // Show toast if enabled
//     if (showToast) {
//       CommonToastModel('error', errorMessage, 3000);
//     }
    
//     // Call error callback if provided
//     if (onError) {
//       onError(error);
//     }
    
//     throw error;
//   }
// };

// /**
//  * Simplified version that only requires coordinates
//  * @param latitude - Latitude coordinate
//  * @param longitude - Longitude coordinate
//  * @returns Promise that resolves with the location result
//  */
// export const reverseGeocodeSimple = async (
//   latitude: number, 
//   longitude: number
// ): Promise<LocationResult | null> => {
//   return reverseGeocode({ latitude, longitude });
// };
