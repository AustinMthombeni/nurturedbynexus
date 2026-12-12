import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X, MessageCircle, Flower2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStoreData } from '../context/StoreDataContext';
import { buildGeneralWhatsAppUrl } from '../lib/whatsapp';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Shop Flowers', href: '#shop' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalCount, openCart } = useCart();
  const { settings } = useStoreData();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = buildGeneralWhatsAppUrl(settings.contact_number);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFDF8]/92 backdrop-blur-md shadow-[0_6px_28px_rgba(52,72,59,0.08)] border-b border-[#EDE2D5]/80 py-2.5'
          : 'bg-[#FFFDF8]/75 backdrop-blur-sm py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="w-9 h-9 rounded-xl bg-[#F8E8EC] border border-[#D99AA7]/40 flex items-center justify-center text-[#34483B] transition-transform duration-300 group-hover:rotate-12">
            <Flower2 className="w-5 h-5 text-[#D99AA7]" />
          </span>
          <div className="leading-tight">
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#34483B] block">
              {settings.business_name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#A8B5A0] hidden sm:block">
              Floral Boutique
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-[#343434] hover:text-[#34483B] transition-colors py-1 group"
            >
              {link.label}
              <span className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-[#D99AA7] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={openCart}
            aria-label="Open flower basket"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F8E8EC]/80 hover:bg-[#F8E8EC] text-[#34483B] border border-[#D99AA7]/30 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4.5 h-4.5" />
            {totalCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-[#34483B] text-[#FFFDF8] text-[11px] font-semibold flex items-center justify-center shadow-sm">
                {totalCount}
              </span>
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#34483B] hover:bg-[#2a3b30] text-[#FFFDF8] text-sm font-medium shadow-sm transition-all duration-200 hover:-translate-y-0.5"
          >
            <MessageCircle className="w-4 h-4 text-[#F8E8EC]" />
            <span>Order Now</span>
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#EDE2D5] bg-[#FFFDF8] text-[#34483B] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-[#FFFDF8] border-t border-[#EDE2D5]"
          >
            <div className="px-4 py-5 space-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-base font-medium text-[#343434] hover:bg-[#F8E8EC]/60 hover:text-[#34483B] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-[#EDE2D5] flex flex-col gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#34483B] text-[#FFFDF8] font-medium text-sm shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-[#F8E8EC]" />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
