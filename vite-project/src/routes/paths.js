// Layihədəki bütün ünvanlar və naviqasiya datası bir yerdədir.
// Header, Footer, Breadcrumbs və App.jsx buradan oxuyur.

export const PATHS = {
  home: '/',
  shop: '/shop',
  newIn: '/new-in',
  modiweek: '/modiweek',
  plusSize: '/plus-size',
  sustainability: '/sustainability',
  register: '/register',
  login: '/login',
  wishlist: '/wishlist',
  cart: '/cart',
  search: '/search',
  product: (id = ':id') => `/product/${id}`,
};

// Kateqoriyalar (Collection menyusu / Shop All filtri)
export const CATEGORIES = [
  { slug: 'tops-blouses', label: 'Blouses & Tops' },
  { slug: 'tees', label: 'Tees' },
  { slug: 'pants', label: 'Pants' },
  { slug: 'jackets-outerwear', label: 'Outerwear & Jackets' },
  { slug: 'pullovers', label: 'Pullovers' },
  { slug: 'dresses-jumpsuits', label: 'Dresses & Jumpsuits' },
  { slug: 'shorts-skirts', label: 'Shorts & Skirts' },
];

// "base" = /shop, /new-in, /plus-size. Eyni Shop səhifəsi hamısına xidmət edir.
export const categoryPath = (slug, base = PATHS.shop) => (slug ? `${base}/${slug}` : base);

// Desktop "Collection" mega-menyusu: Category / Featured / More
export const MEGA_MENU = {
  Category: [{ label: 'Shop All', to: PATHS.shop }, ...CATEGORIES.map((c) => ({ label: c.label, to: categoryPath(c.slug) }))],
  Featured: [
    { label: 'New In', to: PATHS.newIn },
    { label: 'Modiweek', to: PATHS.modiweek },
    { label: 'Plus Size', to: PATHS.plusSize },
    { label: 'Best Seller', to: categoryPath('best-seller') },
  ],
  More: [
    { label: 'Bundles', to: categoryPath('bundles') },
    { label: 'Occasion Wear', to: categoryPath('occasion-wear') },
    { label: 'Matching Set', to: categoryPath('matching-set') },
    { label: 'Suiting', to: categoryPath('suiting') },
  ],
};

// Sustainability alt səhifələri (mobil menyu + breadcrumb: Home / Sustainability / Mission)
export const SUSTAINABILITY_PAGES = [
  { slug: 'mission', label: 'Mission' },
  { slug: 'processing', label: 'Processing' },
  { slug: 'materials', label: 'Materials' },
  { slug: 'packaging', label: 'Packaging' },
  { slug: 'product-care', label: 'Product Care' },
  { slug: 'our-suppliers', label: 'Our Suppliers' },
];

// Footer səhifələri: slug -> başlıq
export const FOOTER_COLUMNS = {
  'About Modimal': [
    { label: 'Collection', to: PATHS.shop },
    { label: 'Sustainability', to: PATHS.sustainability },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Support System', to: '/support-system' },
    { label: 'Terms & Condition', to: '/terms-and-conditions' },
    { label: 'Copyright Notice', to: '/copyright-notice' },
  ],
  'Help & Support': [
    { label: 'Orders & Shipping', to: '/orders-shipping' },
    { label: 'Returns & Refunds', to: '/returns-refunds' },
    { label: 'FAQs', to: '/faqs' },
    { label: 'Contact Us', to: '/contact-us' },
  ],
  'Join Up': [
    { label: 'Modimal Club', to: '/modimal-club' },
    { label: 'Careers', to: '/careers' },
    { label: 'Visit Us', to: '/visit-us' },
  ],
};

// Footer-dakı statik səhifələr (App.jsx bunları Route-lara çevirir)
export const INFO_PAGES = Object.values(FOOTER_COLUMNS)
  .flat()
  .filter((l) => !['/shop', '/sustainability'].includes(l.to))
  .map((l) => ({ path: l.to.slice(1), title: l.label }));

// Breadcrumb etiketləri
export const SEGMENT_LABELS = {
  shop: 'Shop All',
  'new-in': 'New In',
  'plus-size': 'Plus Size',
  modiweek: 'Modiweek',
  sustainability: 'Sustainability',
  'best-seller': 'Best Seller',
  bundles: 'Bundles',
  'occasion-wear': 'Occasion Wear',
  'matching-set': 'Matching Set',
  suiting: 'Suiting',
  register: 'Create Account',
  login: 'Log In',
  wishlist: 'Wishlist',
  cart: 'Cart',
  search: 'Search',
  ...Object.fromEntries(INFO_PAGES.map((p) => [p.path, p.title])),
  ...Object.fromEntries(CATEGORIES.map((c) => [c.slug, c.label])),
  ...Object.fromEntries(SUSTAINABILITY_PAGES.map((p) => [p.slug, p.label])),
};
