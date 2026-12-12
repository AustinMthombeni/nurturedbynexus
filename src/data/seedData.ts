import { GalleryImage, Product, WebsiteSettings } from '../types';

export const SEED_SETTINGS: WebsiteSettings = {
  id: 'default',
  business_name: 'NurturedbyNexus',
  hero_badge: 'Made with love',
  hero_heading: 'Flowers That Make Every Moment Beautiful.',
  hero_description:
    'Thoughtfully arranged flowers for every occasion. Because some feelings are better expressed with flowers.',
  about_heading: "More Than Flowers, It's a Feeling.",
  about_description:
    "Every bouquet tells a story. We believe flowers have the power to brighten someone's day, celebrate life's special moments and express the feelings words sometimes cannot.",
  contact_number: '27753651416',
  contact_intro:
    'Have a custom bouquet in mind or planning a special celebration? Reach out to us directly on WhatsApp and let us craft something unforgettable.',
  footer_text:
    'Handcrafted luxury rose bouquets & bespoke floral gifting, made with love.',
};

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'any-roses-20',
    name: 'Any Colour Roses — 20 Stems',
    description:
      'A romantic 20-stem rose bouquet in your choice of blush pink, pastel, mauve, or custom colour palette, delicately wrapped with satin ribbon.',
    price: 450,
    category: 'Any Colour Roses',
    stem_count: '20 Stems',
    image_url: '/images/blush-ribbon-bouquet.jpg',
    is_featured: true,
    is_active: true,
  },
  {
    id: 'any-roses-40',
    name: 'Any Colour Roses — 40 Stems',
    description:
      'A lush 40-stem rose arrangement in your preferred colour tone, finished with soft boutique wrapping for birthdays and thoughtful gifting.',
    price: 550,
    category: 'Any Colour Roses',
    stem_count: '40 Stems',
    image_url: '/images/pastel-blush-bouquet.jpg',
    is_featured: true,
    is_active: true,
  },
  {
    id: 'any-roses-60',
    name: 'Any Colour Roses — 60 Stems',
    description:
      "An abundant 60-stem bouquet of custom-coloured roses with delicate baby's breath accents, styled for unforgettable celebrations.",
    price: 650,
    category: 'Any Colour Roses',
    stem_count: '60 Stems',
    image_url: '/images/lifestyle-garden-bouquet.jpg',
    is_featured: true,
    is_active: true,
  },
  {
    id: 'any-roses-80',
    name: 'Any Colour Roses — 80 Stems',
    description:
      'Our show-stopping 80-stem luxury rose bouquet in your chosen shade, crafted for milestone moments and grand romantic gestures.',
    price: 750,
    category: 'Any Colour Roses',
    stem_count: '80 Stems',
    image_url: '/images/lifestyle-celebration-smile.jpg',
    is_featured: false,
    is_active: true,
  },
  {
    id: 'red-white-roses-20',
    name: 'Red / White Roses — 20 Stems',
    description:
      'Classic 20-stem red or crisp white roses nestled in signature matte black & gold boutique wrapping with delicate gypsophila.',
    price: 650,
    category: 'Red & White Roses',
    stem_count: '20 Stems',
    image_url: '/images/red-gold-bouquet.jpg',
    is_featured: true,
    is_active: true,
  },
  {
    id: 'red-white-roses-40',
    name: 'Red / White Roses — 40 Stems',
    description:
      'A striking 40-stem bouquet of velvety red or pure white roses, framed with airy gypsophila and rose-gold trimmed wrap.',
    price: 800,
    category: 'Red & White Roses',
    stem_count: '40 Stems',
    image_url: '/images/red-bronze-bouquet.jpg',
    is_featured: true,
    is_active: true,
  },
  {
    id: 'red-white-roses-60',
    name: 'Red / White Roses — 60 Stems',
    description:
      "An opulent 60-stem arrangement of deep crimson or white roses with baby's breath clouds, wrapped in luxury matte black.",
    price: 1050,
    category: 'Red & White Roses',
    stem_count: '60 Stems',
    image_url: '/images/crimson-matte-bouquet.jpg',
    is_featured: true,
    is_active: true,
  },
  {
    id: 'red-white-roses-80',
    name: 'Red / White Roses — 80 Stems',
    description:
      'Our grandest 80-stem red or white rose statement bouquet—timeless romance elevated to pure floral artistry.',
    price: 1400,
    category: 'Red & White Roses',
    stem_count: '80 Stems',
    image_url: '/images/red-bronze-bouquet.jpg',
    is_featured: false,
    is_active: true,
  },
  {
    id: 'gyp-addon',
    name: 'Gypsophila (Gyp) Accent',
    description:
      "Delicate, cloud-like baby's breath (Gypsophila) to add extra softness, volume, and romantic texture to your rose bouquet.",
    price: 200,
    category: 'Add-Ons',
    stem_count: 'Gyp Add-On',
    image_url: '/images/blush-ribbon-bouquet.jpg',
    is_featured: false,
    is_active: true,
  },
];

export const SEED_GALLERY: GalleryImage[] = [
  {
    id: 'gal-1',
    image_url: '/images/lifestyle-garden-bouquet.jpg',
    caption: 'Sunlit garden stroll with our 60-stem mauve rose bouquet',
    category: 'Lifestyle',
    display_order: 1,
    is_visible: true,
  },
  {
    id: 'gal-2',
    image_url: '/images/blush-ribbon-bouquet.jpg',
    caption: 'Blush pink & cream roses wrapped with satin ribbon',
    category: 'Bouquets',
    display_order: 2,
    is_visible: true,
  },
  {
    id: 'gal-3',
    image_url: '/images/crimson-matte-bouquet.jpg',
    caption: 'Deep velvet crimson roses with gypsophila in matte black',
    category: 'Bouquets',
    display_order: 3,
    is_visible: true,
  },
  {
    id: 'gal-4',
    image_url: '/images/lifestyle-celebration-smile.jpg',
    caption: 'Birthday celebration with bespoke roses & vintage cake',
    category: 'Celebrations',
    display_order: 4,
    is_visible: true,
  },
  {
    id: 'gal-5',
    image_url: '/images/red-gold-bouquet.jpg',
    caption: 'Signature red roses in black & gold boutique wrap',
    category: 'Bouquets',
    display_order: 5,
    is_visible: true,
  },
  {
    id: 'gal-6',
    image_url: '/images/pastel-blush-bouquet.jpg',
    caption: "Soft pastel blush roses framed by baby's breath",
    category: 'Bouquets',
    display_order: 6,
    is_visible: true,
  },
  {
    id: 'gal-7',
    image_url: '/images/lifestyle-tender-moment.jpg',
    caption: 'A quiet moment admiring fresh roses',
    category: 'Lifestyle',
    display_order: 7,
    is_visible: true,
  },
  {
    id: 'gal-8',
    image_url: '/images/red-bronze-bouquet.jpg',
    caption: 'Vibrant red roses with rose-gold trimmed wrap',
    category: 'Bouquets',
    display_order: 8,
    is_visible: true,
  },
];
