import { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { formatZAR } from '../../lib/whatsapp';
import { updateProduct } from '../../services/floralService';
import { Product } from '../../types';

interface AdminPricesProps {
  products: Product[];
  onRefresh: () => Promise<void>;
}

export function AdminPrices({ products, onRefresh }: AdminPricesProps) {
  const [drafts, setDrafts] = useState<
    Record<string, { name: string; price: string }>
  >({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const getDraft = (product: Product) =>
    drafts[product.id] ?? {
      name: product.name,
      price: String(product.price),
    };

  const setField = (
    product: Product,
    field: 'name' | 'price',
    value: string
  ) => {
    const current = getDraft(product);
    setDrafts((prev) => ({
      ...prev,
      [product.id]: { ...current, [field]: value },
    }));
  };

  const handleSaveRow = async (product: Product) => {
    const draft = getDraft(product);
    const parsedPrice = Number(draft.price);
    if (!draft.name.trim() || Number.isNaN(parsedPrice) || parsedPrice < 0) {
      setError('Please enter a valid name and non-negative ZAR price.');
      return;
    }

    setError(null);
    setStatusMsg(null);
    setSavingId(product.id);
    try {
      await updateProduct(product.id, {
        name: draft.name.trim(),
        price: parsedPrice,
      });
      await onRefresh();
      setStatusMsg(`Updated "${draft.name.trim()}" to ${formatZAR(parsedPrice)}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update price.');
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-[#34483B]">
          Price Management (ZAR)
        </h2>
        <p className="text-sm text-[#343434]/75">
          Quickly update bouquet names and South African Rand (R) prices. Changes
          reflect immediately on the live storefront.
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          {error}
        </div>
      )}
      {statusMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
          {statusMsg}
        </div>
      )}

      <div className="bg-[#FFFDF8] rounded-2xl border border-[#EDE2D5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8E8EC]/50 border-b border-[#EDE2D5] text-xs uppercase tracking-wider text-[#34483B]">
                <th className="py-3.5 px-4 font-semibold">Category</th>
                <th className="py-3.5 px-4 font-semibold">Product Name</th>
                <th className="py-3.5 px-4 font-semibold">Price (R)</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDE2D5] text-sm">
              {products.map((product) => {
                const draft = getDraft(product);
                const isDirty =
                  draft.name !== product.name ||
                  Number(draft.price) !== product.price;
                return (
                  <tr key={product.id} className="hover:bg-[#F8E8EC]/20">
                    <td className="py-3 px-4 text-xs text-[#A8B5A0] font-medium whitespace-nowrap">
                      {product.category}
                    </td>
                    <td className="py-3 px-4 min-w-[220px]">
                      <input
                        type="text"
                        value={draft.name}
                        onChange={(e) =>
                          setField(product, 'name', e.target.value)
                        }
                        className="w-full px-3 py-1.5 rounded-lg border border-[#EDE2D5] bg-white text-sm focus:outline-none focus:border-[#D99AA7]"
                      />
                    </td>
                    <td className="py-3 px-4 w-36">
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#34483B]">
                          R
                        </span>
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={draft.price}
                          onChange={(e) =>
                            setField(product, 'price', e.target.value)
                          }
                          className="w-full pl-7 pr-3 py-1.5 rounded-lg border border-[#EDE2D5] bg-white text-sm focus:outline-none focus:border-[#D99AA7]"
                        />
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        disabled={!isDirty || savingId === product.id}
                        onClick={() => handleSaveRow(product)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#34483B] hover:bg-[#2a3b30] text-[#FFFDF8] text-xs font-medium disabled:opacity-40 cursor-pointer"
                      >
                        {savingId === product.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Check className="w-3.5 h-3.5" />
                        )}
                        <span>Save</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
