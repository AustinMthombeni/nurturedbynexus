import { motion } from 'framer-motion';
import { Flower2, Gift, HeartHandshake, MessageCircleHeart } from 'lucide-react';

const PILLARS = [
  {
    icon: Flower2,
    title: 'Beautifully Arranged Flowers',
    description:
      'Lush, full-bloom roses paired with cloud-like gypsophila and signature boutique wrapping.',
  },
  {
    icon: Gift,
    title: 'Thoughtful Gifting',
    description:
      'Designed for birthdays, anniversaries, celebrations, and heartfelt "just because" moments.',
  },
  {
    icon: HeartHandshake,
    title: 'Made with Love',
    description:
      'Every stem count—from 20 to 80 roses—is hand-tied with meticulous attention to detail.',
  },
  {
    icon: MessageCircleHeart,
    title: 'Easy WhatsApp Ordering',
    description:
      'No complicated checkouts or accounts. Pick your bouquet and order directly via WhatsApp in seconds.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#EDE2D5]/45 border-y border-[#EDE2D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D99AA7] block mb-2">
            The Boutique Promise
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#34483B]">
            Why Choose NurturedbyNexus
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-[#FFFDF8] rounded-2xl p-6 border border-[#EDE2D5] shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F8E8EC] border border-[#D99AA7]/30 flex items-center justify-center text-[#34483B] mb-4">
                  <Icon className="w-5 h-5 text-[#D99AA7]" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#34483B] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#343434]/75 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
