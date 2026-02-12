import React, { createContext, useContext } from 'react';
import { useTranslation } from 'react-i18next';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const { t, i18n } = useTranslation();

  const changeLanguage = () => {
    const lang = i18n.language === 'uz' ? 'ru' : 'uz';
    i18n.changeLanguage(lang);
  };

  return (
    <AppContext.Provider value={{ t, i18n, changeLanguage }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);