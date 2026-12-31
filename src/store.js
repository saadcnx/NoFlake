import { FOODS, DEFAULT_FRIENDS, START_SCORE } from './seed.js';
import { shuffle } from './utils.js';

const KEY = 'noflake-state-v1';

function defaults() {
  return {
    squad: DEFAULT_FRIENDS.map((f) => ({ ...f })),
    swipe: {
      deck: shuffle(FOODS.map((f) => f.id)),
      index: 0,
      likes: [],
      matchedId: null,
      plan: { time: '7:30 PM', note: 'Do NOT be late.', joining: [] },
    },
    bill: {
      members: ['Maya', 'Jamal', 'Priya', 'Diego', 'Sam'],
      total: 148.5,
      tipPct: 18,
      tax: 11.2,
      mode: 'even',
      custom: {},
      paid: {},
    },
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaults();
    const parsed = JSON.parse(raw);
    const base = defaults();
    return {
      squad: Array.isArray(parsed.squad) ? parsed.squad : base.squad,
      swipe: { ...base.swipe, ...(parsed.swipe || {}) },
      bill: { ...base.bill, ...(parsed.bill || {}) },
    };
  } catch {
    return defaults();
  }
}

let state = load();

export function getState() {
  return state;
}

export function commit(mutator) {
  mutator(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // storage full or unavailable; app still works in-memory
  }
  document.dispatchEvent(new CustomEvent('statechange'));
}

export function resetState() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
  state = defaults();
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
  document.dispatchEvent(new CustomEvent('statechange'));
}

export function addFriend(name, emoji = '🙂') {
  const friend = { id: `p${Date.now()}`, name, emoji, score: START_SCORE };
  commit((s) => s.squad.push(friend));
  return friend;
}

export function removeFriend(id) {
  commit((s) => {
    s.squad = s.squad.filter((f) => f.id !== id);
  });
}
