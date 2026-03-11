import { motion } from "motion/react";
import { User, Users, Shield } from "lucide-react";
import { useTranslation } from "react-i18next";

export function Social() {
  const { t } = useTranslation();

  return (
    <section className="py-40 px-6 bg-obsidian relative z-10">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">
            {t('social.eyebrow', 'Play Your Way')}
          </span>
          <h2 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            {t('social.headline_1', 'Solo or Shared')} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light to-gold">
              {t('social.headline_2', 'Adventure')}
            </span>
          </h2>
          <p className="text-gray-300 text-xl md:text-2xl max-w-3xl mx-auto font-light leading-relaxed">
            {t('social.subheadline', 'Follow a narrative-driven solo journey or team up with up to four players in co-op.')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-ink/50 border border-white/5 p-12 rounded-2xl flex flex-col items-center text-center hover:border-gold/30 transition-colors duration-500"
          >
            <div className="w-20 h-20 rounded-full bg-obsidian border border-white/10 flex items-center justify-center mb-8">
              <User className="w-10 h-10 text-gold" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white mb-4">{t('social.items.0.title', 'Solo Journey')}</h3>
            <p className="text-gray-400 leading-relaxed font-light">
              {t('social.items.0.description', 'Immerse yourself in a deep, narrative-driven experience where your choices shape the world around you.')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-ink/50 border border-white/5 p-12 rounded-2xl flex flex-col items-center text-center hover:border-gold/30 transition-colors duration-500 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-gold/5 to-transparent opacity-50" />
            <div className="relative z-10 w-20 h-20 rounded-full bg-obsidian border border-gold/30 flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(197,160,89,0.2)]">
              <Users className="w-10 h-10 text-gold-light" />
            </div>
            <h3 className="relative z-10 font-serif text-2xl font-bold text-white mb-4">{t('social.items.1.title', '4-Player Co-Op')}</h3>
            <p className="relative z-10 text-gray-400 leading-relaxed font-light">
              {t('social.items.1.description', 'Team up with friends to explore, fight, and uncover secrets together in a seamless shared world.')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-ink/50 border border-white/5 p-12 rounded-2xl flex flex-col items-center text-center hover:border-gold/30 transition-colors duration-500"
          >
            <div className="w-20 h-20 rounded-full bg-obsidian border border-white/10 flex items-center justify-center mb-8">
              <Shield className="w-10 h-10 text-gold" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white mb-4">{t('social.items.2.title', 'Guilds & Activities')}</h3>
            <p className="text-gray-400 leading-relaxed font-light">
              {t('social.items.2.description', 'Join deeper social systems through guilds, group activities, and shared adventures when you want more than a solo path.')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
