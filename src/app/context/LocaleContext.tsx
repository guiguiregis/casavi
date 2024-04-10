// LocaleContext.tsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

interface LocaleContextProps {
  locale: string;
  setLocale: React.Dispatch<React.SetStateAction<string>>;
}

export const LocaleContext = createContext<LocaleContextProps>({
  locale: 'es',
  setLocale: () => {},
});

export const useLocale = () => useContext(LocaleContext);

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState('es');

  // useEffect(() => {
  //   const fetchLocale = async () => {
  //     try {
  //       const response = await fetch('/api/localeDetect');
  //       const { locale } = await response.json();
  //       setLocale(locale);
  //     } catch (error) {
  //       console.error("Failed to fetch locale:", error);
  //     }
  //   };
    
  //   fetchLocale();
  // }, []);

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
};