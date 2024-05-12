// src/contexts/SearchContext.js
import React, { createContext, useContext, useState } from 'react';

const SearchContext = createContext({
  searchQuery: '',
  setSearchQuery: (_query: string) => {},
  openFilter: false,
  setOpenFilter: (_query: boolean) => {},
});

export const useSearch = () => useContext(SearchContext);

export const SearchProvider = ({ children }: { children: React.ReactNode }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [openFilter, setOpenFilter] = React.useState(false);

    return (
        <SearchContext.Provider value={{ searchQuery, setSearchQuery,openFilter,setOpenFilter }}>
            {children}
        </SearchContext.Provider>
    );
};
