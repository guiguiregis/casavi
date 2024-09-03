/* eslint-disable @next/next/no-img-element */
import React, { useMemo, useState } from "react";
import {
  GoogleMap,
  InfoWindow,
  Marker,
  OverlayView,
} from "@react-google-maps/api";
import { useGoogleMaps } from "../contexts/GoogleMapsProvider";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  useMediaQuery,
} from "@mui/material";
import PropertyCard from "./PropertyCard";
import { Property, Filter, LayoutPageProps } from "../utils/interfaces";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import MyLocationIcon from "@mui/icons-material/MyLocation";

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
  showZooms?: boolean;
  texts: LayoutPageProps;
}

const GoogleMapComponent: React.FC<GoogleMapProps> = ({
  markers,
  mapHeight,
  mapWidth,
  showZooms = true,
  texts,
}) => {
  const [selectedMarker, setSelectedMarker] = useState<MarkerData | null>(null);
  const [loading, setLoading] = useState(false);
  const defaultCenter = { lat: 37.7749, lng: -122.4194 }; // Example default coordinates (San Francisco)
  const defaultZoom = 10; // Example default zoom level

  const matches = useMediaQuery("(max-width:768px)");

  const mapContainerStyle = {
    width: mapWidth,
    height: mapHeight,
  };

  const { isLoaded, loadError } = useGoogleMaps();
  const [map, setMap] = useState<google.maps.Map | null>(null);

  const mapStyles = [
    {
      featureType: "administrative.country",
      elementType: "labels",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "water",
      elementType: "labels",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "administrative",
      elementType: "geometry",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "landscape.natural",
      elementType: "labels",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "road",
      elementType: "labels",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "poi",
      elementType: "labels",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "transit",
      elementType: "labels",
      stylers: [{ visibility: "off" }],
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
        const sin = Math.sin((lat * Math.PI) / 180);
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

      const latZoom = zoom(WORLD_DIM.height * 2, 256, latFraction);
      const lngZoom = zoom(WORLD_DIM.width * 2, 256, lngFraction);

      return Math.min(latZoom, lngZoom, ZOOM_MAX);
    };

    const calculatedZoom = getZoomLevel();

    return { center: calculatedCenter, zoom: calculatedZoom };
  }, [markers, isLoaded]);

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading...</div>;

  const handleMarkerClick = (marker: MarkerData) => {
    setSelectedMarker(marker);
    handleRecenterAndZoomIn()
  };

  const handleCloseInfoWindow = () => {
    setSelectedMarker(null);
  };

  const handleZoomIn = () => {
    if (map) {
      map.setZoom(map.getZoom()! + 1);
    }
  };

  const handleZoomOut = () => {
    if (map) {
      map.setZoom(map.getZoom()! - 1);
    }
  };

  const handleRecenter = () => {
    if (map) {
      map.setCenter(center);
      map.setZoom(zoom);
    }
  };

  const getPixelPositionOffset = (width: number, height: number) => ({
    x: 0,
    y: -30,
  });

  const handleRecenterAndZoomIn = () => {
    if (map) {
      map.setZoom(zoom*1.25); // Reset zoom level to original
      map.panTo(center); // Recenter the map to the original center
    }
  }
  

  const handleZoom = () => {
    if (map) {
      map.setZoom(32);
    }
  };

  return (
    <>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        onLoad={(map) => setMap(map)}
        zoom={zoom}
        options={{
          disableDefaultUI: true,
          clickableIcons: false,
          draggable: true, // Allow dragging the map
          zoomControl: false, // Enable zoom controls
          scrollwheel: true, // Enable zooming with the mouse scroll
          gestureHandling: "auto", // Enable gesture handling
          zoomControlOptions: {
            position: window.google.maps.ControlPosition.TOP_LEFT, // Position the zoom controls here
          },
          styles: mapStyles,
        }}
      >
        {markers.map((marker, index) => (
          <OverlayView
            key={index}
            position={{ lat: marker.lat, lng: marker.lng }}
            mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
          >
            <Box
              onClick={() => handleMarkerClick(marker)}
              onMouseOver={() => handleMarkerClick(marker)}
              onMouseOut={handleCloseInfoWindow}
              sx={{
                backgroundColor: "#7b6cd8",
                borderRadius: "50%", // Rounded corners
                boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.2)", // Subtle shadow for depth
                display: "inline-flex", // Inline-flex for proper text centering
                alignItems: "center",
                justifyContent: "center",
                minWidth: "20px", // Minimum width to ensure consistency
                minHeight: "20px", // Minimum height to ensure consistency
                cursor: "pointer",
                "&:hover": {
                  backgroundColor: "#7a6cd869",
                  minWidth: "30px",
                  minHeight: "30px",
                },
              }}
            >
              <Box
                sx={{
                  backgroundColor: "white",
                  borderRadius: "50%", // Rounded corners
                  boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.2)", // Subtle shadow for depth
                  display: "inline-flex", // Inline-flex for proper text centering
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: "6px", // Minimum width to ensure consistency
                  minHeight: "6px", // Minimum height to ensure consistency
                }}
              ></Box>
            </Box>
          </OverlayView>
        ))}
        {selectedMarker && (
          <OverlayView
            position={{ lat: selectedMarker.lat, lng: selectedMarker.lng }}
            mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
            getPixelPositionOffset={getPixelPositionOffset}
          >
            <Box
              sx={{
                backgroundColor: "white",
                borderRadius: 2,
                padding: 1,
                boxShadow: 3,
                width: "fit-content",
                transform: "translate(-42%, -100%)",
                display: loading ? "none" : "flex",
              }}
            >
              <PropertyCard
                property={selectedMarker.property}
                locale={'en'}
                cardType="info"
                loading={loading}
                setLoading={setLoading}
                texts={texts}
              />
            </Box>
          </OverlayView>
        )}
      </GoogleMap>
      {/* Custom Zoom Controls */}
      {showZooms && (
        <Box
          sx={{
            position: "absolute",
            top: matches ? 160 : 10,
            right: 10,
            display: "flex",
            flexDirection: "column",
            gap: 1,
          }}
        >
          <IconButton
            sx={{
              backgroundColor: "white",
              borderRadius: "50%",
              boxShadow: 3,
              "&:hover": {
                backgroundColor: "#7b6cd8",
              },
            }}
            onClick={handleZoomIn}
          >
            <AddIcon
              sx={{
                color: "#7b6cd8",
                "&:hover": {
                  color: "white",
                },
              }}
            />
          </IconButton>
          <IconButton
            sx={{
              backgroundColor: "white",
              borderRadius: "50%",
              boxShadow: 3,
              "&:hover": {
                backgroundColor: "#7b6cd8",
              },
            }}
            onClick={handleZoomOut}
          >
            <RemoveIcon
              sx={{
                color: "#7b6cd8",
                "&:hover": {
                  color: "white",
                },
              }}
            />
          </IconButton>
          <IconButton
            sx={{
              backgroundColor: "white",
              borderRadius: "50%",
              boxShadow: 3,
              "&:hover": {
                backgroundColor: "#7b6cd8",
              },
            }}
            onClick={handleRecenter}
          >
            <MyLocationIcon
              sx={{
                color: "#7b6cd8",
                "&:hover": {
                  color: "white",
                },
              }}
            />
          </IconButton>
        </Box>
      )}
    </>
  );
};

export default GoogleMapComponent;
