import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './messages/en.json';
import koKR from './messages/ko-KR.json';
import jaJP from './messages/ja-JP.json';
import viVN from './messages/vi-VN.json';
import thTH from './messages/th-TH.json';
import zhHant from './messages/zh-Hant.json';
import ruRU from './messages/ru-RU.json';

export const supportedLocales = [
  { code: 'en', label: 'English' },
  { code: 'ko-KR', label: '한국어' },
  { code: 'ja-JP', label: '日本語' },
  { code: 'vi-VN', label: 'Tiếng Việt' },
  { code: 'th-TH', label: 'ไทย' },
  { code: 'zh-Hant', label: '繁體中文' },
  { code: 'ru-RU', label: 'Русский' },
];

export const defaultLocale = 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      'en': { translation: en },
      'ko-KR': { translation: koKR },
      'ja-JP': { translation: jaJP },
      'vi-VN': { translation: viVN },
      'th-TH': { translation: thTH },
      'zh-Hant': { translation: zhHant },
      'ru-RU': { translation: ruRU },
    },
    lng: defaultLocale, // We will change this dynamically in the router
    fallbackLng: defaultLocale,
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
