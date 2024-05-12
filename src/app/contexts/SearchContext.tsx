// src/contexts/SearchContext.js
import React, { createContext, useContext, useState } from "react";

const SearchContext = createContext({
  searchQuery: "",
  setSearchQuery: (_query: string) => {},
  openFilter: false,
  setOpenFilter: (_query: boolean) => {},
  status: "For Sale",
  setStatus: (_query: string) => {},
  rentalOptions: "Rental Unfurnished",
  setRentalOptions: (_query: string) => {},
  type: "house",
  setType: (_type: string) => {},
  priceRange: [100000, 500000],
  setPriceRange: (_query: number[]) => {},
  sizeRange: [100, 6900],
  setSizeRange: (_query: number[]) => {},
  stat: "New",
  setStat: (_query: string) => {},
  bedrooms: 1,
  setBedrooms: (_query: number) => {},
  bathrooms: 1,
  setBathrooms: (_query: number) => {},
  selectedAmenities: [""],
  setSelectedAmenities: (_query: string[]) => {},
  customAmenity: "",
  setCustomAmenity: (_query: string) => {},
});

export const useSearch = () => useContext(SearchContext);

export const SearchProvider = ({ children }: { children: React.ReactNode }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFilter, setOpenFilter] = React.useState(false);
  const [status, setStatus] = React.useState("For Sale");
  const [rentalOptions, setRentalOptions] =
    React.useState("Rental Unfurnished");
  const [type, setType] = React.useState("house");
  const [priceRange, setPriceRange] = React.useState([100000, 500000]);
  const [sizeRange, setSizeRange] = React.useState([100, 6900]);
  const [stat, setStat] = React.useState("New");
  const [bedrooms, setBedrooms] = React.useState("1" as unknown as number);
  const [bathrooms, setBathrooms] = React.useState("1" as unknown as number);
  const [selectedAmenities, setSelectedAmenities] = React.useState<string[]>(
    []
  );
  const [customAmenity, setCustomAmenity] = React.useState("");

  return (
    <SearchContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
        openFilter,
        setOpenFilter,
        status,
        setStatus,
        rentalOptions,
        setRentalOptions,
        type,
        setType,
        priceRange,
        setPriceRange,
        sizeRange,
        setSizeRange,
        stat,
        setStat,
        bedrooms,
        setBedrooms,
        bathrooms,
        setBathrooms,
        selectedAmenities,
        setSelectedAmenities,
        customAmenity,
        setCustomAmenity,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};
