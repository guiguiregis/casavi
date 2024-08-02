/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useRef, useEffect, use } from "react";
import { Box, TextField } from "@mui/material";
import { useJsApiLoader } from "@react-google-maps/api";
import { Library } from "@googlemaps/js-api-loader";

const libraries: Library[] = ["places"];

const greyMapStyle = [
  {
    featureType: "poi",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    elementType: "labels.icon",
    stylers: [{ visibility: "off" }],
  },
  // {
  //   elementType: "geometry",
  //   stylers: [{ color: "#ebe3cd" }],
  // },
  {
    elementType: "labels.text.fill",
    stylers: [{ color: "#7b6cd8" }],
  },
//   {
//     elementType: "labels.text.stroke",
//     stylers: [{ color: "#f5f1e6" }],
//   },
  // {
  //   featureType: "administrative",
  //   elementType: "geometry.stroke",
  //   stylers: [{ color: "#c9b2a6" }],
  // },
  // {
  //   featureType: "administrative.land_parcel",
  //   elementType: "geometry.stroke",
  //   stylers: [{ color: "#dcd2be" }],
  // },
  // {
  //   featureType: "administrative.land_parcel",
  //   elementType: "labels.text.fill",
  //   stylers: [{ color: "#ae9e90" }],
  // },
  // {
  //   featureType: "landscape.natural",
  //   elementType: "geometry",
  //   stylers: [{ color: "#dfd2ae" }],
  // },
//   {
//     featureType: "poi",
//     elementType: "geometry",
//     stylers: [{ color: "#e3dfff" }],
//   },
  // {
  //   featureType: "poi",
  //   elementType: "labels.text.fill",
  //   stylers: [{ color: "#93817c" }],
  // },
  // {
  //   featureType: "poi.business",
  //   stylers: [{ visibility: "off" }],
  // },
  // {
  //   featureType: "poi.park",
  //   elementType: "geometry.fill",
  //   stylers: [{ color: "#a5b076" }],
  // },
  // {
  //   featureType: "poi.park",
  //   elementType: "labels.text.fill",
  //   stylers: [{ color: "#447530" }],
  // },
//   {
//     featureType: "road",
//     elementType: "geometry",
//     stylers: [{ color: "#7b6cd8" }],
//   },
  // {
  //   featureType: "road.arterial",
  //   elementType: "geometry",
  //   stylers: [{ color: "#fdfcf8" }],
  // },
  // {
  //   featureType: "road.highway",
  //   elementType: "geometry",
  //   stylers: [{ color: "#f8c967" }],
  // },
  // {
  //   featureType: "road.highway",
  //   elementType: "geometry.stroke",
  //   stylers: [{ color: "#e9bc62" }],
  // },
  // {
  //   featureType: "road.highway.controlled_access",
  //   elementType: "geometry",
  //   stylers: [{ color: "#e98d58" }],
  // },
  // {
  //   featureType: "road.highway.controlled_access",
  //   elementType: "geometry.stroke",
  //   stylers: [{ color: "#db8555" }],
  // },
  // {
  //   featureType: "road.local",
  //   elementType: "labels.text.fill",
  //   stylers: [{ color: "#806b63" }],
  // },
  // {
  //   featureType: "transit.line",
  //   elementType: "geometry",
  //   stylers: [{ color: "#dfd2ae" }],
  // },
  // {
  //   featureType: "transit.line",
  //   elementType: "labels.text.fill",
  //   stylers: [{ color: "#8f7d77" }],
  // },
  // {
  //   featureType: "transit.line",
  //   elementType: "labels.text.stroke",
  //   stylers: [{ color: "#ebe3cd" }],
  // },
  // {
  //   featureType: "transit.station",
  //   elementType: "geometry",
  //   stylers: [{ color: "#dfd2ae" }],
  // },
  // {
  //   featureType: "water",
  //   elementType: "geometry.fill",
  //   stylers: [{ color: "#b9d3c2" }],
  // },
  // {
  //   featureType: "water",
  //   elementType: "labels.text.fill",
  //   stylers: [{ color: "#92998d" }],
  // },
];

