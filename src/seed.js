export const FOODS = [
  { id: 'f1', name: 'Tonkotsu Lab', emoji: '🍜', cuisine: 'Japanese', dish: '18-hour pork ramen', price: '$$', priceNote: '$14–19', vibe: 'Cozy & steamy', distance: '0.4 mi', tint: '#FFE8D2' },
  { id: 'f2', name: 'Taco Ruido', emoji: '🌮', cuisine: 'Mexican', dish: 'Al pastor street tacos', price: '$', priceNote: '$8–13', vibe: 'Loud & fun', distance: '0.7 mi', tint: '#FFDFC4' },
  { id: 'f3', name: 'Nonna\u2019s Table', emoji: '🍝', cuisine: 'Italian', dish: 'Truffle tagliatelle', price: '$$$', priceNote: '$26–40', vibe: 'Candlelit date energy', distance: '1.2 mi', tint: '#FFE3E0' },
  { id: 'f4', name: 'Wok This Way', emoji: '🥡', cuisine: 'Chinese', dish: 'Chili oil wontons', price: '$$', priceNote: '$12–18', vibe: 'Fast & flavorful', distance: '0.5 mi', tint: '#FDEBD3' },
  { id: 'f5', name: 'Bun Voyage', emoji: '🍔', cuisine: 'Burgers', dish: 'Double smash + truffle fries', price: '$$', priceNote: '$13–20', vibe: 'Jukebox diner', distance: '0.9 mi', tint: '#FFF0C9' },
  { id: 'f6', name: 'Curry Lantern', emoji: '🍛', cuisine: 'Indian', dish: 'Butter chicken + garlic naan', price: '$$', priceNote: '$14–22', vibe: 'Warm & spiced', distance: '1.5 mi', tint: '#FFE6CE' },
  { id: 'f7', name: 'K-BBQ Galaxy', emoji: '🥩', cuisine: 'Korean', dish: 'Marinated galbi platter', price: '$$$$', priceNote: '$35–55', vibe: 'Smoke & soju', distance: '2.1 mi', tint: '#FFDFD6' },
  { id: 'f8', name: 'Pita the Great', emoji: '🥙', cuisine: 'Mediterranean', dish: 'Chicken shawarma wrap', price: '$', priceNote: '$9–14', vibe: 'Grab & go', distance: '0.3 mi', tint: '#E8F3D8' },
  { id: 'f9', name: 'Roll Model', emoji: '🍣', cuisine: 'Sushi', dish: 'Spicy tuna crunch roll', price: '$$$', priceNote: '$24–38', vibe: 'Sleek & minimal', distance: '1.8 mi', tint: '#DDEEF2' },
  { id: 'f10', name: 'Pizza Arcana', emoji: '🍕', cuisine: 'Pizza', dish: 'Wood-fired margherita', price: '$$', priceNote: '$12–19', vibe: 'Naples dive bar', distance: '0.6 mi', tint: '#FFE1CF' },
  { id: 'f11', name: 'Pho Real', emoji: '🍲', cuisine: 'Vietnamese', dish: 'Brisket pho, extra noodles', price: '$$', priceNote: '$11–17', vibe: 'Hangover heaven', distance: '1.1 mi', tint: '#E3EEDD' },
  { id: 'f12', name: 'Scoop There It Is', emoji: '🍨', cuisine: 'Dessert', dish: 'Brown butter sundae', price: '$', priceNote: '$6–11', vibe: 'Sugar rush', distance: '0.5 mi', tint: '#FFE7EC' },
];

export const DEFAULT_FRIENDS = [
  { id: 'p1', name: 'Maya', emoji: '🦊', score: 720 },
  { id: 'p2', name: 'Jamal', emoji: '🐸', score: 640 },
  { id: 'p3', name: 'Priya', emoji: '🦉', score: 810 },
  { id: 'p4', name: 'Diego', emoji: '🐙', score: 480 },
  { id: 'p5', name: 'Sam', emoji: '🐝', score: 755 },
];

export const START_SCORE = 720;
export const MIN_SCORE = 300;
export const MAX_SCORE = 850;

export const TIERS = [
  { min: 800, label: 'Reliable Legend', quip: 'Would run through a wall for brunch.', color: '#1FA45B' },
  { min: 700, label: 'Solid Wingman', quip: 'Shows up. Sometimes even on time.', color: '#3E8E5A' },
  { min: 600, label: 'Casual Canceller', quip: '"Something came up." Again.', color: '#C98A12' },
  { min: 450, label: 'Suspicious Flaker', quip: 'Reads at 7:41pm, replies never.', color: '#E07B39' },
  { min: 0, label: 'Certified Ghost', quip: 'Legally, do they still exist?', color: '#E5484D' },
];

export const FLAKE_QUIPS = [
  'The plan is in shambles.',
  'Their chair is already cold.',
  'Table for one less, again.',
  'Somewhere, a reservation weeps.',
  'The group chat sighs in unison.',
];

export const SHOWUP_QUIPS = [
  'Actually showed up. Shocking.',
  'Sitting at the table like a champion.',
  'Punctuality arc is real.',
  'A rare and beautiful sight.',
];

export function tierFor(score) {
  return TIERS.find((t) => score >= t.min) || TIERS[TIERS.length - 1];
}
