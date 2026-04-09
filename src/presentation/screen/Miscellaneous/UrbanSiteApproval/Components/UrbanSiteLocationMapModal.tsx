import React, {useEffect, useRef, useState} from 'react';
import {View, StyleSheet, Text} from 'react-native';
// import MapplsGL from 'mappls-map-react-native';
import CustomFullPageModal from '../../../../components/CustomFullPageModal';
import {Colors, Fonts} from '../../../../theme/theme';
import LocationMarker from '../../../PositionRegistrationWithMap/pointer';
// import {mapplsKey} from '../../../../../infrastructure/adopter/BaseUrl/BaseUrl';
import {
  MapView,
  Camera,
  PointAnnotation,
} from 'mappls-map-react-native';
// Initialize Map My India SDK
// MapplsGL.setMapSDKKey(mapplsKey.MapSDKKey);
// MapplsGL.setRestAPIKey(mapplsKey.RestAPIKey);
// MapplsGL.setAtlasClientId(mapplsKey.ClientId);
// MapplsGL.setAtlasClientSecret(mapplsKey.ClientSecret);

interface UrbanSiteLocationMapModalProps {
  visible: boolean;
  onClose: () => void;
  latitude: string;
  longitude: string;
  accuracy?: string;
  siteName?: string;
}

const UrbanSiteLocationMapModal: React.FC<UrbanSiteLocationMapModalProps> = ({
  visible,
  onClose,
  latitude,
  longitude,
  accuracy,
  siteName,
}) => {
  const mapRef = useRef<any>(null);
  const [mapKey, setMapKey] = useState(0);

  // Parse coordinates, fallback to Delhi if invalid
  const lat = parseFloat(latitude) || 28.6139;
  const lng = parseFloat(longitude) || 77.209;
  const hasValidCoordinates =
    latitude &&
    longitude &&
    !isNaN(parseFloat(latitude)) &&
    !isNaN(parseFloat(longitude));

  useEffect(() => {
    console.log('latitude==>', lat);
    console.log('longitude==>', lng);
    console.log('accuracy==>', accuracy);
  }, [lat, lng, accuracy]);

  // Reset map when modal opens to force fresh instance
  useEffect(() => {
    if (visible) {
      setMapKey(prev => prev + 1);
    }
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <CustomFullPageModal
      visible={visible}
      onClose={onClose}
      title={siteName || 'Site Location'}
      headerIconFamily="MaterialCommunityIcons"
      headerIconName="map-marker-radius">
      <View style={styles.container}>
        <MapView
          key={`map-${mapKey}`}
          ref={mapRef}
          style={styles.map}
          onMapError={error =>
            console.log('Map Error:', error.code + ' ' + error.message)
          }
          logoEnabled={true}
          attributionEnabled={true}
          compassEnabled={true}
          zoomEnabled={true}
          scrollEnabled={true}
          pitchEnabled={true}
          rotateEnabled={true}>
          <Camera
            zoomLevel={hasValidCoordinates ? 16 : 12}
            centerCoordinate={[lng, lat]}
            animationDuration={1000}
          />

          {hasValidCoordinates && (
            <PointAnnotation
              id="site-location"
              coordinate={[lng, lat]}>
              <LocationMarker size={40} color={Colors.color_dark_red} />
            </PointAnnotation>
          )}
        </MapView>

        {/* Location Info Overlay */}
        {/* <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Latitude:</Text>
            <Text style={styles.infoValue}>
              {hasValidCoordinates ? parseFloat(latitude).toFixed(6) : 'N/A'}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Longitude:</Text>
            <Text style={styles.infoValue}>
              {hasValidCoordinates ? parseFloat(longitude).toFixed(6) : 'N/A'}
            </Text>
          </View>
          {accuracy && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Accuracy:</Text>
              <Text style={styles.infoValue}>{accuracy}m</Text>
            </View>
          )}
          {!hasValidCoordinates && (
            <View style={styles.warningContainer}>
              <Text style={styles.warningText}>
                ⚠️ No valid coordinates available. Showing default location.
              </Text>
            </View>
          )}
        </View> */}
      </View>
    </CustomFullPageModal> 
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  infoCard: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  infoLabel: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_dark_gray,
  },
  infoValue: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
  },
  warningContainer: {
    marginTop: 8,
    padding: 8,
    backgroundColor: Colors.yellowColor + '20',
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: Colors.yellowColor,
  },
  warningText: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.textColor,
    lineHeight: 16,
  },
});

export default UrbanSiteLocationMapModal;
