import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useStoreData } from '../context/StoreDataContext';

export function GallerySection() {
  const { gallery } = useStoreData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(gallery.map((g) => g.category)));
    return ['All', ...unique];
  }, [gallery]);

  const filteredGallery = useMemo(() => {
    if (selectedCategory === 'All') return gallery;
    return gallery.filter((g) => g.category === selectedCategory);
  }, [gallery, selectedCategory]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredGallery.length) % filteredGallery.length
    );
  }, [filteredGallery.length]);
  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredGallery.length
    );
  }, [filteredGallery.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeImage =
    lightboxIndex !== null ? filteredGallery[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#FFFDF8] via-[#F8E8EC]/35 to-[#FFFDF8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D99AA7] block mb-2">
            Moments in Bloom
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#34483B]">
            Floral Lookbook &amp; Gallery
          </h2>
          <p className="text-[#343434]/80 mt-2.5 text-sm sm:text-base">
            From sunlit celebrations to signature wrapped bouquets, explore our
            latest arrangements crafted at NurturedbyNexus.
          </p>
        </motion.div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#34483B] text-[#FFFDF8]'
                  : 'bg-[#FFFDF8] text-[#343434] border border-[#EDE2D5] hover:bg-[#F8E8EC]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Columns */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3.5 sm:gap-5 space-y-3.5 sm:space-y-5">
          {filteredGallery.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative block w-full break-inside-avoid rounded-2xl overflow-hidden border border-[#EDE2D5] bg-[#FFFDF8] shadow-xs hover:shadow-xl transition-all duration-300 text-left cursor-pointer"
            >
              <img
                src={item.image_url}
                alt={item.caption || 'NurturedbyNexus floral arrangement'}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#34483B]/75 via-[#34483B]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5">
                <span className="self-end w-8 h-8 rounded-full bg-[#FFFDF8]/90 text-[#34483B] flex items-center justify-center shadow">
                  <Expand className="w-4 h-4" />
                </span>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#F8E8EC] font-medium block">
                    {item.category}
                  </span>
                  <p className="text-xs sm:text-sm text-[#FFFDF8] font-medium line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#1f2922]/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery viewer"
              className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-[#FFFDF8]/90 text-[#34483B] flex items-center justify-center shadow-lg hover:bg-[#F8E8EC] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {filteredGallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 z-20 w-11 h-11 rounded-full bg-[#FFFDF8]/90 text-[#34483B] flex items-center justify-center shadow-lg hover:bg-[#F8E8EC] cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 z-20 w-11 h-11 rounded-full bg-[#FFFDF8]/90 text-[#34483B] flex items-center justify-center shadow-lg hover:bg-[#F8E8EC] cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <motion.div
              key={activeImage.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full flex flex-col items-center"
            >
              <img
                src={activeImage.image_url}
                alt={activeImage.caption}
                className="max-h-[78vh] w-auto rounded-2xl object-contain shadow-2xl border border-[#FFFDF8]/20"
              />
              {(activeImage.caption || activeImage.category) && (
                <div className="mt-4 text-center px-4">
                  <span className="text-[11px] uppercase tracking-widest text-[#F8E8EC]">
                    {activeImage.category}
                  </span>
                  <p className="text-sm sm:text-base text-[#FFFDF8] mt-1">
                    {activeImage.caption}
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
