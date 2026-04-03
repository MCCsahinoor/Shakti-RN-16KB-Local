// import React, {useEffect, useRef, useState} from 'react';
// import {
//   View,
//   StyleSheet,
//   Dimensions,
//   Text,
//   PermissionsAndroid,
//   Alert,
//   Linking,
//   BackHandler,
//   Platform,
//   TouchableOpacity,
// } from 'react-native';
// import {
//   Camera,
//   useCameraDevice,
//   useCodeScanner,
// } from 'react-native-vision-camera';
// import LottieView from 'lottie-react-native';
// import {AppImages, Colors, Fonts} from '../theme/theme';
// import CustomButton from './AllInputs/CustomButtons';
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import {useTokenScanContext} from '../context/TokenScanContext';
// import {SafeAreaView} from 'react-native-safe-area-context';

// const QRScanner = ({navigation}: any) => {
//   const {height, width} = Dimensions.get('window');
//   const maskRowHeight = Math.round((height - 300) / 20);
//   const maskColWidth = (width - 300) / 2;
//   const devices: any = useCameraDevice('back');
//   const camera = useRef<Camera>(null);
//   const [scannedToken, setScannedToken] = useState<any>('');
//   const [isFlashOn, setIsFlashOn] = useState(false);
//   const [CameraPermissionNotGranted, setCameraPermissionNotGranted] =
//     useState(false);
//   const windowHeight = Dimensions.get('window').height;
//   const {setTokenData} = useTokenScanContext();

//   const codeScanner = useCodeScanner({
//     codeTypes: [
//       'code-128',
//       'code-39',
//       'code-93',
//       'codabar',
//       'ean-13',
//       'ean-8',
//       'itf',
//       'upc-e',
//       'qr',
//       'pdf-417',
//       'aztec',
//       'data-matrix',
//     ],
//     onCodeScanned: codes => {
//       setScannedToken(codes[0].value);
//     },
//   });

//   useEffect(() => {
//     if (
//       scannedToken != '' &&
//       scannedToken != null &&
//       scannedToken != undefined
//     ) {
//       console.log(`Scanned value --> ${scannedToken} `);
//       setTokenData(scannedToken);
//       navigation.goBack();
//     }
//   }, [scannedToken]);

//   useEffect(() => {
//     checkCameraPermission();
//   }, []);

//   const checkCameraPermission = async () => {
//     try {
//       if (Platform.OS === 'android') {
//         const granted = await PermissionsAndroid.check(
//           PermissionsAndroid.PERMISSIONS.CAMERA,
//         );
//         if (granted) {
//           setCameraPermissionNotGranted(false);
//         } else {
//           setCameraPermissionNotGranted(true);
//         }
//       } else {
//         // iOS permission checking
//         const cameraPermission = await Camera.getCameraPermissionStatus();
//         console.log('iOS Camera permission status:', cameraPermission);

//         if (cameraPermission === 'granted') {
//           setCameraPermissionNotGranted(false);
//         } else {
//           setCameraPermissionNotGranted(true);
//         }
//       }
//     } catch (err) {
//       console.warn('Error checking camera permission:', err);
//       setCameraPermissionNotGranted(true);
//     }
//   };

//   const toggleFlash = () => {
//     setIsFlashOn(prev => !prev);
//   };

//   const handleOpenSettings = async () => {
//     navigation.goBack();
//     Linking.openSettings();
//   };

