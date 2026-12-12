import { motion } from 'framer-motion';
import { Flower2, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStoreData } from '../context/StoreDataContext';
import {
  buildGeneralWhatsAppUrl,
  formatDisplayPhone,
} from '../lib/whatsapp';

export function ContactFooter() {
  const { settings } = useStoreData();
  const whatsappUrl = buildGeneralWhatsAppUrl(settings.contact_number);
  const displayPhone = formatDisplayPhone(settings.contact_number);

  return (
    <>
      {/* Contact CTA Section */}
      <section id="contact" className="py-16 sm:py-24 bg-[#FFFDF8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="relative rounded-[2rem] bg-gradient-to-br from-[#F8E8EC] via-[#FFFDF8] to-[#EDE2D5]/80 border border-[#D99AA7]/40 p-8 sm:p-12 text-center shadow-sm overflow-hidden"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFDF8] border border-[#D99AA7]/40 text-xs font-medium text-[#34483B] mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#D99AA7]" />
              Bespoke Orders &amp; Enquiries
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#34483B] mb-4">
              Let&apos;s Craft Something Beautiful
            </h2>

            <p className="text-sm sm:text-base text-[#343434]/80 max-w-xl mx-auto mb-8 leading-relaxed">
              {settings.contact_intro}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#34483B] hover:bg-[#2a3b30] text-[#FFFDF8] font-medium text-sm sm:text-base shadow-md transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4.5 h-4.5 text-[#F8E8EC]" />
                <span>Message Us on WhatsApp</span>
              </a>

              <a
                href={`tel:+${settings.contact_number.replace(/[^\d]/g, '')}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFFDF8] border border-[#EDE2D5] text-[#34483B] font-medium text-sm sm:text-base hover:bg-[#F8E8EC]/50 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D99AA7]" />
                <span>{displayPhone}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Boutique Footer */}
      <footer className="bg-[#34483B] text-[#FFFDF8] pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-[#FFFDF8]/15">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-9 h-9 rounded-xl bg-[#FFFDF8]/10 flex items-center justify-center">
                  <Flower2 className="w-5 h-5 text-[#F8E8EC]" />
                </span>
                <span className="font-serif text-2xl font-semibold">
                  {settings.business_name}
                </span>
              </div>
              <p className="text-sm text-[#FFFDF8]/75 max-w-xs leading-relaxed">
                {settings.footer_text}
              </p>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#F8E8EC] font-semibold mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FFFDF8]/80">
                <li>
                  <a href="#home" className="hover:text-[#F8E8EC] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#shop" className="hover:text-[#F8E8EC] transition-colors">
                    Shop Flowers
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#F8E8EC] transition-colors">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#F8E8EC] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#F8E8EC] transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#F8E8EC] font-semibold mb-4">
                Order via WhatsApp
              </h3>
              <p className="text-sm text-[#FFFDF8]/80 mb-3">
                Direct WhatsApp: <span className="font-medium text-[#FFFDF8]">{displayPhone}</span>
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F8E8EC] text-[#34483B] text-sm font-medium hover:bg-[#FFFDF8] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Start WhatsApp Order</span>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFFDF8]/65">
            <p>
              &copy; {new Date().getFullYear()} {settings.business_name}. All rights
              reserved.
            </p>
            <Link
              to="/admin"
              className="hover:text-[#F8E8EC] transition-colors"
            >
              Boutique Admin
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
