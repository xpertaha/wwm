import { motion } from "motion/react";
import { Swords, Globe, Map, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

export function Features() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Swords,
      title: t('features.items.0.title', 'Fluid Wuxia Combat'),
      description: t('features.items.0.description', 'Master a fighting style that feels fast, elegant, and deadly. Switch between melee, ranged, and stealth-based approaches with weapons like swords, spears, dual blades, bows, fans, and umbrellas.'),
    },
    {
      icon: Globe,
      title: t('features.items.1.title', 'A Living Open World'),
      description: t('features.items.1.description', 'Explore bustling cities, hidden temples, forgotten tombs, forests, and ancient roads across more than 20 distinct regions. The world shifts with time, weather, and your choices, turning every journey into something personal.'),
    },
    {
      icon: Map,
      title: t('features.items.2.title', 'Freedom Beyond the Main Path'),
      description: t('features.items.2.description', 'This is not a game that traps you in one narrow route. Choose how you explore, who you become, and what kind of legend you leave behind.'),
    },
    {
      icon: Users,
      title: t('features.items.3.title', 'Solo or Shared Adventure'),
      description: t('features.items.3.description', 'Follow a narrative-driven solo journey or team up with up to four players in co-op. Join deeper social systems through guilds, group activities, and shared adventures when you want more than a solo path.'),
    },
  ];

  return (
    <section className="py-32 px-6 bg-obsidian relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">
            {t('features.eyebrow', 'Why This Game Hits Different')}
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6">
            {t('features.headline_1', 'Built for Legends,')} <span className="text-gray-500 italic font-light">{t('features.headline_2', 'Not Tourists')}</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-light">
            {t('features.subheadline', 'Four reasons this world pulls you in and refuses to let go.')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-ink/50 border border-white/5 p-8 md:p-12 rounded-2xl overflow-hidden hover:border-gold/30 transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-full bg-obsidian border border-white/10 flex items-center justify-center mb-8 group-hover:border-gold/50 group-hover:bg-gold/10 transition-all duration-500">
                  <feature.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-gold-light transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed font-light text-lg">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