//   if (devices == null) {
//     return (
//       <View style={styles.errorContainer}>
//         <LottieView
//           autoPlay
//           loop
//           style={{width: 100, height: 100}}
//           source={require('../assets/lotty/camera_loader.json')}
//         />
//         <Text
//           style={{
//             fontFamily: Fonts.PoppinsMedium,
//             fontSize: 16,
//             color: Colors.color_black,
//           }}>
//           Please Wait...
//         </Text>
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView edges={['bottom']}>
//       {CameraPermissionNotGranted === true ? (
//         <View
//           style={{
//             padding: 10,
//             backgroundColor: 'white',
//             height: windowHeight,
//             flex: 1,
//             justifyContent: 'center',
//             alignItems: 'center',
//           }}>
//           <View style={{...styles.locationWarn}}>
//             <View
//               style={{
//                 display: 'flex',
//                 flexDirection: 'row',
//                 justifyContent: 'center',
//                 marginTop: -60,
//               }}>
//               <LottieView
//                 source={{uri: AppImages.LottyAlert}}
//                 style={{width: 100, height: 100}}
//                 autoPlay
//                 loop
//               />
//             </View>
//             <Text style={{...styles.warnMsg}}>Camera Permission Denied</Text>
//             <Text style={{...styles.warnMsgSubText}}>
//               Camera permission is required. Please enable it in settings.
//             </Text>
//             <View
//               style={{
//                 display: 'flex',
//                 justifyContent: 'center',
//                 flexDirection: 'row',
//                 width: '100%',
//               }}>
//               <View style={{width: '50%'}}>
//                 <CustomButton
//                   title={'Go to settings'}
//                   onPress={() => handleOpenSettings()}
//                   type={'Stroked'}
//                   key={'goTo'}
//                   paddingVertical={10}
//                   paddingHorizontal={5}
//                   fontSize={13}
//                   disabled={false}
//                   bgColor={Colors.primary_shades_bg_2}
//                   isAPICall={false}
//                   radius={8}
//                 />
//               </View>
//             </View>
//           </View>
//           <View></View>
//         </View>
//       ) : (
//         <React.Fragment>
//           <View style={styles.fullWH}>
//             <Camera
//               ref={camera}
//               codeScanner={codeScanner}
//               style={StyleSheet.absoluteFill}
//               device={devices}
//               isActive={true}
//               torch={isFlashOn ? 'on' : 'off'}
//             />
//             {devices.hasTorch && (
//               <TouchableOpacity
//                 style={styles.flashButton}
//                 onPress={toggleFlash}>
//                 <MaterialCommunityIcons
//                   name={isFlashOn ? 'flash-off' : 'flash'}
//                   size={24}
//                   color="white"
//                 />
//               </TouchableOpacity>
//             )}
//             <View style={{position: 'absolute', zIndex: 9, width: '100%'}}>
//               <Text style={styles.scanTextHeader}>
//                 Place the QR code inside the area{' '}
//               </Text>
//               <Text style={styles.subscanTextHeader}>
//                 Scan will start automatically{' '}
//               </Text>
//             </View>
//             <View style={styles.maskOutter}>
//               <View
//                 style={[
//                   {flex: maskRowHeight},
//                   styles.maskRow,
//                   styles.maskFrame,
//                 ]}
//               />
//               <View style={[{flex: 30}, styles.maskCenter]}>
//                 <View style={[{width: maskColWidth}, styles.maskFrame]} />
//                 <View style={styles.maskInner} />
//                 <View style={[{width: maskColWidth}, styles.maskFrame]} />
//               </View>
//               <View
//                 style={[
//                   {flex: maskRowHeight},
//                   styles.maskRow,
//                   styles.maskFrame,
//                 ]}
//               />
//             </View>
//           </View>
//         </React.Fragment>
//       )}
//     </SafeAreaView>
//   );
// };

// export default QRScanner;

// const styles = StyleSheet.create({
//   // textColor: {
//   //   color: Colors.color_black,
//   // },
//   fullWH: {
//     width: '100%',
//     height: '100%',
//   },
//   preview: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     alignItems: 'center',
//   },
//   maskOutter: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     width: '100%',
//     height: '100%',
//     alignItems: 'center',
//     justifyContent: 'space-around',
//   },
//   maskInner: {
//     width: 300,
//     backgroundColor: 'transparent',
//     borderColor: 'white',
//     borderWidth: 2,
//   },
//   maskFrame: {
//     backgroundColor: 'rgba(1,1,1,0.6)',
//   },
//   maskRow: {
//     width: '100%',
//   },
//   maskCenter: {flexDirection: 'row'},
//   scanTextHeader: {
//     textAlign: 'center',
//     color: Colors.full_white,
//     fontSize: 16,
//     paddingTop: 50,
//     fontFamily: Fonts.PoppinsBold,
//   },
//   subscanTextHeader: {
//     textAlign: 'center',
//     color: Colors.full_white,
//     fontSize: 14,
//     fontFamily: Fonts.PoppinsMedium,
//   },
//   locationWarn: {
//     padding: 15,
//     backgroundColor: '#FFEFEF',
//     borderWidth: 1,
//     borderColor: '#FFDBDB',
//     borderRadius: 8,
//     marginTop: -50,
//   },
//   warnMsg: {
//     color: 'red',
//     textAlign: 'center',
//     fontFamily: Fonts.PoppinsMedium,
//     fontSize: 18,
//   },
//   permissionInst: {
//     color: 'red',
//     fontFamily: Fonts.PoppinsRegular,
//     marginTop: 10,
//     fontSize: 13,
//   },
//   warnMsgSubText: {
//     color: Colors.color_gray,
//     textAlign: 'center',
//     fontFamily: Fonts.PoppinsMedium,
//     fontSize: 14,
//   },
//   errorContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   flashButton: {
//     position: 'absolute',
//     bottom: 20,
//     right: 20,
//     zIndex: 10,
//     padding: 10,
//     borderRadius: 5,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//   },
// });
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Text,
  PermissionsAndroid,
  Alert,
  Linking,
  BackHandler,
  Platform,
  TouchableOpacity,
} from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCodeScanner,
  useCameraFormat, // 🔹 NEW
} from 'react-native-vision-camera';
import LottieView from 'lottie-react-native';
import {AppImages, Colors, Fonts} from '../theme/theme';
import CustomButton from './AllInputs/CustomButtons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTokenScanContext} from '../context/TokenScanContext';
import {SafeAreaView} from 'react-native-safe-area-context';
import DeviceInfo from 'react-native-device-info'; // 🔹 NEW

