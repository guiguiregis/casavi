/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useRef, useEffect } from "react";
import { Box, TextField } from "@mui/material";
//import { useJsApiLoader, Autocomplete as GoogleAutocomplete } from "@react-google-maps/api";
import { Library } from "@googlemaps/js-api-loader";
import { useGoogleMaps } from "../contexts/GoogleMapsProvider";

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
  {
    elementType: "labels.text.fill",
    stylers: [{ color: "#7b6cd8" }],
  },
];

const CustomAutocomplete = ({
  setAddress,
  geolocation,
  setGeolocation,
}: {
  setAddress: (address: any) => void;
  geolocation: { lat: number; lng: number };
  setGeolocation: (location: { lat: number; lng: number }) => void;
}) => {
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("");
  const [fullAddress, setFullAddress] = useState("");

  const mapRef = useRef<HTMLDivElement | null>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [marker, setMarker] = useState<google.maps.Marker | null>(null);

  const streetAutocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const countryAutocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  const geocoder = useRef<google.maps.Geocoder | null>(null);
  const defaultGeolocation = { lat: 18.483402, lng: -69.929611 };
  const { isLoaded, loadError } = useGoogleMaps();

  useEffect(() => {
    if (isLoaded && window.google && mapRef.current) {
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

            geocoder.current?.geocode(
              { location: newLocation },
              (results, status) => {
                if (status === "OK" && results && results[0]) {
                  const addressComponents = results[0].address_components;
                  const newAddress = extractAddressComponents(addressComponents);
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

      // Street Address Autocomplete
      if (streetAutocompleteRef.current === null) {
        streetAutocompleteRef.current = new window.google.maps.places.Autocomplete(
          document.getElementById("street-address") as HTMLInputElement,
          {
            types: ["address"],
          }
        );
        streetAutocompleteRef.current.addListener("place_changed", () => {
          const place = streetAutocompleteRef.current?.getPlace();
          if (place && place.address_components) {
            const newAddress = extractAddressComponents(place.address_components);
            setAddress(newAddress);
            setFullAddress(place.formatted_address || "");
          }
        });
      }

      // Country Autocomplete
      if (countryAutocompleteRef.current === null) {
        countryAutocompleteRef.current = new window.google.maps.places.Autocomplete(
          document.getElementById("country-autocomplete") as HTMLInputElement,
          {
            types: ["(regions)"],
          }
        );
        countryAutocompleteRef.current.addListener("place_changed", () => {
          const place = countryAutocompleteRef.current?.getPlace();
          if (place && place.address_components) {
            const countryComponent = place.address_components.find(
              (component) => component.types.includes("country")
            );
            if (countryComponent) {
              setCountry(countryComponent.long_name);
            }
          }
        });
      }
    }
  }, [isLoaded]);

  const extractAddressComponents = (components: google.maps.GeocoderAddressComponent[]) => {
    const address: {
      street: string;
      city: string;
      state: string;
      zip: string;
      country: string;
    } = {
      street: "",
      city: "",
      state: "",
      zip: "",
      country: "",
    };

    components.forEach((component) => {
      if (component.types.includes("street_number")) {
        address.street = `${component.long_name} ${address.street}`;
      }
      if (component.types.includes("route")) {
        address.street += ` ${component.long_name}`;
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
      if (component.types.includes("country")) {
        address.country = component.long_name;
      }
    });

    setStreet(address.street);
    setCity(address.city);
    setState(address.state);
    setZip(address.zip);
    setCountry(address.country);

    return address;
  };

  useEffect(() => {
    if (street || city || state || zip || country) {
      const address = `${street}, ${city}, ${state}, ${zip}, ${country}`;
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
              country,
            });
          } else {
            console.error("Geocoding failed: ", status);
          }
        });
      }
    }
  }, [street, city, state, zip, country, map, marker, setGeolocation, setAddress]);

  useEffect(() => {
    if (
      geolocation.lat === defaultGeolocation.lat &&
      geolocation.lng === defaultGeolocation.lng
    ) {
      setStreet("");
      setCity("");
      setState("");
      setZip("");
      setCountry("");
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
          id="street-address"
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
          label="State"
          value={state}
          onChange={(e) => setState(e.target.value)}
          style={{ marginBottom: "0.5rem" }}
        />
        <TextField
          fullWidth
          label="Zip Code"
          value={zip}
          onChange={(e) => setZip(e.target.value)}
          style={{ marginBottom: "0.5rem" }}
        />
        <TextField
          fullWidth
          required
          label="Country"
          id="country-autocomplete"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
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
