export const COLORS = {
  black: '#111111',
  blue: '#7ec3ec',
  sage: '#7d9a7a',
  olive: '#8b8c26',
  navy: '#1f3f8f',
  lilac: '#cfa3ee',
};

// tags: 'new-in' | 'plus-size' | 'best-seller'
export const products = [
  { id: 1, name: 'Tailored Stretch', subtitle: 'Turn It Up Pants', price: 180, category: 'pants', colors: ['black', 'blue', 'sage'], tags: ['best-seller'] },
  { id: 2, name: 'Technical Silk', subtitle: 'Make A Splash', price: 120, category: 'dresses-jumpsuits', colors: ['olive', 'navy', 'black'], tags: ['best-seller', 'plus-size'] },
  { id: 3, name: 'Cool Weave', subtitle: 'Anywhere Dress', price: 210, category: 'dresses-jumpsuits', colors: ['lilac', 'olive', 'sage'], tags: ['best-seller'] },
  { id: 4, name: 'Crop It Up Pants', subtitle: 'Turn It Up Pants', price: 145, category: 'pants', colors: ['black'], tags: [] },
  { id: 5, name: 'Essential T-Shirt', subtitle: 'Turn It Up T-Shirt', price: 95, category: 'tees', colors: ['black', 'blue', 'sage'], tags: ['new-in'] },
  { id: 6, name: 'Soft Knit', subtitle: 'Everyday Pullover', price: 130, category: 'pullovers', colors: ['navy', 'sage'], tags: ['new-in', 'plus-size'] },
  { id: 7, name: 'Linen Shirt', subtitle: 'Easy Blouse', price: 110, category: 'tops-blouses', colors: ['black', 'blue'], tags: ['new-in'] },
  { id: 8, name: 'Wool Blend', subtitle: 'Classic Coat', price: 320, category: 'jackets-outerwear', colors: ['black'], tags: [] },
];

export const MODIWEEK = [
  { day: 'Sunday', productId: 1 },
  { day: 'Monday', productId: 7 },
  { day: 'Tuesday', productId: 4 },
  { day: 'Wednesday', productId: 6 },
  { day: 'Thursday', productId: 5 },
  { day: 'Friday', productId: 2 },
  { day: 'Saturday', productId: 3 },
];

export const SUSTAINABILITY_SIX = [
  ['Minimalism', 'Fewer, better pieces designed to last and to be worn season after season.'],
  ['Ethical', 'Fair wages and safe working conditions across every partner we work with.'],
  ['Eco - Friendly Materials', 'Responsibly sourced fibres that are kinder to people and planet.'],
  ['Circular', 'Designing for repair, reuse and recycling at the end of a garment’s life.'],
  ['Transparency', 'We value openness and transparency. We are committed to sharing our progress with you, from sourcing to production, and we update all information every six months.'],
  ['Community And Empowerment', 'Supporting the communities and makers behind every Modimal piece.'],
];
