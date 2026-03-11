/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, ReactNode } from "react";
import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Cookies from "js-cookie";
import { supportedLocales, defaultLocale } from "./i18n";

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Showcase } from "./components/Showcase";
import { Exploration } from "./components/Exploration";
import { Identity } from "./components/Identity";
import { Social } from "./components/Social";
import { FAQ } from "./components/FAQ";
import { FooterCTA } from "./components/FooterCTA";

function LandingPage() {
  return (
    <main className="min-h-screen bg-obsidian text-white font-sans selection:bg-crimson/50 selection:text-white">
      <Navbar />
      
      <div id="hero">
        <Hero />
      </div>

      <div id="features">
        <Features />
      </div>

      <div id="showcase">
        <Showcase />
      </div>

      <div id="world">
        <Exploration />
      </div>

      <div id="identity">
        <Identity />
      </div>

      <div id="social">
        <Social />
      </div>

      <div id="faq">
        <FAQ />
      </div>

      <div id="footer">
        <FooterCTA />
      </div>
    </main>
  );
}

function LocaleRedirect() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const detectLocale = async () => {
      // 1. Check cookie
      const savedLocale = Cookies.get("NEXT_LOCALE");
      if (savedLocale && supportedLocales.some(l => l.code === savedLocale)) {
        navigate(`/${savedLocale}${location.search}${location.hash}`, { replace: true });
        return;
      }

      let matchedLocale = defaultLocale;

      try {
        // 2. Try Geo-detection
        const response = await fetch('https://ipapi.co/json/');
        if (response.ok) {
          const data = await response.json();
          const countryCode = data.country_code; // e.g., 'US', 'KR', 'JP'
          
          if (countryCode === 'KR') matchedLocale = 'ko-KR';
          else if (countryCode === 'JP') matchedLocale = 'ja-JP';
          else if (countryCode === 'VN') matchedLocale = 'vi-VN';
          else if (countryCode === 'TH') matchedLocale = 'th-TH';
          else if (countryCode === 'TW' || countryCode === 'HK' || countryCode === 'MO') matchedLocale = 'zh-Hant';
          else if (countryCode === 'RU' || countryCode === 'BY' || countryCode === 'KZ') matchedLocale = 'ru-RU';
        }
      } catch (error) {
        console.error("Geo-detection failed, falling back to browser language", error);
        // 3. Fallback to Accept-Language (browser language)
        const browserLang = navigator.language;
        
        if (browserLang.startsWith('ko')) matchedLocale = 'ko-KR';
        else if (browserLang.startsWith('ja')) matchedLocale = 'ja-JP';
        else if (browserLang.startsWith('vi')) matchedLocale = 'vi-VN';
        else if (browserLang.startsWith('th')) matchedLocale = 'th-TH';
        else if (browserLang.startsWith('zh')) matchedLocale = 'zh-Hant';
        else if (browserLang.startsWith('ru')) matchedLocale = 'ru-RU';
      }

      navigate(`/${matchedLocale}${location.search}${location.hash}`, { replace: true });
    };

    detectLocale();
  }, [navigate, location]);

  return null;
}

function LocaleWrapper({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  const location = useLocation();
  const locale = location.pathname.split('/')[1];

  useEffect(() => {
    if (locale && supportedLocales.some(l => l.code === locale)) {
      if (i18n.language !== locale) {
        i18n.changeLanguage(locale);
      }
      document.documentElement.lang = locale;
    }
  }, [locale, i18n]);

  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LocaleRedirect />} />
      <Route 
        path="/:locale/*" 
        element={
          <LocaleWrapper>
            <LandingPage />
          </LocaleWrapper>
        } 
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
