import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  createGalleryImage,
  deleteGalleryImage,
  updateGalleryImage,
  uploadImageToStorage,
  validateImageFile,
} from '../../services/floralService';
import { GalleryImage } from '../../types';

interface AdminGalleryProps {
  gallery: GalleryImage[];
  onRefresh: () => Promise<void>;
}

const GALLERY_CATEGORIES = ['Bouquets', 'Lifestyle', 'Celebrations'];

export function AdminGallery({ gallery, onRefresh }: AdminGalleryProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState(GALLERY_CATEGORIES[0]);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    const err = validateImageFile(selected);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please select an image file to upload.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const url = await uploadImageToStorage(file, 'gallery');
      const nextOrder =
        gallery.reduce((max, g) => Math.max(max, g.display_order), 0) + 1;
      await createGalleryImage({
        image_url: url,
        caption: caption.trim(),
        category,
        display_order: nextOrder,
        is_visible: true,
      });
      await onRefresh();
      setShowAdd(false);
      setCaption('');
      setFile(null);
      setPreview('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleVisible = async (item: GalleryImage) => {
    try {
      await updateGalleryImage(item.id, { is_visible: !item.is_visible });
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    }
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= gallery.length) return;
    const current = gallery[index];
    const swapWith = gallery[targetIndex];
    try {
      await Promise.all([
        updateGalleryImage(current.id, {
          display_order: swapWith.display_order,
        }),
        updateGalleryImage(swapWith.id, {
          display_order: current.display_order,
        }),
      ]);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reorder failed.');
    }
  };

  const handleDelete = async (item: GalleryImage) => {
    if (!window.confirm('Remove this image from the gallery?')) return;
    try {
      await deleteGalleryImage(item.id);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#34483B]">
            Gallery Management
          </h2>
          <p className="text-sm text-[#343434]/75">
            Upload, caption, reorder, and control which photographs appear in the
            homepage lookbook.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#34483B] hover:bg-[#2a3b30] text-[#FFFDF8] text-sm font-medium cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Gallery Photo</span>
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {gallery.map((item, idx) => (
          <div
            key={item.id}
            className={`rounded-2xl border border-[#EDE2D5] bg-[#FFFDF8] overflow-hidden flex flex-col ${
              item.is_visible ? '' : 'opacity-60'
            }`}
          >
            <div className="aspect-[4/4.2] bg-[#F8E8EC]/30 overflow-hidden">
              <img
                src={item.image_url}
                alt={item.caption}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#A8B5A0] font-semibold">
                  {item.category}
                </span>
                <p className="text-xs text-[#343434] mt-0.5 line-clamp-2">
                  {item.caption || 'No caption'}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#EDE2D5]">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    aria-label="Move up"
                    className="p-1.5 rounded-lg hover:bg-[#F8E8EC] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === gallery.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    aria-label="Move down"
                    className="p-1.5 rounded-lg hover:bg-[#F8E8EC] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleToggleVisible(item)}
                    className="p-1.5 rounded-lg hover:bg-[#F8E8EC] text-[#34483B] cursor-pointer"
                    title={item.is_visible ? 'Hide from homepage' : 'Show on homepage'}
                  >
                    {item.is_visible ? (
                      <Eye className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 cursor-pointer"
                    title="Delete photo"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 bg-[#34483B]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF8] rounded-2xl border border-[#EDE2D5] max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl font-semibold text-[#34483B]">
                Upload Gallery Image
              </h3>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="p-1.5 rounded-lg hover:bg-[#F8E8EC] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpload} className="space-y-4">
              <div className="flex items-center gap-4">
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-20 h-24 rounded-xl object-cover border border-[#EDE2D5]"
                  />
                ) : (
                  <div className="w-20 h-24 rounded-xl bg-[#F8E8EC]/50 border border-dashed border-[#D99AA7] flex items-center justify-center text-xs text-[#343434]/60">
                    Preview
                  </div>
                )}
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F8E8EC] text-[#34483B] text-sm font-medium cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <span>Choose Image</span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                    onChange={handleFile}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#34483B] mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm"
                >
                  {GALLERY_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#34483B] mb-1">
                  Caption
                </label>
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Describe this floral moment..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="px-4 py-2 rounded-xl border border-[#EDE2D5] text-sm font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#34483B] text-[#FFFDF8] text-sm font-medium cursor-pointer disabled:opacity-60"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Upload</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
