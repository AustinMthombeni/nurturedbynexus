import { MessageCircle } from 'lucide-react';
import { useStoreData } from '../context/StoreDataContext';
import { buildGeneralWhatsAppUrl } from '../lib/whatsapp';

export function FloatingWhatsApp() {
  const { settings } = useStoreData();
  const whatsappUrl = buildGeneralWhatsAppUrl(settings.contact_number);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#34483B] hover:bg-[#2a3b30] text-[#FFFDF8] shadow-xl shadow-[#34483B]/25 border border-[#F8E8EC]/30 transition-transform duration-200 hover:scale-105"
    >
      <MessageCircle className="w-5 h-5 text-[#F8E8EC]" />
      <span className="text-xs sm:text-sm font-medium hidden sm:inline">
        WhatsApp Order
      </span>
    </a>
  );
}
