import { motion } from "motion/react";
import { Download } from "lucide-react";
import { useTranslation } from "react-i18next";

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center overflow-hidden pt-20">
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0 bg-obsidian">
        {/* REPLACE THIS SRC WITH YOUR UPLOADED VIDEO URL */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105"
          src="/hero-video.mp4" 
        />
        {/* Gradients for readability and depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/40 to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-transparent to-obsidian/80" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6"
        >
          <span className="inline-block py-1 px-3 border border-gold/30 rounded-full text-gold text-xs font-semibold tracking-[0.2em] uppercase bg-gold/5 backdrop-blur-sm">
            {t('hero.eyebrow', 'Wuxia Open-World Action Adventure')}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] tracking-tight mb-8 text-glow"
        >
          {t('hero.headline_1', 'Forge Your Legend in a')} <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold to-gold-light">
            {t('hero.headline_2', 'World of Blades and Wind')}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mb-12 font-light leading-relaxed"
        >
          {t('hero.subheadline', 'Step into tenth-century China as a young sword master and carve your own path through a living Wuxia world of freedom, mystery, and cinematic combat.')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <button className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-crimson hover:bg-crimson-dark text-white font-semibold text-lg uppercase tracking-wider transition-all duration-300 overflow-hidden rounded-sm">
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            <Download className="w-5 h-5" />
            <span>{t('hero.cta', 'Play Free on Windows PC')}</span>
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

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500">{t('hero.scroll', 'Discover')}</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent" />
      </motion.div>
    </section>
  );
}
