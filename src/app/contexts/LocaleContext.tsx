// LocaleContext.tsx
import React, { createContext, useState, useEffect, useContext } from 'react';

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

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
};