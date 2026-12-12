import { motion } from 'framer-motion';
import { ArrowDownRight, Heart, MessageCircle, Sparkles } from 'lucide-react';
import { useStoreData } from '../context/StoreDataContext';
import { buildGeneralWhatsAppUrl } from '../lib/whatsapp';
import {
  BotanicalSprig,
  DelicateRoseWatermark,
  FloatingPetals,
} from './FloralDecorations';

export function HeroSection() {
  const { settings } = useStoreData();
  const whatsappUrl = buildGeneralWhatsAppUrl(settings.contact_number);

  return (
    <section
      id="home"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28 overflow-hidden bg-gradient-to-b from-[#F8E8EC]/70 via-[#FFFDF8] to-[#FFFDF8]"
    >
      <FloatingPetals />

      {/* Subtle rotating rose watermark */}
      <DelicateRoseWatermark className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 sm:w-[420px] sm:h-[420px] text-[#D99AA7]/25" />
      <BotanicalSprig className="pointer-events-none absolute bottom-10 left-4 w-24 h-24 text-[#A8B5A0]/35 hidden md:block" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 text-center lg:text-left order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFDF8] border border-[#D99AA7]/40 shadow-xs mb-5">
              <Heart className="w-3.5 h-3.5 text-[#D99AA7] fill-[#D99AA7]" />
              <span className="text-xs font-medium tracking-wider uppercase text-[#34483B]">
                {settings.hero_badge || 'Made with love'}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#34483B] leading-[1.1] tracking-tight mb-5">
              {settings.hero_heading}
            </h1>

            <p className="text-base sm:text-lg text-[#343434]/85 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              {settings.hero_description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#34483B] hover:bg-[#2a3b30] text-[#FFFDF8] font-medium text-sm sm:text-base shadow-md shadow-[#34483B]/15 transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Our Flowers</span>
                <ArrowDownRight className="w-4 h-4 text-[#F8E8EC]" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#FFFDF8] hover:bg-[#F8E8EC]/60 text-[#34483B] border border-[#D99AA7]/60 font-medium text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4 text-[#D99AA7]" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Boutique Highlights */}
            <div className="mt-9 pt-6 border-t border-[#EDE2D5] grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-left">
              <div>
                <p className="font-serif text-lg sm:text-xl font-semibold text-[#34483B]">
                  20–80
                </p>
                <p className="text-xs text-[#343434]/70">Fresh Rose Stems</p>
              </div>
              <div>
                <p className="font-serif text-lg sm:text-xl font-semibold text-[#34483B]">
                  Bespoke
                </p>
                <p className="text-xs text-[#343434]/70">Custom Colour Wraps</p>
              </div>
              <div>
                <p className="font-serif text-lg sm:text-xl font-semibold text-[#34483B]">
                  Instant
                </p>
                <p className="text-xs text-[#343434]/70">WhatsApp Ordering</p>
              </div>
            </div>
          </motion.div>

          {/* Visual Lifestyle Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
            className="lg:col-span-6 order-1 lg:order-2 relative"
          >
            <div className="relative mx-auto max-w-md sm:max-w-lg lg:max-w-none">
              {/* Soft organic backdrop */}
              <div className="absolute -inset-3 sm:-inset-5 rounded-[2rem] bg-gradient-to-tr from-[#F8E8EC] via-[#EDE2D5]/70 to-[#A8B5A0]/25 -rotate-2" />

              {/* Main Lifestyle Photo */}
              <div className="relative rounded-[1.75rem] overflow-hidden shadow-xl border border-[#FFFDF8] aspect-[4/5] sm:aspect-[4/4.4] bg-[#EDE2D5]">
                <img
                  src="/images/lifestyle-garden-bouquet.jpg"
                  alt="Woman holding a lush NurturedbyNexus rose and gypsophila bouquet in a sunlit garden"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#34483B]/35 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center justify-between gap-3 bg-[#FFFDF8]/92 backdrop-blur-md rounded-2xl px-4 py-3 border border-[#EDE2D5] shadow-sm">
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-[#D99AA7] font-semibold">
                      Signature Craft
                    </p>
                    <p className="font-serif text-sm sm:text-base font-semibold text-[#34483B]">
                      60-Stem Mauve Rose Bouquet
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F8E8EC] text-[#34483B] text-xs font-medium shrink-0">
                    <Sparkles className="w-3.5 h-3.5 text-[#D99AA7]" />
                    From R450
                  </span>
                </div>
              </div>

              {/* Floating Secondary Bouquet Thumbnail */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="hidden sm:block absolute -left-8 top-8 w-32 lg:w-36 rounded-2xl overflow-hidden border-2 border-[#FFFDF8] shadow-lg bg-[#FFFDF8] rotate-[-4deg]"
              >
                <img
                  src="/images/blush-ribbon-bouquet.jpg"
                  alt="Blush pink and cream roses with satin ribbon"
                  className="w-full h-36 object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
