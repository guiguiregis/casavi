/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import {
  GoogleMap,
  LoadScript,
  MarkerF,

} from "@react-google-maps/api";
import { Property } from "../utils/interfaces";
import { Box, Button, useMediaQuery } from "@mui/material";
import {APIProvider, Map, Marker,InfoWindow} from '@vis.gl/react-google-maps';

//const matches = useMediaQuery("(max-width:950px)");

// const containerStyle = {
//   width: "100%",
//   height: matches ? '100%' : "calc(100vh - 150px)",
// };

const mapStyles = [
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
  {
    featureType: "road",
    elementType: "labels.icon",
    stylers: [{ visibility: "off" }]
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ visibility: "simplified" }]
  }
  // You can add more styles as needed
];

function getCenter(markers: any[]) {
  const total = markers.length;
  const coordinates = markers.reduce(
    (acc, marker) => {
      acc.lat += marker.geolocation.lat;
      acc.lng += marker.geolocation.lng;
      return acc;
    },
    { lat: 0, lng: 0 }
  );

  return {
    lat: coordinates.lat / total,
    lng: coordinates.lng / total,
  };
}

function CsGoogleMap({ markers,setShowMap,size='large',zoom=true }: { markers: Property[], setShowMap: any, size: string,zoom?: boolean}) {
  const key = process.env.GOOGLE_API_KEY;
  const [selectedMarker, setSelectedMarker] = useState<Property>();
  const center =
    markers.length > 0
      ? getCenter(markers)
      : {
          lat: 18.582, // Default center if no markers are available
          lng: -68.4055,
        };
  const onMarkerClick = (marker: Property) => {
    setSelectedMarker(marker);
  };

  const matches = useMediaQuery("(max-width:950px)");
  
  return (
    // <><LoadScript
    //   googleMapsApiKey="AIzaSyBmym8mOTJxeNeo2ZMS1yb4VTf3a4g4Gg0" // Replace with your API key
    // >
    //   <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={13} options={}>
    //     {markers.map((marker, index) => (
    //       <MarkerF
    //         key={index}
    //         position={{
    //           lat: marker.geolocation.lat,
    //           lng: marker.geolocation.lng,
    //         }}
    //         onClick={() => onMarkerClick(marker)} />
    //     ))}

    //     {selectedMarker && (
    //       <InfoWindow
    //         position={{
    //           lat: selectedMarker.geolocation.lat,
    //           lng: selectedMarker.geolocation.lng,
    //         }}
    //         onCloseClick={() => setSelectedMarker(undefined)}
    //       >
    //         <Box sx={{
    //           backgroundColor: "white",
    //           padding: "10px",
    //           borderRadius: "5px",
    //           boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
    //           display: "flex",
    //           flexDirection: "column",
    //           alignItems: "center",
    //           gap: "10px",
    //         }}>
    //           <h2>{selectedMarker.title}</h2>
    //           <img
    //             src={selectedMarker.images![0].link}
    //             alt={selectedMarker.title}
    //             style={{ width: "200px", height: "auto" }} />
    //         </Box>
    //       </InfoWindow>
    //     )}

    //   </GoogleMap>
    // </LoadScript>
    // </>
    <APIProvider apiKey="AIzaSyBmym8mOTJxeNeo2ZMS1yb4VTf3a4g4Gg0">
    <Map
      style={{
        width: "100%",
        height: matches ? '100%' : size === 'small' ? '330px' : "calc(100vh - 150px)",
      }}
      defaultCenter={center}
      defaultZoom={15}
      //zoomControl={zoom}
      draggable={zoom}
      clickableIcons={zoom}
      gestureHandling={'greedy'}
      disableDefaultUI={true}
    >
      {selectedMarker && (
      <InfoWindow
        position={{lat:selectedMarker.geolocation.lat, lng:selectedMarker.geolocation.lng}}
        onCloseClick={() => setSelectedMarker(undefined)}
      >
        <Box sx={{
          backgroundColor: "white",
          padding: "10px",
          borderRadius: "5px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}>
          <h2>{selectedMarker.title}</h2>
          <img
            src={selectedMarker.images![0].link}
            alt={selectedMarker.title}
            style={{ width: "200px", height: "auto" }} />
        </Box>
      </InfoWindow>
    )}
    </Map>
    {markers.map((marker, index) => (
      <Marker
        key={index}
        position={{lat:marker.geolocation.lat, lng:marker.geolocation.lng}}
        onClick={() => onMarkerClick(marker)}
      />
    ))}

    
  </APIProvider>
  );
}

export default React.memo(CsGoogleMap);
