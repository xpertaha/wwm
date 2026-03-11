import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { Download } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const { t } = useTranslation();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-obsidian/90 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo Area */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-sm bg-gold/10 border border-gold/30 flex items-center justify-center">
            <span className="font-serif text-gold font-bold text-xl">W</span>
          </div>
          <span className="font-serif text-xl font-bold tracking-widest text-white hidden sm:block">
            WHERE WINDS MEET
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-[0.15em] uppercase text-gray-300">
          <a href="#features" className="hover:text-gold transition-colors">{t('navbar.links.0', 'Features')}</a>
          <a href="#world" className="hover:text-gold transition-colors">{t('navbar.links.1', 'World')}</a>
          <a href="#faq" className="hover:text-gold transition-colors">{t('navbar.links.2', 'FAQ')}</a>
        </div>

        {/* CTA & Language Switcher */}
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          
          <button className="group relative inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm uppercase tracking-wider transition-all duration-300 overflow-hidden rounded-sm">
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">{t('navbar.cta', 'Play Free')}</span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