const CustomAutocomplete = ({
  setAddress,
  geolocation,
  setGeolocation,
}: any) => {
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [fullAddress, setFullAddress] = useState("");

  const mapRef = useRef<HTMLDivElement | null>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [marker, setMarker] = useState<google.maps.Marker | null>(null);

  const geocoder = useRef<google.maps.Geocoder | null>(null);
  const defaultGeolocation = { lat: 18.483402, lng: -69.929611 };
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string,
    libraries,
  });

  useEffect(() => {
    if (isLoaded && window.google) {
      geocoder.current = new window.google.maps.Geocoder();

      if (mapRef.current) {
        const mapInstance = new window.google.maps.Map(mapRef.current, {
          center: geolocation,
          zoom: 13,
          mapTypeControl: false,
          zoomControl: true,
          streetViewControl: false,
          fullscreenControl: false,
          styles: greyMapStyle,
        });
        setMap(mapInstance);

        const markerInstance = new window.google.maps.Marker({
          position: geolocation,
          map: mapInstance,
        });
        setMarker(markerInstance);

        // Add click event listener to the map
        mapInstance.addListener("click", (event: google.maps.MapMouseEvent) => {
          const location = event.latLng;
          if (location) {
            const newLocation = {
              lat: location.lat(),
              lng: location.lng(),
            };
            setGeolocation(newLocation);
            markerInstance.setPosition(newLocation);
            markerInstance.setVisible(true);

            // Reverse geocoding to get address details
            geocoder.current?.geocode(
              { location: newLocation },
              (results, status) => {
                if (status === "OK" && results && results[0]) {
                  const addressComponents = results[0].address_components;
                  const newAddress =
                    extractAddressComponents(addressComponents);
                  setAddress(newAddress);
                  setFullAddress(results[0].formatted_address);
                } else {
                  console.error("Geocoder failed due to: " + status);
                }
              }
            );
          }
        });
      }
    }
  }, [isLoaded]);

  const extractAddressComponents = (
    components: google.maps.GeocoderAddressComponent[]
  ) => {
    const address: {
      street: string;
      city: string;
      state: string;
      zip: string;
    } = {
      street: "",
      city: "",
      state: "",
      zip: "",
    };

    components.forEach((component) => {
      if (component.types.includes("street_number")) {
        address.street = `${component.long_name} ${address.street}`;
      }
      if (component.types.includes("route")) {
        address.street += component.long_name;
      }
      if (component.types.includes("locality")) {
        address.city = component.long_name;
      }
      if (component.types.includes("administrative_area_level_1")) {
        address.state = component.long_name;
      }
      if (component.types.includes("postal_code")) {
        address.zip = component.long_name;
      }
    });

    setStreet(address.street);
    setCity(address.city);
    setState(address.state);
    setZip(address.zip);

    return address;
  };

  useEffect(() => {
    if (street || city || state || zip) {
      const address = `${street}, ${city}, ${state}, ${zip}, Dominican Republic`;
      setFullAddress(address);

      if (geocoder.current) {
        geocoder.current.geocode({ address }, (results, status) => {
          if (
            status === window.google.maps.GeocoderStatus.OK &&
            results &&
            results[0].geometry.location
          ) {
            const location = {
              lat: results[0].geometry.location.lat(),
              lng: results[0].geometry.location.lng(),
            };

            if (map && marker) {
              map.setCenter(location);
              map.setZoom(15);
              marker.setPosition(location);
              marker.setVisible(true);
            }

            setGeolocation(location);
            setAddress({
              street,
              city,
              state,
              zip,
              country: "Dominican Republic",
            });
          } else {
            console.error("Geocoding failed: ", status);
          }
        });
      }
    }
  }, [street, city, state, zip, map, marker, setGeolocation, setAddress]);

  useEffect(() => {
    if (
      (geolocation.lat === defaultGeolocation.lat &&
        geolocation.lng === defaultGeolocation.lng) 
    ) {
      setStreet("");
      setCity("");
      setState("");
      setZip("");
      setFullAddress("");
    }
  }, [geolocation]);

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading...</div>;

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row", sm: "column" },
          gap: "0.5rem",
        }}
      >
        <TextField
          fullWidth
          required
          label="Street Address"
          value={street}
          onChange={(e) => setStreet(e.target.value)}
          style={{ marginBottom: "0.5rem" }}
        />
        <TextField
          fullWidth
          required
          label="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ marginBottom: "0.5rem" }}
        />
        <TextField
          fullWidth
          required
          label="State"
          value={state}
          onChange={(e) => setState(e.target.value)}
          style={{ marginBottom: "0.5rem" }}
        />
        <TextField
          required
          fullWidth
          label="Zip Code"
          value={zip}
          onChange={(e) => setZip(e.target.value)}
          style={{ marginBottom: "0.5rem" }}
        />
      </Box>
      <div
        ref={mapRef}
        style={{
          height: "300px",
          marginTop: ".5rem",
          borderRadius: "8px",
          zIndex: 1,
        }}
      />
    </>
  );
};

export default CustomAutocomplete;
