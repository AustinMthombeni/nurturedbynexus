import { CartItem, Product } from '../types';

export const DEFAULT_WHATSAPP_NUMBER = '27753651416';

export function normalizeWhatsAppNumber(phone?: string): string {
  const raw = (phone || DEFAULT_WHATSAPP_NUMBER).replace(/[^\d]/g, '');
  return raw || DEFAULT_WHATSAPP_NUMBER;
}

export function formatDisplayPhone(phone?: string): string {
  const digits = normalizeWhatsAppNumber(phone);
  if (digits.startsWith('27') && digits.length === 11) {
    return `+${digits.slice(0, 2)} ${digits.slice(2, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

export function formatZAR(price: number): string {
  return `R${Number(price).toLocaleString('en-ZA', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function buildSingleProductWhatsAppUrl(
  product: Product,
  phone?: string
): string {
  const number = normalizeWhatsAppNumber(phone);
  const message = `Hi! I'd like to place an order with NurturedbyNexus.

Product: ${product.name}
Price: ${formatZAR(product.price)}

Please let me know how I can proceed with the order.

Thank you!`;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildCartWhatsAppUrl(
  items: CartItem[],
  phone?: string
): string {
  const number = normalizeWhatsAppNumber(phone);
  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.name} x${item.quantity} — ${formatZAR(
        item.product.price * item.quantity
      )}`
  );
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const message = `Hi! I'd like to place an order with NurturedbyNexus.

Order Summary:
${lines.join('\n')}

Subtotal: ${formatZAR(subtotal)}

Please let me know how I can proceed with the order.

Thank you!`;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(phone?: string): string {
  const number = normalizeWhatsAppNumber(phone);
  const message = `Hi NurturedbyNexus! I would love to enquire about ordering a flower bouquet.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
