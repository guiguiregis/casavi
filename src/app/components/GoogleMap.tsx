/* eslint-disable @next/next/no-img-element */
import React, { useMemo, useState } from 'react';
import { GoogleMap, InfoWindow, Marker } from '@react-google-maps/api';
import { useGoogleMaps } from '../contexts/GoogleMapsProvider';
import { Card, CardMedia, CardContent, Typography, Box, Chip } from '@mui/material';
import PropertyCard from './PropertyCard';
import { Property } from '../utils/interfaces';

interface MarkerData {
  lat: number;
  lng: number;
  title?: string;
  image?: string;
  description?: string;
  property?: Property;
}

interface GoogleMapProps {
  markers: MarkerData[];
  mapHeight: string;
  mapWidth: string;
}

const GoogleMapComponent: React.FC<GoogleMapProps> = ({ markers, mapHeight, mapWidth }) => {
  const [selectedMarker, setSelectedMarker] = useState<MarkerData | null>(null);
  
  const mapContainerStyle = {
    width: mapWidth,
    height: mapHeight,
  };

  const { isLoaded, loadError } = useGoogleMaps();

  const mapStyles = [
    {
      featureType: "administrative.country",
      elementType: "labels",
      stylers: [{ visibility: "off" }]
    },
    {
      featureType: "water",
      elementType: "labels",
      stylers: [{ visibility: "off" }]
    },
    {
      featureType: "administrative",
      elementType: "geometry",
      stylers: [{ visibility: "off" }]
    },
    {
      featureType: "landscape.natural",
      elementType: "labels",
      stylers: [{ visibility: "off" }]
    },
    {
      featureType: "road",
      elementType: "labels",
      stylers: [{ visibility: "off" }]
    },
    {
      featureType: "poi",
      elementType: "labels",
      stylers: [{ visibility: "off" }]
    },
    {
      featureType: "transit",
      elementType: "labels",
      stylers: [{ visibility: "off" }]
    },
  ];

  const { center, zoom } = useMemo(() => {
    if (!isLoaded || markers.length === 0) {
      return { center: { lat: 0, lng: 0 }, zoom: 2 };
    }

    if (markers.length === 1) {
      return { center: { lat: markers[0].lat, lng: markers[0].lng }, zoom: 15 };
    }

    let bounds = new window.google.maps.LatLngBounds();
    markers.forEach((marker) => {
      bounds.extend(new window.google.maps.LatLng(marker.lat, marker.lng));
    });

    const calculatedCenter = {
      lat: bounds.getCenter().lat(),
      lng: bounds.getCenter().lng(),
    };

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
  }, [markers, isLoaded]);

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading...</div>;

  const handleMarkerClick = (marker: MarkerData) => {
    setSelectedMarker(marker);
  };

  const handleCloseInfoWindow = () => {
    setSelectedMarker(null);
  };

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={center}
      zoom={zoom}
      options={{
        disableDefaultUI: true,
        clickableIcons: false,
        draggable: true, // Allow dragging the map
        zoomControl: true, // Enable zoom controls
        scrollwheel: true, // Enable zooming with the mouse scroll
        gestureHandling: 'auto', // Enable gesture handling
        zoomControlOptions: {
          position: window.google.maps.ControlPosition.TOP_LEFT, // Position the zoom controls here
        },
        styles: mapStyles,
      }}
    >
      {markers.map((marker, index) => (
        <Marker key={index} position={{ lat: marker.lat, lng: marker.lng }} onClick={() => handleMarkerClick(marker)} />
      ))}
      {selectedMarker && (
        <InfoWindow
          position={{ lat: selectedMarker.lat, lng: selectedMarker.lng }}
          onCloseClick={handleCloseInfoWindow}
        >
          {/* <Card sx={{ maxWidth: 245, padding:'0px' }}>
            <CardMedia
              component="img"
              height="140"
              image={selectedMarker.image}
              alt={selectedMarker.title}
            />
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Chip label={`selectedMarker.status`} />
                
              </Box>
              <Typography gutterBottom sx={{
                fontSize: 16,
                fontWeight: 500,
                marginTop: '10px',
              }}>
                {selectedMarker.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {`selectedMarker.address`}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                By ABC Realty
              </Typography>
              <Typography sx={{
                fontSize: 16,
                fontWeight: 500,
                marginTop: '10px',
              }}>
                {`selectedMarker.priceRange`}
              </Typography>
            </CardContent>
          </Card> */}
          <PropertyCard property={selectedMarker.property} locale={'en'}/>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export default GoogleMapComponent;
