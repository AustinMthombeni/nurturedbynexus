import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStoreData } from '../context/StoreDataContext';
import { buildCartWhatsAppUrl, formatZAR } from '../lib/whatsapp';

export function CartDrawer() {
  const {
    items,
    isOpen,
    subtotal,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const { settings } = useStoreData();

  const whatsappCheckoutUrl = buildCartWhatsAppUrl(
    items,
    settings.contact_number
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-[#34483B]/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            aria-label="Flower Basket"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#FFFDF8] shadow-2xl border-l border-[#EDE2D5] flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#EDE2D5] flex items-center justify-between bg-[#F8E8EC]/40">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#34483B]" />
                <h2 className="font-serif text-xl font-semibold text-[#34483B]">
                  Your Flower Basket
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close basket"
                className="w-9 h-9 rounded-xl bg-[#FFFDF8] border border-[#EDE2D5] flex items-center justify-center text-[#34483B] hover:bg-[#F8E8EC] cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-14 h-14 rounded-2xl bg-[#F8E8EC] text-[#D99AA7] flex items-center justify-center mx-auto mb-4">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <p className="font-serif text-lg font-semibold text-[#34483B]">
                    Your basket is empty
                  </p>
                  <p className="text-sm text-[#343434]/70 mt-1">
                    Add bouquets or gypsophila accents to order together via
                    WhatsApp.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-3.5 p-3 rounded-2xl border border-[#EDE2D5] bg-[#FFFDF8]"
                  >
                    <img
                      src={item.product.image_url}
                      alt={item.product.name}
                      className="w-20 h-24 rounded-xl object-cover shrink-0 bg-[#F8E8EC]/40"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif text-sm font-semibold text-[#343434] truncate">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-[#34483B] font-semibold mt-0.5">
                          {formatZAR(item.product.price)} each
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center rounded-lg border border-[#EDE2D5] bg-[#FFFDF8]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[#34483B] hover:bg-[#F8E8EC] rounded-l-lg cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="p-1.5 text-[#34483B] hover:bg-[#F8E8EC] rounded-r-lg cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id)}
                          aria-label={`Remove ${item.product.name}`}
                          className="p-1.5 text-[#343434]/50 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-[#EDE2D5] bg-[#F8E8EC]/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#343434]/80">Subtotal</span>
                  <span className="font-serif text-xl font-bold text-[#34483B]">
                    {formatZAR(subtotal)}
                  </span>
                </div>

                <a
                  href={whatsappCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#34483B] hover:bg-[#2a3b30] text-[#FFFDF8] font-medium text-sm shadow-md transition-colors"
                >
                  <MessageCircle className="w-4.5 h-4.5 text-[#F8E8EC]" />
                  <span>Complete Order on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full py-2 text-xs text-[#343434]/65 hover:text-[#34483B] cursor-pointer"
                >
                  Clear Basket
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