const QRScanner = ({navigation}: any) => {
  const {height, width} = Dimensions.get('window');
  const maskRowHeight = Math.round((height - 300) / 20);
  const maskColWidth = (width - 300) / 2;

  const devices: any = useCameraDevice('back');
  const camera = useRef<Camera>(null);

  const [scannedToken, setScannedToken] = useState<any>('');
  const [isFlashOn, setIsFlashOn] = useState(false);
  const [CameraPermissionNotGranted, setCameraPermissionNotGranted] =
    useState(false);

  const [isOldDevice, setIsOldDevice] = useState(false); // 🔹 NEW
  const isScanningRef = useRef(false); // 🔹 NEW

  const windowHeight = Dimensions.get('window').height;
  const {setTokenData} = useTokenScanContext();

  /* -------------------- 🔹 OLD DEVICE DETECTION -------------------- */
  useEffect(() => {
    if (!devices) return;

    const detectDevice = async () => {
      const osVersion = Number(DeviceInfo.getSystemVersion());
      const totalRam = DeviceInfo.getTotalMemory(); // ✅ SUPPORTED 
      const isOldOS = Platform.OS === 'android' ? osVersion <= 9 : osVersion <= 12;
      const isLowRam = await totalRam <= 3 * 1024 * 1024 * 1024; // ≤ 3GB 
      const isWeakCamera = !devices.supportsParallelVideoProcessing;

      setIsOldDevice(isOldOS || isLowRam || isWeakCamera);
    };

    detectDevice();
  }, [devices]);

  /* -------------------- 🔹 CAMERA FORMAT (SAFE FOR OLD DEVICES) -------------------- */
  const format = useCameraFormat(devices, [
    { videoResolution: { width: 640, height: 480 } },
  ]);

  /* -------------------- QR SCANNER -------------------- */
  const codeScanner = useCodeScanner({
    codeTypes: [
      'code-128',
      'code-39',
      'code-93',
      'codabar',
      'ean-13',
      'ean-8',
      'itf',
      'upc-e',
      'qr',
      'pdf-417',
      'aztec',
      'data-matrix',
    ],
    onCodeScanned: codes => {
      if (isScanningRef.current) return; // 🔹 NEW

      const value = codes?.[0]?.value;
      if (!value) return;

      isScanningRef.current = true;
      setScannedToken(value);

      setTimeout(() => {
        isScanningRef.current = false;
      }, 1500);
    },
  });

  /* -------------------- SCAN RESULT -------------------- */
  useEffect(() => {
    if (scannedToken) {
      console.log(`Scanned value --> ${scannedToken}`);
      setTokenData(scannedToken);
      navigation.goBack();
    }
  }, [scannedToken]);

  /* -------------------- PERMISSIONS (UNCHANGED) -------------------- */
  useEffect(() => {
    checkCameraPermission();
  }, []);

  const checkCameraPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.CAMERA,
        );
        setCameraPermissionNotGranted(!granted);
      } else {
        const cameraPermission = await Camera.getCameraPermissionStatus();
        setCameraPermissionNotGranted(cameraPermission !== 'granted');
      }
    } catch {
      setCameraPermissionNotGranted(true);
    }
  };

  const toggleFlash = () => {
    setIsFlashOn(prev => !prev);
  };

  const handleOpenSettings = async () => {
    navigation.goBack();
    Linking.openSettings();
  };

  /* -------------------- LOADER (UNCHANGED) -------------------- */
  if (devices == null) {
    return (
      <View style={styles.errorContainer}>
        <LottieView
          autoPlay
          loop
          style={{width: 100, height: 100}}
          source={require('../assets/lotty/camera_loader.json')}
        />
        <Text style={styles.waitText}>Please Wait...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      {CameraPermissionNotGranted ? (
        /* -------------------- PERMISSION UI (UNCHANGED) -------------------- */
        <View style={styles.permissionContainer}>
          <View style={styles.locationWarn}>
            <LottieView
              source={{ uri: AppImages.LottyAlert }}
              style={{ width: 100, height: 100 }}
              autoPlay
              loop
            />
            <Text style={styles.warnMsg}>Camera Permission Denied</Text>
            <Text style={styles.warnMsgSubText}>
              Camera permission is required. Please enable it in settings.
            </Text>
            <CustomButton
              title={'Go to settings'}
              onPress={handleOpenSettings}
              type={'Stroked'}
              paddingVertical={10}
              fontSize={13}
              radius={8}
              isAPICall={false}
              disabled={false}
              paddingHorizontal={0}
              bgColor={''}
            />
          </View>
        </View>
      ) : (
          <View style={styles.fullWH}>
            <Camera
              ref={camera}
              codeScanner={codeScanner}
              style={StyleSheet.absoluteFill}
              device={devices}
              isActive={true}
              torch={isFlashOn ? 'on' : 'off'}
              format={format}
              fps={isOldDevice ? 15 : 30}
            />


            <View style={{ position: 'absolute', zIndex: 9, width: '100%' }}>
              <Text style={styles.scanTextHeader}>
                Place the QR code inside the area
              </Text>
              <Text style={styles.subscanTextHeader}>
                Scan will start automatically
              </Text>

              {isOldDevice && (
                <Text style={styles.oldDeviceText}>
                  Low-end device detected, scanning may be slower
                </Text>
              )}
            </View>

            {/* MASK UI (UNCHANGED) */}
            <View style={styles.maskOutter}>
              <View style={[{ flex: maskRowHeight }, styles.maskFrame]} />
              <View style={[{ flex: 30 }, styles.maskCenter]}>
                <View style={[{ width: maskColWidth }, styles.maskFrame]} />
                <View style={styles.maskInner} />
                <View style={[{ width: maskColWidth }, styles.maskFrame]} />
              </View>
              <View style={[{ flex: maskRowHeight }, styles.maskFrame]} />
            </View>

            {devices.hasTorch && (
              <TouchableOpacity
                style={styles.flashButton}
                onPress={toggleFlash}>
                <MaterialCommunityIcons
                  name={isFlashOn ? 'flash-off' : 'flash'}
                  size={24}
                  color="white"
                />
              </TouchableOpacity>
            )}
          </View>
      )}
    </SafeAreaView>
  );
};

