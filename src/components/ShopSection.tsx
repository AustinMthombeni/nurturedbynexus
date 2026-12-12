import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FileText,
  MessageCircle,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStoreData } from '../context/StoreDataContext';
import { buildSingleProductWhatsAppUrl, formatZAR } from '../lib/whatsapp';
import { Product } from '../types';

export function ShopSection() {
  const { products, settings } = useStoreData();
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('All Flowers');
  const [showPricelist, setShowPricelist] = useState(false);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ['All Flowers', ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All Flowers') return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <section id="shop" className="py-16 sm:py-24 bg-[#FFFDF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D99AA7] block mb-2">
              Our Floral Collection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#34483B]">
              Curated Rose Bouquets
            </h2>
            <p className="text-[#343434]/80 mt-2.5 max-w-xl text-sm sm:text-base">
              Choose your preferred rose palette and stem count. Order a single
              bouquet instantly on WhatsApp or add multiple arrangements to your
              basket.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowPricelist(true)}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F8E8EC]/80 hover:bg-[#F8E8EC] text-[#34483B] border border-[#D99AA7]/40 text-sm font-medium transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#D99AA7]" />
            <span>View Official Pricelist</span>
          </button>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[#34483B] text-[#FFFDF8] shadow-sm'
                    : 'bg-[#EDE2D5]/55 text-[#343434] hover:bg-[#F8E8EC] hover:text-[#34483B]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Product Grid: 2 cols on mobile & tablet, 3-4 on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              contactNumber={settings.contact_number}
              onAddToCart={() => addToCart(product)}
            />
          ))}
        </div>
      </div>

      {/* Official Pricelist Modal */}
      <AnimatePresence>
        {showPricelist && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPricelist(false)}
            className="fixed inset-0 z-50 bg-[#34483B]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full bg-[#FFFDF8] rounded-2xl overflow-hidden shadow-2xl border border-[#EDE2D5]"
            >
              <button
                type="button"
                onClick={() => setShowPricelist(false)}
                aria-label="Close pricelist"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#FFFDF8]/90 text-[#34483B] flex items-center justify-center shadow cursor-pointer hover:bg-[#F8E8EC]"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src="/images/pricelist-reference.jpg"
                alt="NurturedbyNexus Official Flower Pricelist"
                className="w-full h-auto object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ProductCard({
  product,
  index,
  contactNumber,
  onAddToCart,
}: {
  product: Product;
  index: number;
  contactNumber: string;
  onAddToCart: () => void;
}) {
  const whatsappUrl = buildSingleProductWhatsAppUrl(product, contactNumber);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3) }}
      className="group flex flex-col bg-[#FFFDF8] rounded-2xl border border-[#EDE2D5] overflow-hidden shadow-[0_4px_20px_rgba(52,72,59,0.04)] hover:shadow-[0_14px_34px_rgba(52,72,59,0.1)] hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[4/4.6] overflow-hidden bg-[#F8E8EC]/40">
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {product.is_featured && (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFFDF8]/92 backdrop-blur-sm text-[#34483B] text-[10px] sm:text-xs font-medium shadow-xs">
            <Sparkles className="w-3 h-3 text-[#D99AA7]" />
            Popular
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4.5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#A8B5A0] font-semibold">
            {product.category}
          </span>
          <span className="font-serif text-base sm:text-lg font-bold text-[#34483B] shrink-0">
            {formatZAR(product.price)}
          </span>
        </div>

        <h3 className="font-serif text-sm sm:text-lg font-semibold text-[#343434] leading-snug mb-1.5">
          {product.name}
        </h3>

        {product.description && (
          <p className="text-xs sm:text-sm text-[#343434]/70 line-clamp-2 mb-4 flex-1">
            {product.description}
          </p>
        )}

        {/* Actions */}
        <div className="mt-auto flex flex-col sm:flex-row gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#34483B] hover:bg-[#2a3b30] text-[#FFFDF8] text-xs sm:text-sm font-medium transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#F8E8EC] shrink-0" />
            <span className="truncate">Order Bouquet</span>
          </a>

          <button
            type="button"
            onClick={onAddToCart}
            aria-label={`Add ${product.name} to basket`}
            title="Add to Basket"
            className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl bg-[#F8E8EC]/80 hover:bg-[#F8E8EC] text-[#34483B] border border-[#D99AA7]/40 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span className="sm:hidden">Basket</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
