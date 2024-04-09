// LocaleContext.tsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

interface LocaleContextProps {
  locale: string;
  setLocale: React.Dispatch<React.SetStateAction<string>>;
}

export const LocaleContext = createContext<LocaleContextProps>({
  locale: 'en',
  setLocale: () => {},
});

export const useLocale = () => useContext(LocaleContext);

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState('en');

  useEffect(() => {
    const handleLocaleDetection = async () => {
      try {
        const response = await axios.get('/api/localeDetect');
        const { message } = response.data;
        setLocale(message);
      } catch (error) {
        console.error('Error detecting locale:', error);
      }
    };

    handleLocaleDetection();
  }, []);

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
};