import { motion } from "motion/react";
import { Download } from "lucide-react";
import { useTranslation } from "react-i18next";

export function FooterCTA() {
  const { t } = useTranslation();

  return (
    <section className="relative py-40 overflow-hidden bg-obsidian flex flex-col items-center justify-center text-center">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        {/* REPLACE WITH UPLOADED CINEMATIC IMAGE */}
        <img
          src="/Epic Battle.jpg"
          alt="Epic Battle"
          className="absolute inset-0 w-full h-full object-cover opacity-20 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-transparent to-obsidian" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">
            {t('footer.eyebrow', 'Your Legend Does Not Start Later')}
          </span>
          <h2 className="font-serif text-5xl md:text-7xl font-bold text-white mb-8 leading-tight text-glow">
            {t('footer.headline_1', 'Enter a Free-to-Play')} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold to-gold-light">
              {t('footer.headline_2', 'Wuxia World')}
            </span>
          </h2>
          <p className="text-gray-300 text-xl md:text-2xl font-light leading-relaxed max-w-2xl mx-auto">
            {t('footer.subheadline', 'Experience combat, discovery, freedom, and story — and begin shaping a legend that feels entirely your own.')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col items-center gap-6"
        >
          <button className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-crimson hover:bg-crimson-dark text-white font-bold text-xl uppercase tracking-wider transition-all duration-300 overflow-hidden rounded-sm shadow-[0_0_40px_rgba(138,3,3,0.3)] hover:shadow-[0_0_60px_rgba(138,3,3,0.5)]">
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            <Download className="w-6 h-6" />
            <span>{t('footer.cta', 'Play Free on Windows PC')}</span>
          </button>

          <div className="flex items-center gap-4 text-xs md:text-sm text-gray-400 font-medium tracking-wide uppercase">
            <span>{t('hero.tags.0', 'Free to Play')}</span>
            <span className="w-1 h-1 rounded-full bg-gold/50" />
            <span>{t('hero.tags.1', 'Open-World Wuxia')}</span>
            <span className="w-1 h-1 rounded-full bg-gold/50" />
            <span>{t('hero.tags.2', 'Solo or Co-Op')}</span>
          </div>
        </motion.div>
      </div>

      {/* Footer Links */}
      <div className="absolute bottom-0 left-0 w-full py-8 border-t border-white/5 bg-obsidian/80 backdrop-blur-sm z-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 font-light tracking-wide">
          <p>© {new Date().getFullYear()} {t('footer.copyright', 'Where Winds Meet. All rights reserved.')}</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gold transition-colors">{t('footer.links.0', 'Privacy Policy')}</a>
            <a href="#" className="hover:text-gold transition-colors">{t('footer.links.1', 'Terms of Service')}</a>
            <a href="#" className="hover:text-gold transition-colors">{t('footer.links.2', 'Support')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