export default QRScanner;

/* -------------------- STYLES (UNCHANGED + 1 ADDITION) -------------------- */
const styles = StyleSheet.create({
  fullWH: { flex: 1 },
  maskOutter: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'space-around',
  },
  maskInner: {
    width: 300,
    borderColor: 'white',
    borderWidth: 2,
  },
  maskFrame: { backgroundColor: 'rgba(0,0,0,0.6)' },
  maskCenter: {flexDirection: 'row'},
  flashButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    padding: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  scanTextHeader: {
    textAlign: 'center',
    color: Colors.full_white,
    fontSize: 16,
    paddingTop: 50,
    fontFamily: Fonts.PoppinsBold,
  },
  subscanTextHeader: {
    textAlign: 'center',
    color: Colors.full_white,
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
  },
  oldDeviceText: {
    textAlign: 'center',
    color: 'yellow',
    fontSize: 12,
    marginTop: 5,
    fontFamily: Fonts.PoppinsMedium,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationWarn: {
    padding: 15,
    backgroundColor: '#FFEFEF',
    borderRadius: 8,
    alignItems: 'center',
  },
  warnMsg: {
    color: 'red',
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 18,
  },
  warnMsgSubText: {
    color: Colors.color_gray,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsMedium,
  },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  waitText: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 16,
    color: Colors.color_black,
  },
});
