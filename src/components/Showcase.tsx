import { motion } from "motion/react";
import { Play } from "lucide-react";
import { useTranslation } from "react-i18next";

export function Showcase() {
  const { t } = useTranslation();

  return (
    <section className="relative py-40 overflow-hidden bg-obsidian">
      {/* Background layer */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-transparent to-obsidian z-10" />
        
        {/* REPLACE THIS SRC WITH YOUR UPLOADED GAMEPLAY VIDEO URL */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105 filter blur-[2px]"
          src="/hero-video.mp4" 
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">
            {t('showcase.eyebrow', 'See It in Motion')}
          </span>
          <h2 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 text-glow">
            {t('showcase.headline_1', 'Every Encounter Feels Like a')} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light to-gold">
              {t('showcase.headline_2', 'Wuxia Film')}
            </span>
          </h2>
          <p className="text-gray-300 text-xl md:text-2xl max-w-3xl mx-auto font-light leading-relaxed">
            {t('showcase.subheadline', 'Move across rooftops, clash blades in cinematic duels, and turn every battle into a display of skill, timing, and style.')}
          </p>
        </motion.div>

        {/* Video Player Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl group cursor-pointer"
        >
          {/* REPLACE THIS SRC WITH YOUR UPLOADED HIGH-RES GAMEPLAY VIDEO URL */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            src="/hero-video.mp4"
          />
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-colors duration-500">
            <div className="w-24 h-24 rounded-full bg-gold/20 backdrop-blur-md border border-gold/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <Play className="w-10 h-10 text-gold-light ml-2" fill="currentColor" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
