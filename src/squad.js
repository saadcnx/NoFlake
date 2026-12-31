import { getState, addFriend, commit } from './store.js';
import { tierFor, FLAKE_QUIPS, SHOWUP_QUIPS, MIN_SCORE, MAX_SCORE } from './seed.js';
import { esc, pick, toast } from './utils.js';

let root = null;

export function renderSquad() {
  root = document.getElementById('view-squad');
  const squad = [...getState().squad].sort((a, b) => b.score - a.score);

  root.innerHTML = `
    <div class="squad-wrap">
      <div class="deck-head">
        <h1 class="page-title">Flake Score</h1>
        <p class="page-sub">A credit score, but for canceling plans</p>
      </div>

      <div class="panel add-panel">
        <input id="friend-name" class="text-input" type="text" maxlength="24" placeholder="Add a friend\u2026" />
        <button class="btn btn-primary" id="add-friend" type="button">Add</button>
      </div>

      <div class="leaderboard">
        ${squad.map((f, i) => friendRow(f, i)).join('')}
      </div>
    </div>`;

  wire();
}

function medal(i) {
  return ['🥇', '🥈', '🥉'][i] || `<span class="rank-num">${i + 1}</span>`;
}

function friendRow(f, i) {
  const tier = tierFor(f.score);
  const pct = ((f.score - MIN_SCORE) / (MAX_SCORE - MIN_SCORE)) * 100;
  return `
    <div class="friend-card" data-id="${f.id}">
      <div class="friend-top">
        <span class="rank">${medal(i)}</span>
        <span class="friend-emoji">${f.emoji}</span>
        <span class="friend-name">${esc(f.name)}</span>
        <span class="friend-score" style="color:${tier.color}">${f.score}</span>
      </div>
      <div class="score-track"><div class="score-fill" style="width:${pct}%; background:${tier.color}"></div></div>
      <div class="friend-verdict" style="color:${tier.color}">
        <strong>${tier.label}</strong> — ${tier.quip}
      </div>
      <div class="friend-actions">
        <button type="button" class="flake-btn" data-id="${f.id}">😢 Flaaked</button>
        <button type="button" class="showup-btn" data-id="${f.id}">💪 Showed up</button>
        <button type="button" class="remove-x" data-id="${f.id}" aria-label="Remove ${esc(f.name)}">✕</button>
      </div>
    </div>`;
}

function wire() {
  root.querySelector('#add-friend').addEventListener('click', addFromInput);
  root.querySelector('#friend-name').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addFromInput();
  });

  root.querySelectorAll('.flake-btn').forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.id;
    const f = getState().squad.find((x) => x.id === id);
    if (!f) return;
    const next = Math.max(MIN_SCORE, f.score - 45);
    const quip = pick(FLAKE_QUIPS);
    commit((s) => { s.squad.find((x) => x.id === id).score = next; });
    flashCard(id, `<strong>${esc(f.name)} FLAAKED.</strong> ${esc(quip)} −45 pts`);
  }));

  root.querySelectorAll('.showup-btn').forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.id;
    const f = getState().squad.find((x) => x.id === id);
    if (!f) return;
    const next = Math.min(MAX_SCORE, f.score + 25);
    const quip = pick(SHOWUP_QUIPS);
    commit((s) => { s.squad.find((x) => x.id === id).score = next; });
    flashCard(id, `<strong>${esc(f.name)} showed up!</strong> ${esc(quip)} +25 pts`);
  }));

  root.querySelectorAll('.remove-x').forEach((b) => b.addEventListener('click', () => {
    const f = getState().squad.find((x) => x.id === b.dataset.id);
    if (f && confirm(`Remove ${f.name} from the squad?`)) {
      commit((s) => { s.squad = s.squad.filter((x) => x.id !== b.dataset.id); });
    }
  }));
}

function addFromInput() {
  const input = root.querySelector('#friend-name');
  const name = input.value.trim();
  if (!name) return;
  addFriend(name, pick(['🦊', '🐸', '🦉', '🐙', '🐝', '🐢', '🦄', '🐳']));
}

function flashCard(id, html) {
  toast(html);
}
