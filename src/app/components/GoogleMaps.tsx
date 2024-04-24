import React from 'react';
import { GoogleMap, LoadScript } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: 'calc(100vh - 150px)'
};

const center = {
  lat: 18.5820,
  lng: -68.4055
};

function CsGoogleMap() {
    const key = process.env.GOOGLE_API_KEY;
  return (
    <LoadScript
      googleMapsApiKey= "AIzaSyBmym8mOTJxeNeo2ZMS1yb4VTf3a4g4Gg0" // Replace with your API key
    >
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={13}
      >
        { /* Child components, such as markers, info windows, etc. */ }
      </GoogleMap>
    </LoadScript>
  )
}

export default React.memo(CsGoogleMap);
