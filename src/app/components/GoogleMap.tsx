// components/GoogleMap.tsx
import React, { useMemo } from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

interface MarkerData {
  lat: number;
  lng: number;
  id: string;
}

interface GoogleMapProps {
  markers: MarkerData[];
  mapHeight: string;
  mapWidth: string;
}

const GoogleMapComponent: React.FC<GoogleMapProps> = ({ markers, mapHeight, mapWidth }) => {
  const mapContainerStyle = {
    width: mapWidth,
    height: mapHeight,
  };

  const { center, zoom } = useMemo(() => {
    if (markers.length === 0) {
      return { center: { lat: 0, lng: 0 }, zoom: 2 };
    }

    if (markers.length === 1) {
      return { center: { lat: markers[0].lat, lng: markers[0].lng }, zoom: 15 };
    }

    // For multiple markers, calculate bounds and derive center and zoom level
    let bounds = new window.google.maps.LatLngBounds();
    markers.forEach((marker) => {
      bounds.extend(new window.google.maps.LatLng(marker.lat, marker.lng));
    });

    const calculatedCenter = {
      lat: bounds.getCenter().lat(),
      lng: bounds.getCenter().lng(),
    };

    // Calculate appropriate zoom level based on bounds
    const getZoomLevel = () => {
      const WORLD_DIM = { height: 256, width: 256 };
      const ZOOM_MAX = 21;

      const latRad = (lat: number) => {
        const sin = Math.sin(lat * Math.PI / 180);
        const radX2 = Math.log((1 + sin) / (1 - sin)) / 2;
        return Math.max(Math.min(radX2, Math.PI), -Math.PI) / 2;
      };

      const zoom = (mapPx: number, worldPx: number, fraction: number) => {
        return Math.floor(Math.log(mapPx / worldPx / fraction) / Math.LN2);
      };

      const ne = bounds.getNorthEast();
      const sw = bounds.getSouthWest();

      const latFraction = (latRad(ne.lat()) - latRad(sw.lat())) / Math.PI;
      const lngDiff = ne.lng() - sw.lng();
      const lngFraction = (lngDiff < 0 ? lngDiff + 360 : lngDiff) / 360;

      const latZoom = zoom(WORLD_DIM.height, 256, latFraction);
      const lngZoom = zoom(WORLD_DIM.width, 256, lngFraction);

      return Math.min(latZoom, lngZoom, ZOOM_MAX);
    };

    const calculatedZoom = getZoomLevel();

    return { center: calculatedCenter, zoom: calculatedZoom };
  }, [markers]);

  return (
    <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={zoom}
        options={{
          disableDefaultUI: true,
          clickableIcons: false,
          draggable: false,
          zoomControl: false,
          scrollwheel: false,
          gestureHandling: 'none',
        }}
      >
        {markers.map((marker) => (
          <Marker key={marker.id} position={{ lat: marker.lat, lng: marker.lng }} />
        ))}
      </GoogleMap>
    </LoadScript>
  );
};

export default GoogleMapComponent;
