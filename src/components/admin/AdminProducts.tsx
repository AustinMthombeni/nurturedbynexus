import React, { useState } from 'react';
import {
  Check,
  Edit3,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { formatZAR } from '../../lib/whatsapp';
import {
  createProduct,
  deleteProduct,
  updateProduct,
  uploadImageToStorage,
  validateImageFile,
} from '../../services/floralService';
import { Product } from '../../types';

interface AdminProductsProps {
  products: Product[];
  onRefresh: () => Promise<void>;
}

const CATEGORIES = [
  'Any Colour Roses',
  'Red & White Roses',
  'Add-Ons',
  'Special Occasions',
];

export function AdminProducts({ products, onRefresh }: AdminProductsProps) {
  const [editing, setEditing] = useState<Product | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Product | null>(null);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [stemCount, setStemCount] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openCreate = () => {
    setEditing(null);
    setIsCreating(true);
    setName('');
    setPrice('');
    setCategory(CATEGORIES[0]);
    setStemCount('');
    setDescription('');
    setImageUrl('');
    setImageFile(null);
    setPreviewUrl('');
    setIsFeatured(false);
    setIsActive(true);
    setError(null);
  };

  const openEdit = (product: Product) => {
    setIsCreating(false);
    setEditing(product);
    setName(product.name);
    setPrice(String(product.price));
    setCategory(product.category);
    setStemCount(product.stem_count || '');
    setDescription(product.description || '');
    setImageUrl(product.image_url);
    setImageFile(null);
    setPreviewUrl(product.image_url);
    setIsFeatured(product.is_featured);
    setIsActive(product.is_active);
    setError(null);
  };

  const closeForm = () => {
    setEditing(null);
    setIsCreating(false);
    setError(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validationErr = validateImageFile(file);
    if (validationErr) {
      setError(validationErr);
      return;
    }
    setError(null);
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedPrice = Number(price);
    if (!name.trim()) {
      setError('Product name is required.');
      return;
    }
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      setError('Please enter a valid price in ZAR.');
      return;
    }

    setSaving(true);
    try {
      let finalImageUrl = imageUrl.trim();
      if (imageFile) {
        finalImageUrl = await uploadImageToStorage(imageFile, 'products');
      }
      if (!finalImageUrl) {
        setError('Please upload a product photograph.');
        setSaving(false);
        return;
      }

      const payload = {
        name: name.trim(),
        price: parsedPrice,
        category,
        stem_count: stemCount.trim() || undefined,
        description: description.trim(),
        image_url: finalImageUrl,
        is_featured: isFeatured,
        is_active: isActive,
      };

      if (editing) {
        await updateProduct(editing.id, payload);
      } else {
        await createProduct(payload);
      }

      await onRefresh();
      closeForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save product.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (product: Product) => {
    try {
      await updateProduct(product.id, { is_active: !product.is_active });
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update visibility.');
    }
  };

  const handleToggleFeatured = async (product: Product) => {
    try {
      await updateProduct(product.id, { is_featured: !product.is_featured });
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update featured status.');
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setSaving(true);
    try {
      await deleteProduct(confirmDelete.id);
      await onRefresh();
      setConfirmDelete(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete product.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#34483B]">
            Product Management
          </h2>
          <p className="text-sm text-[#343434]/75">
            Add, edit, feature, or hide bouquets in your NurturedbyNexus catalog.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#34483B] hover:bg-[#2a3b30] text-[#FFFDF8] text-sm font-medium cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {error && !isCreating && !editing && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          {error}
        </div>
      )}

      {/* Product List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className={`rounded-2xl border bg-[#FFFDF8] p-4 flex gap-4 transition-opacity ${
              product.is_active
                ? 'border-[#EDE2D5]'
                : 'border-[#EDE2D5] opacity-65'
            }`}
          >
            <img
              src={product.image_url}
              alt={product.name}
              className="w-20 h-24 rounded-xl object-cover shrink-0 bg-[#F8E8EC]"
            />
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-base font-semibold text-[#34483B] truncate">
                    {product.name}
                  </h3>
                  <span className="font-semibold text-sm text-[#343434] shrink-0">
                    {formatZAR(product.price)}
                  </span>
                </div>
                <p className="text-xs text-[#A8B5A0] font-medium mt-0.5">
                  {product.category}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 mt-3">
                <button
                  type="button"
                  onClick={() => handleToggleFeatured(product)}
                  title="Toggle Featured"
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs cursor-pointer ${
                    product.is_featured
                      ? 'bg-[#F8E8EC] text-[#34483B] font-medium'
                      : 'bg-[#EDE2D5]/50 text-[#343434]/70'
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  <span>{product.is_featured ? 'Featured' : 'Standard'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleActive(product)}
                  title="Toggle Visibility"
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs cursor-pointer ${
                    product.is_active
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-neutral-100 text-neutral-600'
                  }`}
                >
                  {product.is_active ? (
                    <Eye className="w-3 h-3" />
                  ) : (
                    <EyeOff className="w-3 h-3" />
                  )}
                  <span>{product.is_active ? 'Visible' : 'Hidden'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => openEdit(product)}
                  className="ml-auto p-1.5 rounded-lg hover:bg-[#F8E8EC] text-[#34483B] cursor-pointer"
                  aria-label={`Edit ${product.name}`}
                >
                  <Edit3 className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmDelete(product)}
                  className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 cursor-pointer"
                  aria-label={`Delete ${product.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Modal */}
      {(isCreating || editing) && (
        <div className="fixed inset-0 z-50 bg-[#34483B]/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FFFDF8] rounded-2xl border border-[#EDE2D5] max-w-lg w-full p-6 shadow-2xl my-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl font-semibold text-[#34483B]">
                {editing ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button
                type="button"
                onClick={closeForm}
                className="p-1.5 rounded-lg hover:bg-[#F8E8EC] text-[#34483B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#34483B] mb-1.5">
                  Bouquet Photograph (JPG, PNG, WebP, max 5MB)
                </label>
                <div className="flex items-center gap-4">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-20 h-24 rounded-xl object-cover border border-[#EDE2D5]"
                    />
                  ) : (
                    <div className="w-20 h-24 rounded-xl bg-[#F8E8EC]/50 border border-dashed border-[#D99AA7] flex items-center justify-center text-xs text-[#343434]/60">
                      Preview
                    </div>
                  )}
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F8E8EC] hover:bg-[#D99AA7]/25 text-[#34483B] text-sm font-medium cursor-pointer">
                    <Upload className="w-4 h-4" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#34483B] mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Any Colour Roses — 40 Stems"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm focus:outline-none focus:border-[#D99AA7]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#34483B] mb-1">
                    Price (ZAR) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="1"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="550"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm focus:outline-none focus:border-[#D99AA7]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#34483B] mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm focus:outline-none focus:border-[#D99AA7]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#34483B] mb-1">
                    Stem Count (Optional)
                  </label>
                  <input
                    type="text"
                    value={stemCount}
                    onChange={(e) => setStemCount(e.target.value)}
                    placeholder="e.g. 40 Stems"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm focus:outline-none focus:border-[#D99AA7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#34483B] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the bouquet, wrapping style, and occasion..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm focus:outline-none focus:border-[#D99AA7]"
                />
              </div>

              <div className="flex items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-sm text-[#343434] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="rounded accent-[#34483B]"
                  />
                  <span>Featured on Storefront</span>
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-[#343434] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="rounded accent-[#34483B]"
                  />
                  <span>Visible to Customers</span>
                </label>
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-[#EDE2D5]">
                <button
                  type="button"
                  onClick={closeForm}
                  className="px-4 py-2.5 rounded-xl border border-[#EDE2D5] text-sm font-medium text-[#343434] hover:bg-[#EDE2D5]/40 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#34483B] hover:bg-[#2a3b30] text-[#FFFDF8] text-sm font-medium disabled:opacity-60 cursor-pointer"
                >
                  {saving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                  <span>{editing ? 'Save Changes' : 'Create Product'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-[#34483B]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF8] rounded-2xl border border-[#EDE2D5] max-w-sm w-full p-6 shadow-2xl">
            <h3 className="font-serif text-xl font-semibold text-[#34483B] mb-2">
              Delete Product?
            </h3>
            <p className="text-sm text-[#343434]/80 mb-5">
              Are you sure you want to permanently remove{' '}
              <strong>{confirmDelete.name}</strong>? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-xl border border-[#EDE2D5] text-sm font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={saving}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium cursor-pointer"
              >
                {saving ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
