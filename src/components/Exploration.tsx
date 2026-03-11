import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

export function Exploration() {
  const { t } = useTranslation();

  return (
    <section className="py-40 px-6 bg-obsidian relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex-1 lg:pr-12"
        >
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">
            {t('exploration.eyebrow', 'A World Worth Staying In')}
          </span>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
            {t('exploration.headline_1', 'More Than a Map.')} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light to-gold">
              {t('exploration.headline_2', 'A World That Breathes.')}
            </span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed mb-8">
            {t('exploration.subheadline_1', 'From lantern-lit cities to quiet shrines hidden in the wild, the world is filled with places that feel alive, layered, and worth chasing.')}
          </p>
          <p className="text-gray-400 text-lg font-light leading-relaxed">
            {t('exploration.subheadline_2', 'With thousands of points of interest, dynamic environments, and authentic activities woven into the world, curiosity is constantly rewarded.')}
          </p>
          
          <div className="mt-12 grid grid-cols-2 gap-8">
            <div>
              <div className="text-4xl font-serif font-bold text-gold mb-2">{t('exploration.stats.0.value', '20+')}</div>
              <div className="text-sm uppercase tracking-widest text-gray-500 font-semibold">{t('exploration.stats.0.label', 'Distinct Regions')}</div>
            </div>
            <div>
              <div className="text-4xl font-serif font-bold text-gold mb-2">{t('exploration.stats.1.value', '1,000s')}</div>
              <div className="text-sm uppercase tracking-widest text-gray-500 font-semibold">{t('exploration.stats.1.label', 'Points of Interest')}</div>
            </div>
          </div>
        </motion.div>

        {/* Image Grid / Parallax Area */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex-1 relative w-full aspect-square lg:aspect-auto lg:h-[700px]"
        >
          {/* Main Image */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            {/* REPLACE WITH UPLOADED ENVIRONMENT IMAGE */}
            <img
              src="/landscape 1.jpg"
              alt="Ancient Chinese City"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />
          </div>

          {/* Floating Secondary Image */}
          <motion.div
            initial={{ y: 50 }}
            whileInView={{ y: -20 }}
            viewport={{ once: false }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute -bottom-10 -left-10 w-2/3 aspect-[4/3] rounded-xl overflow-hidden border border-gold/20 shadow-2xl hidden md:block"
          >
            {/* REPLACE WITH UPLOADED ENVIRONMENT IMAGE */}
            <img
              src="/Showdown.jpg"
              alt="Misty Mountains"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </motion.div>
        
      </div>
    </section>
  );
}
