import React, { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { updateWebsiteSettings } from '../../services/floralService';
import { WebsiteSettings } from '../../types';

interface AdminContentProps {
  settings: WebsiteSettings;
  onRefresh: () => Promise<void>;
}

export function AdminContent({ settings, onRefresh }: AdminContentProps) {
  const [form, setForm] = useState<WebsiteSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSavedMsg(null);
    try {
      await updateWebsiteSettings({
        business_name: form.business_name,
        hero_badge: form.hero_badge,
        hero_heading: form.hero_heading,
        hero_description: form.hero_description,
        about_heading: form.about_heading,
        about_description: form.about_description,
        contact_number: form.contact_number,
        contact_intro: form.contact_intro,
        footer_text: form.footer_text,
      });
      await onRefresh();
      setSavedMsg('Website content updated successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save content.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-[#34483B]">
          Website Content Management
        </h2>
        <p className="text-sm text-[#343434]/75">
          Edit your hero copy, about story, WhatsApp number, and footer text
          without touching source code.
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          {error}
        </div>
      )}
      {savedMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
          {savedMsg}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-[#FFFDF8] rounded-2xl border border-[#EDE2D5] p-6 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#34483B] mb-1">
              Business Name
            </label>
            <input
              type="text"
              value={form.business_name}
              onChange={(e) =>
                setForm({ ...form, business_name: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#34483B] mb-1">
              WhatsApp Number (digits, e.g. 27753651416)
            </label>
            <input
              type="text"
              value={form.contact_number}
              onChange={(e) =>
                setForm({ ...form, contact_number: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#34483B] mb-1">
              Hero Badge Label
            </label>
            <input
              type="text"
              value={form.hero_badge}
              onChange={(e) => setForm({ ...form, hero_badge: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#34483B] mb-1">
              Hero Heading
            </label>
            <input
              type="text"
              value={form.hero_heading}
              onChange={(e) =>
                setForm({ ...form, hero_heading: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#34483B] mb-1">
            Hero Description
          </label>
          <textarea
            rows={2}
            value={form.hero_description}
            onChange={(e) =>
              setForm({ ...form, hero_description: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#34483B] mb-1">
            About Section Heading
          </label>
          <input
            type="text"
            value={form.about_heading}
            onChange={(e) => setForm({ ...form, about_heading: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#34483B] mb-1">
            About Section Story
          </label>
          <textarea
            rows={3}
            value={form.about_description}
            onChange={(e) =>
              setForm({ ...form, about_description: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#34483B] mb-1">
            Contact Invitation Text
          </label>
          <textarea
            rows={2}
            value={form.contact_intro}
            onChange={(e) =>
              setForm({ ...form, contact_intro: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#34483B] mb-1">
            Footer Description
          </label>
          <input
            type="text"
            value={form.footer_text}
            onChange={(e) => setForm({ ...form, footer_text: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm"
          />
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#34483B] hover:bg-[#2a3b30] text-[#FFFDF8] text-sm font-medium disabled:opacity-60 cursor-pointer"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Check className="w-4 h-4" />
            )}
            <span>Save Website Content</span>
          </button>
        </div>
      </form>
    </div>
  );
}
