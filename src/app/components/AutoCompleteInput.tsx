// components/CustomAutocomplete.tsx
import React, { useState, useRef, useEffect } from "react";
import { TextField } from "@mui/material";
import { useJsApiLoader } from "@react-google-maps/api";
import { Library } from '@googlemaps/js-api-loader';

interface Place {
  description: string;
  place_id: string;
  location?: google.maps.LatLngLiteral;
}

const libraries:Library[] = ["places"];

const CustomAutocomplete = ({setAddress}:any) => {
  const [query, setQuery] = useState("");
  const [places, setPlaces] = useState<Place[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [marker, setMarker] = useState<google.maps.Marker | null>(null);

  const autocompleteService =
    useRef<google.maps.places.AutocompleteService | null>(null);
    const placesService = useRef<google.maps.places.PlacesService | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const mapRef = useRef<HTMLDivElement | null>(null);

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string, // Ensure this environment variable is set
    libraries,
  });

  useEffect(() => {
    if (isLoaded && window.google) {
      try {
        autocompleteService.current =
          new window.google.maps.places.AutocompleteService();
      } catch (error) {
        console.log(error);
      }
      // Initialize map
      if (mapRef.current) {
        const initialLocation = { lat: 18.483402, lng: -69.929611 }; // Santo Domingo, Dominican Republic
        const mapInstance = new window.google.maps.Map(mapRef.current, {
          center: initialLocation,
          zoom: 13,
        });
        setMap(mapInstance);

        // Initialize PlacesService
        try {
            placesService.current = new window.google.maps.places.PlacesService(mapInstance);
        } catch (error) {
            console.log(error);
            
        }


        // Initialize marker
        const markerInstance = new window.google.maps.Marker({
          position: initialLocation,
          map: mapInstance,
        });
        setMarker(markerInstance);
      }
    }
  }, [isLoaded]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setQuery(value);
    if (value) {
      autocompleteService.current?.getPlacePredictions(
        { input: value, componentRestrictions: { country: "do" } },
        (predictions, status) => {
          if (
            status === window.google.maps.places.PlacesServiceStatus.OK &&
            predictions
          ) {
            setPlaces(
              predictions.map((prediction) => ({
                description: prediction.description,
                place_id: prediction.place_id,
              }))
            );
            setIsOpen(true);
          } else {
            setPlaces([]);
            setIsOpen(false);
          }
        }
      );
    } else {
      setPlaces([]);
      setIsOpen(false);
    }
  };

  const handleSelect = (place: Place) => {
    setQuery(place.description);
    setIsOpen(false);
    setSelectedIndex(null);

    // Update map and marker
    if (placesService.current) {
        placesService.current.getDetails({ placeId: place.place_id }, (result, status) => {
          if (status === window.google.maps.places.PlacesServiceStatus.OK && result && result.geometry) {
            const location = {
              lat: result.geometry.location?.lat(),
              lng: result.geometry.location?.lng(),
            };
  
            if (map && marker) {
              map.setCenter(location);
              map.setZoom(15);
              marker.setPosition(location);
              marker.setVisible(true);
            }
          }
        });
      }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case "ArrowDown":
        setSelectedIndex((prevIndex) =>
          prevIndex === null ? 0 : Math.min(prevIndex + 1, places.length - 1)
        );
        break;
      case "ArrowUp":
        setSelectedIndex((prevIndex) =>
          prevIndex === null ? 0 : Math.max(prevIndex - 1, 0)
        );
        break;
      case "Enter":
        if (
          selectedIndex !== null &&
          selectedIndex >= 0 &&
          selectedIndex < places.length
        ) {
          handleSelect(places[selectedIndex]);
        }
        break;
      default:
        break;
    }
  };

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading...</div>;

  return (
    <>
      <div style={{ position: "relative", width: "100%" }}>
        <TextField
          fullWidth
          name="location"
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          inputRef={inputRef}
          placeholder="Enter a location"
          style={{ width: "100%", boxSizing: "border-box" }}
        />
        {isOpen && places.length > 0 && (
          <ul
            style={{
              position: "absolute",
              top: "100%",
              width: "100%",
              // left: 0,
              // right: 0,
              maxHeight: "200px",
              overflowY: "auto",
              backgroundColor: "#fff",
              border: "1px solid #ccc",
              zIndex: 20000,
              listStyleType: "none",
              // margin: 0,
              // padding: 0,
            }}
          >
            {places.map((place, index) => (
              <li
                key={place.place_id}
                onClick={() => handleSelect(place)}
                style={{
                  padding: "8px",
                  cursor: "pointer",
                  backgroundColor: selectedIndex === index ? "#eee" : "#fff",
                }}
              >
                {place.description}
              </li>
            ))}
          </ul>
        )}
      </div>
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
