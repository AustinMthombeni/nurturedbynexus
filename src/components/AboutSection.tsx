import { motion } from 'framer-motion';
import { Heart, MessageCircle } from 'lucide-react';
import { useStoreData } from '../context/StoreDataContext';
import { buildGeneralWhatsAppUrl } from '../lib/whatsapp';
import { BotanicalSprig } from './FloralDecorations';

export function AboutSection() {
  const { settings } = useStoreData();
  const whatsappUrl = buildGeneralWhatsAppUrl(settings.contact_number);

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FFFDF8] relative overflow-hidden">
      <BotanicalSprig className="pointer-events-none absolute top-10 right-8 w-28 h-28 text-[#A8B5A0]/30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Lifestyle Collage */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 relative"
          >
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 rounded-[1.5rem] overflow-hidden shadow-lg border border-[#EDE2D5] aspect-[3/4]">
                <img
                  src="/images/lifestyle-tender-moment.jpg"
                  alt="Smiling woman admiring a fresh mauve rose bouquet"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-5 space-y-4">
                <div className="rounded-[1.25rem] overflow-hidden shadow-md border border-[#EDE2D5] aspect-square">
                  <img
                    src="/images/pastel-blush-bouquet.jpg"
                    alt="Pastel blush rose bouquet wrapped delicately"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 rounded-2xl bg-[#F8E8EC]/70 border border-[#D99AA7]/30 text-center">
                  <Heart className="w-5 h-5 text-[#D99AA7] fill-[#D99AA7] mx-auto mb-1.5" />
                  <p className="font-serif text-sm font-semibold text-[#34483B]">
                    Hand-Tied Daily
                  </p>
                  <p className="text-xs text-[#343434]/75 mt-0.5">
                    With care &amp; intention
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D99AA7] block mb-2">
              Our Story
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#34483B] leading-tight mb-5">
              {settings.about_heading}
            </h2>
            <p className="text-base sm:text-lg text-[#343434]/85 leading-relaxed mb-6">
              {settings.about_description}
            </p>
            <p className="text-sm sm:text-base text-[#343434]/75 leading-relaxed mb-8">
              At <strong className="font-semibold text-[#34483B]">{settings.business_name}</strong>, every rose is selected for its fullness, colour, and fragrance—paired with airy gypsophila and signature boutique wrapping to turn ordinary days into cherished memories.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F8E8EC] hover:bg-[#D99AA7]/25 text-[#34483B] border border-[#D99AA7]/50 font-medium text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#D99AA7]" />
              <span>Chat With Our Florist</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
