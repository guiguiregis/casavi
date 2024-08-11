// src/contexts/SearchContext.js
import React, { createContext, useContext, useState } from "react";

const SearchContext = createContext({
  searchQuery: "",
  setSearchQuery: (_query: string) => {},
  openFilter: false,
  setOpenFilter: (_query: boolean) => {},
  status: "",
  setStatus: (_query: string) => {},
  rentalOptions: "",
  setRentalOptions: (_query: string) => {},
  type: "",
  setType: (_type: string) => {},
  priceRange: [0],
  setPriceRange: (_query: number[]) => {},
  sizeRange: [0],
  setSizeRange: (_query: number[]) => {},
  stat: "",
  setStat: (_query: string) => {},
  bedrooms: 1,
  setBedrooms: (_query: number) => {},
  bathrooms: 1,
  setBathrooms: (_query: number) => {},
  selectedAmenities: [""],
  setSelectedAmenities: (_query: string[]) => {},
  customAmenity: "",
  setCustomAmenity: (_query: string) => {},
  filterCount: 0,
  setFilterCount: (_query: number) => {},
  searchResults: [],
});

export const useSearch = () => useContext(SearchContext);

export const SearchProvider = ({ children }: { children: React.ReactNode }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFilter, setOpenFilter] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const [rentalOptions, setRentalOptions] =
    React.useState("");
  const [type, setType] = React.useState("");
  const [priceRange, setPriceRange] = React.useState([0]);
  const [sizeRange, setSizeRange] = React.useState([0]);
  const [stat, setStat] = React.useState("");
  const [bedrooms, setBedrooms] = React.useState("0" as unknown as number);
  const [bathrooms, setBathrooms] = React.useState("0" as unknown as number);
  const [selectedAmenities, setSelectedAmenities] = React.useState<string[]>(
    []
  );
  const [customAmenity, setCustomAmenity] = React.useState("");
  const [filterCount, setFilterCount] = React.useState(0);
  const [searchResults, setSearchResults] = React.useState([]);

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
        filterCount,
        setFilterCount,
        searchResults,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};
