import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

export function Identity() {
  const { t } = useTranslation();

  return (
    <section className="relative py-40 overflow-hidden bg-obsidian">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {/* REPLACE WITH UPLOADED CHARACTER IMAGE */}
        <img
          src="/character.jpg"
          alt="Sword Master"
          className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">
            {t('identity.eyebrow', 'Become More Than a Wanderer')}
          </span>
          <h2 className="font-serif text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            {t('identity.headline_1', 'Uncover the Truth Behind Your')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light to-gold">{t('identity.headline_2', 'Identity')}</span>
          </h2>
          <p className="text-gray-300 text-xl md:text-2xl font-light leading-relaxed mb-12">
            {t('identity.subheadline', 'Shape your own path, and let the wind carry your name farther with every step.')}
          </p>
          
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center bg-gold/5">
                <span className="text-gold font-serif text-xl">1</span>
              </div>
              <p className="text-gray-400 text-lg font-light">{t('identity.items.0', 'Forge your own legend')}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center bg-gold/5">
                <span className="text-gold font-serif text-xl">2</span>
              </div>
              <p className="text-gray-400 text-lg font-light">{t('identity.items.1', 'Master cinematic martial arts')}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center bg-gold/5">
                <span className="text-gold font-serif text-xl">3</span>
              </div>
              <p className="text-gray-400 text-lg font-light">{t('identity.items.2', 'Discover ancient secrets')}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
