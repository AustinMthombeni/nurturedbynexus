import React, { useCallback, useEffect, useState } from 'react';
import { Session } from '@supabase/supabase-js';
import {
  AlertTriangle,
  ArrowLeft,
  DollarSign,
  FileEdit,
  Flower2,
  Image as ImageIcon,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Package,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdminContent } from '../components/admin/AdminContent';
import { AdminGallery } from '../components/admin/AdminGallery';
import { AdminPrices } from '../components/admin/AdminPrices';
import { AdminProducts } from '../components/admin/AdminProducts';
import { useStoreData } from '../context/StoreDataContext';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { formatZAR } from '../lib/whatsapp';
import {
  fetchGalleryImages,
  fetchProducts,
  fetchWebsiteSettings,
} from '../services/floralService';
import { GalleryImage, Product, WebsiteSettings } from '../types';

type AdminTab = 'overview' | 'products' | 'prices' | 'gallery' | 'content';

export function AdminPage() {
  const { refreshStoreData } = useStoreData();
  const [session, setSession] = useState<Session | null>(null);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [products, setProducts] = useState<Product[]>([]);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [settings, setSettings] = useState<WebsiteSettings | null>(null);

  const loadAdminData = useCallback(async () => {
    const [p, g, s] = await Promise.all([
      fetchProducts(true),
      fetchGalleryImages(true),
      fetchWebsiteSettings(),
    ]);
    setProducts(p);
    setGallery(g);
    setSettings(s);
    await refreshStoreData();
  }, [refreshStoreData]);

  const verifyAdminRole = useCallback(async (userId: string) => {
    if (!supabase) return false;
    const { data, error } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', userId)
      .maybeSingle();
    return Boolean(data && !error);
  }, []);

  useEffect(() => {
    if (!supabase || !isSupabaseConfigured) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(async ({ data }) => {
      const currentSession = data.session;
      setSession(currentSession);
      if (currentSession) {
        const ok = await verifyAdminRole(currentSession.user.id);
        setIsAdminUser(ok);
        if (ok) await loadAdminData();
      }
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      async (_event, newSession) => {
        setSession(newSession);
        if (newSession) {
          const ok = await verifyAdminRole(newSession.user.id);
          setIsAdminUser(ok);
          if (ok) await loadAdminData();
        } else {
          setIsAdminUser(false);
        }
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [loadAdminData, verifyAdminRole]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoginError(null);
    setSigningIn(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setLoginError(error.message);
        return;
      }
      if (data.user) {
        const ok = await verifyAdminRole(data.user.id);
        if (!ok) {
          await supabase.auth.signOut();
          setLoginError(
            'Your account is not authorized as an administrator in admin_users.'
          );
          return;
        }
        setIsAdminUser(true);
        await loadAdminData();
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setIsAdminUser(false);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#34483B]" />
      </div>
    );
  }

  // Supabase not configured yet
  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F8E8EC]/60 via-[#FFFDF8] to-[#EDE2D5]/50 flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-[#FFFDF8] rounded-3xl border border-[#EDE2D5] p-8 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-[#F8E8EC] text-[#34483B] flex items-center justify-center mb-5">
            <AlertTriangle className="w-6 h-6 text-[#D99AA7]" />
          </div>
          <h1 className="font-serif text-2xl font-semibold text-[#34483B] mb-2">
            Supabase Configuration Required
          </h1>
          <p className="text-sm text-[#343434]/80 leading-relaxed mb-5">
            To protect your boutique, administrator login, database writes, and
            cloud image uploads require a connected Supabase project.
          </p>
          <ol className="text-xs sm:text-sm text-[#343434]/85 space-y-2 list-decimal list-inside bg-[#EDE2D5]/35 rounded-2xl p-4 mb-6">
            <li>Create a free project at supabase.com.</li>
            <li>
              Run <code className="font-mono text-[#34483B]">supabase/schema.sql</code> in the SQL Editor.
            </li>
            <li>
              Add <code className="font-mono text-[#34483B]">VITE_SUPABASE_URL</code> and{' '}
              <code className="font-mono text-[#34483B]">VITE_SUPABASE_ANON_KEY</code> to your{' '}
              <code className="font-mono text-[#34483B]">.env</code> file.
            </li>
            <li>Create an Auth user and insert their UUID into <code className="font-mono text-[#34483B]">admin_users</code>.</li>
          </ol>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#34483B] text-[#FFFDF8] text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Storefront</span>
          </Link>
        </div>
      </div>
    );
  }

  // Login screen
  if (!session || !isAdminUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F8E8EC]/65 via-[#FFFDF8] to-[#EDE2D5]/55 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#FFFDF8] rounded-3xl border border-[#EDE2D5] p-8 shadow-xl">
          <div className="flex items-center gap-2.5 mb-6">
            <span className="w-10 h-10 rounded-xl bg-[#F8E8EC] flex items-center justify-center">
              <Flower2 className="w-5 h-5 text-[#D99AA7]" />
            </span>
            <div>
              <h1 className="font-serif text-xl font-semibold text-[#34483B]">
                NurturedbyNexus Admin
              </h1>
              <p className="text-xs text-[#343434]/65">
                Authorized Boutique Management
              </p>
            </div>
          </div>

          {loginError && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#34483B] mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@nurturedbynexus.co.za"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm focus:outline-none focus:border-[#D99AA7]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#34483B] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EDE2D5] bg-white text-sm focus:outline-none focus:border-[#D99AA7]"
              />
            </div>

            <button
              type="submit"
              disabled={signingIn}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#34483B] hover:bg-[#2a3b30] text-[#FFFDF8] text-sm font-medium cursor-pointer disabled:opacity-60"
            >
              {signingIn ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
              <span>Sign In to Dashboard</span>
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#EDE2D5] text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#34483B] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Storefront</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const activeProducts = products.filter((p) => p.is_active);
  const navItems: { id: AdminTab; label: string; icon: React.ElementType }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'prices', label: 'Price List', icon: DollarSign },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'content', label: 'Site Content', icon: FileEdit },
  ];

  return (
    <div className="min-h-screen bg-[#FFFDF8] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-[#34483B] text-[#FFFDF8] p-5 shrink-0">
        <div className="flex items-center gap-2.5 pb-6 border-b border-[#FFFDF8]/15">
          <span className="w-9 h-9 rounded-xl bg-[#FFFDF8]/10 flex items-center justify-center">
            <Flower2 className="w-5 h-5 text-[#F8E8EC]" />
          </span>
          <div>
            <p className="font-serif text-lg font-semibold leading-tight">
              NurturedbyNexus
            </p>
            <p className="text-[11px] text-[#F8E8EC]/80">Admin Studio</p>
          </div>
        </div>

        <nav className="flex-1 py-6 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F8E8EC] text-[#34483B]'
                    : 'text-[#FFFDF8]/80 hover:bg-[#FFFDF8]/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-[#FFFDF8]/15 space-y-2">
          <Link
            to="/"
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs text-[#FFFDF8]/80 hover:bg-[#FFFDF8]/10"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View Live Store</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs text-[#F8E8EC] hover:bg-[#FFFDF8]/10 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header + Tab Strip */}
      <header className="lg:hidden bg-[#34483B] text-[#FFFDF8] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flower2 className="w-5 h-5 text-[#F8E8EC]" />
            <span className="font-serif text-lg font-semibold">
              Boutique Admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="px-3 py-1.5 rounded-lg bg-[#FFFDF8]/10 text-xs"
            >
              Store
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="p-1.5 rounded-lg bg-[#FFFDF8]/10 text-[#F8E8EC] cursor-pointer"
              aria-label="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
                activeTab === item.id
                  ? 'bg-[#F8E8EC] text-[#34483B]'
                  : 'bg-[#FFFDF8]/10 text-[#FFFDF8]/85'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#34483B]">
                Welcome Back
              </h1>
              <p className="text-sm text-[#343434]/75 mt-1">
                Signed in as {session.user.email}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-[#F8E8EC]/55 border border-[#D99AA7]/35 p-5">
                <p className="text-xs uppercase tracking-wider text-[#34483B]/70 font-semibold">
                  Total Products
                </p>
                <p className="font-serif text-3xl font-bold text-[#34483B] mt-1">
                  {products.length}
                </p>
              </div>
              <div className="rounded-2xl bg-[#EDE2D5]/55 border border-[#EDE2D5] p-5">
                <p className="text-xs uppercase tracking-wider text-[#34483B]/70 font-semibold">
                  Active Products
                </p>
                <p className="font-serif text-3xl font-bold text-[#34483B] mt-1">
                  {activeProducts.length}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FFFDF8] border border-[#EDE2D5] p-5">
                <p className="text-xs uppercase tracking-wider text-[#34483B]/70 font-semibold">
                  Gallery Images
                </p>
                <p className="font-serif text-3xl font-bold text-[#34483B] mt-1">
                  {gallery.length}
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold text-[#34483B] mb-3">
                Recent Products
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {products.slice(0, 6).map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3 p-3 rounded-2xl border border-[#EDE2D5] bg-[#FFFDF8]"
                  >
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-serif text-sm font-semibold text-[#34483B] truncate">
                        {p.name}
                      </p>
                      <p className="text-xs text-[#343434]/75">
                        {formatZAR(p.price)} · {p.category}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <AdminProducts products={products} onRefresh={loadAdminData} />
        )}

        {activeTab === 'prices' && (
          <AdminPrices products={products} onRefresh={loadAdminData} />
        )}

        {activeTab === 'gallery' && (
          <AdminGallery gallery={gallery} onRefresh={loadAdminData} />
        )}

        {activeTab === 'content' && settings && (
          <AdminContent settings={settings} onRefresh={loadAdminData} />
        )}
      </main>
    </div>
  );
}
