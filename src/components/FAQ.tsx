import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

export function FAQ() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: t('faq.items.0.question', 'Is Where Winds Meet free to play?'),
      answer: t('faq.items.0.answer', 'Yes. The core game, including the main story, open-world exploration, and combat systems, is entirely free to play. We believe in letting you experience the world without a paywall.')
    },
    {
      question: t('faq.items.1.question', 'Is it only about combat?'),
      answer: t('faq.items.1.answer', 'Not at all. While combat is deep and cinematic, the game is equally focused on exploration, solving mysteries, interacting with dynamic environments, and uncovering the truth behind your identity.')
    },
    {
      question: t('faq.items.2.question', 'Can I play solo?'),
      answer: t('faq.items.2.answer', 'Absolutely. You can experience the entire narrative and explore the vast open world as a solo player. The game is designed to be a deeply personal journey if you choose to play alone.')
    },
    {
      question: t('faq.items.3.question', 'Can I play with friends?'),
      answer: t('faq.items.3.answer', 'Yes. You can team up with up to four players in co-op mode to take on challenges, explore regions, and share the adventure. There are also deeper social systems like guilds for larger group activities.')
    },
    {
      question: t('faq.items.4.question', 'What makes it feel different from other open-world RPGs?'),
      answer: t('faq.items.4.answer', 'Where Winds Meet focuses heavily on authentic Wuxia fantasy—fluid, stylish combat, unparalleled freedom of movement (like running on water and rooftops), and a world that dynamically reacts to time, weather, and your choices.')
    }
  ];

  return (
    <section className="py-40 px-6 bg-obsidian relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">
            {t('faq.eyebrow', 'Frequently Asked Questions')}
          </span>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6">
            {t('faq.headline_1', 'Answers for the')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light to-gold">{t('faq.headline_2', 'Curious')}</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border border-white/10 rounded-xl overflow-hidden bg-ink/30 hover:bg-ink/50 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-serif text-xl text-white font-medium pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-6 h-6 text-gold transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-0 text-gray-400 font-light leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
