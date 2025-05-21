import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import translationEN from './locales/en.json'
import translationES from './locales/es.json'

const savedLang = localStorage.getItem('language') || 'en'

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        navbar: translationEN
      },
      es: {
        navbar: translationES
      }
    },

    ns: ['navbar'],
    defaultNS: 'navbar',

    lng: savedLang,
    fallbackLng: 'en',

    interpolation: {
      escapeValue: false
    }
  })

export default i18n
