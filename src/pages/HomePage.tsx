import { AboutSection } from '../components/AboutSection';
import { CartDrawer } from '../components/CartDrawer';
import { ContactFooter } from '../components/ContactFooter';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';
import { GallerySection } from '../components/GallerySection';
import { HeroSection } from '../components/HeroSection';
import { Navbar } from '../components/Navbar';
import { ShopSection } from '../components/ShopSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';

export function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#343434]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ShopSection />
        <GallerySection />
        <AboutSection />
        <WhyChooseUsSection />
      </main>
      <ContactFooter />
      <CartDrawer />
      <FloatingWhatsApp />
    </div>
  );
}
