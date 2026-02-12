import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

import ru from '../public/locales/ru/translation.json'
import uz from '../public/locales/uz/translation.json'

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    lng: "uz",
    resources:{
        ru:{
            translation:ru
        },
        uz:{
            translation:uz
        }
    }
  });


export default i18n;