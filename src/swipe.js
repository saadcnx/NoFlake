import { getState, commit } from './store.js';
import { FOODS } from './seed.js';
import { esc, toast } from './utils.js';

const foodById = Object.fromEntries(FOODS.map((f) => [f.id, f]));
let root = null;

function priceTag(p) {
  return `<span class="price-tag">${esc(p.price)}</span> <span class="price-note">${esc(p.priceNote)}</span>`;
}

export function renderSwipe() {
  const s = getState().swipe;
  root = document.getElementById('view-eat');
  if (s.matchedId) {
    renderMatched(foodById[s.matchedId]);
    return;
  }
  const upcoming = s.deck.slice(s.index, s.index + 3).map((id) => foodById[id]).filter(Boolean);
  if (!upcoming.length) {
    root.innerHTML = `
      <div class="empty-wrap">
        <div class="card-empty">
          <div class="empty-emoji">🍽️</div>
          <h2>Out of options!</h2>
          <p>You swiped through everything. Shuffle the deck and go again.</p>
          <button class="btn btn-primary" id="reshuffle" type="button">Shuffle again</button>
        </div>
      </div>`;
    root.querySelector('#reshuffle').addEventListener('click', () => {
      commit((st) => {
        st.swipe.deck = shuffleIds();
        st.swipe.index = 0;
      });
    });
    return;
  }
  root.innerHTML = `
    <div class="deck-stage">
      <div class="deck-head">
        <h1 class="page-title">Swipe to Eat</h1>
        <p class="page-sub">${s.likes.length} shortlisted · right = yes, left = nope</p>
      </div>
      <div class="deck" id="deck">
        ${upcoming.map((f, i) => cardHTML(f, i === 0)).join('')}
        <div class="stamp stamp-nope" id="stamp-nope">NOPE</div>
        <div class="stamp stamp-love" id="stamp-love">GO</div>
      </div>
      <div class="deck-actions">
        <button class="action-btn nope" id="btn-nope" type="button" aria-label="Pass">✕</button>
        <button class="action-btn undo" id="btn-undo" type="button" aria-label="Undo">↩</button>
        <button class="action-btn love" id="btn-love" type="button" aria-label="Like">❤</button>
      </div>
    </div>`;
  wireButtons();
  attachDrag();
}

function shuffleIds() {
  return FOODS.map((f) => f.id).sort(() => Math.random() - 0.5);
}

function cardHTML(f, top) {
  return `
    <article class="food-card ${top ? 'top-card' : ''}" data-id="${f.id}" style="--tint:${f.tint}">
      <div class="card-emoji">${f.emoji}</div>
      <h2 class="card-name">${esc(f.name)}</h2>
      <p class="card-cuisine">${esc(f.cuisine)}</p>
      <div class="card-rows">
        <div class="card-row"><span class="row-label">Signature</span><span>${esc(f.dish)}</span></div>
        <div class="card-row"><span class="row-label">Price</span><span>${priceTag(f)}</span></div>
        <div class="card-row"><span class="row-label">Vibe</span><span>${esc(f.vibe)}</span></div>
        <div class="card-row"><span class="row-label">Distance</span><span>${esc(f.distance)}</span></div>
      </div>
    </article>`;
}

function renderMatched(f) {
  const p = getState().swipe.plan;
  const joining = p.joining;
  root.innerHTML = `
    <div class="match-wrap">
      <div class="match-badge">🎉 IT'S A MATCH</div>
      <div class="match-card" style="--tint:${f.tint}">
        <div class="match-emoji">${f.emoji}</div>
        <h2>${esc(f.name)}</h2>
        <p class="match-cuisine">${esc(f.cuisine)} · ${esc(f.dish)}</p>
        <div class="match-meta">
          <span>${f.price} ${esc(f.priceNote)}</span>
          <span>${esc(f.vibe)}</span>
          <span>${esc(f.distance)} away</span>
        </div>
      </div>
      <div class="plan-card">
        <h3>Make the plan</h3>
        <label class="field">
          <span class="field-label">Time</span>
          <input id="plan-time" type="time" value="${esc(p.time)}" />
        </label>
        <label class="field">
          <span class="field-label">Note to the squad</span>
          <input id="plan-note" type="text" maxlength="80" value="${esc(p.note)}" placeholder="e.g. We're ordering for the table" />
        </label>
        <div class="field-label">Who's in?</div>
        <div class="chips" id="plan-joining">
          ${getState().squad.map((m) => `
            <button type="button" class="chip ${joining.includes(m.name) ? 'chip-on' : ''}" data-name="${esc(m.name)}">
              ${m.emoji} ${esc(m.name)}
            </button>`).join('')}
        </div>
        <div class="plan-actions">
          <button class="btn btn-ghost" id="plan-back" type="button">Keep swiping</button>
          <button class="btn btn-primary" id="plan-lock" type="button">Lock it in 🔒</button>
        </div>
      </div>
    </div>`;
  root.querySelector('#plan-back').addEventListener('click', () => {
    commit((st) => { st.swipe.matchedId = null; });
  });
  root.querySelector('#plan-lock').addEventListener('click', () => {
    const time = root.querySelector('#plan-time').value || '7:30 PM';
    const note = root.querySelector('#plan-note').value.trim() || 'Do NOT be late.';
    commit((st) => {
      st.swipe.plan.time = time;
      st.swipe.plan.note = note;
    });
    toast(`<strong>Locked in.</strong> ${esc(f.name)} at ${esc(time)} 🎉`);
  });
  root.querySelectorAll('#plan-joining .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const name = chip.dataset.name;
      commit((st) => {
        const list = st.swipe.plan.joining;
        const at = list.indexOf(name);
        if (at >= 0) list.splice(at, 1); else list.push(name);
      });
    });
  });
}

function wireButtons() {
  const nope = root.querySelector('#btn-nope');
  const love = root.querySelector('#btn-love');
  const undo = root.querySelector('#btn-undo');
  nope.addEventListener('click', () => animate('nope'));
  love.addEventListener('click', () => animate('love'));
  undo.addEventListener('click', () => {
    commit((st) => {
      if (st.swipe.index > 0) st.swipe.index -= 1;
      const removed = FOODS[st.swipe.index];
      if (removed && st.swipe.likes.includes(removed.id)) {
        st.swipe.likes = st.swipe.likes.filter((id) => id !== removed.id);
      }
    });
  });
}

function animate(dir) {
  const top = root.querySelector('.food-card.top-card');
  if (!top) return;
  const id = top.dataset.id;
  if (dir === 'love') commit((st) => { st.swipe.likes.push(id); });
  top.style.transition = 'transform .35s ease, opacity .35s ease';
  top.style.transform = `translateX(${dir === 'love' ? '140%' : '-140%'}) rotate(${dir === 'love' ? '18deg' : '-18deg'})`;
  top.style.opacity = '0';
  setTimeout(() => {
    commit((st) => { st.swipe.index += 1; });
  }, 320);
}

function attachDrag() {
  const deck = root.querySelector('#deck');
  const card = root.querySelector('.food-card.top-card');
  if (!deck || !card) return;
  const nopeStamp = root.querySelector('#stamp-nope');
  const loveStamp = root.querySelector('#stamp-love');
  let startX = 0, startY = 0, dx = 0, dy = 0, dragging = false;

  const down = (x, y) => {
    dragging = true; startX = x; startY = y; dx = 0; dy = 0;
    card.style.transition = 'none';
  };
  const move = (x, y) => {
    if (!dragging) return;
    dx = x - startX; dy = y - startY;
    card.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx / 14}deg)`;
    nopeStamp.style.opacity = dx < -30 ? String(Math.min(1, -dx / 90)) : '0';
    loveStamp.style.opacity = dx > 30 ? String(Math.min(1, dx / 90)) : '0';
  };
  const up = () => {
    if (!dragging) return;
    dragging = false;
    if (dx < -80) { animate('nope'); return; }
    if (dx > 80) { animate('love'); return; }
    card.style.transition = 'transform .3s cubic-bezier(.2,.8,.3,1)';
    card.style.transform = 'translate(0,0) rotate(0)';
    nopeStamp.style.opacity = '0';
    loveStamp.style.opacity = '0';
  };

  card.addEventListener('pointerdown', (e) => { e.preventDefault(); down(e.clientX, e.clientY); });
  window.addEventListener('pointermove', (e) => move(e.clientX, e.clientY), { passive: true });
  window.addEventListener('pointerup', up);
  card.addEventListener('touchstart', (e) => { const t = e.touches[0]; down(t.clientX, t.clientY); }, { passive: true });
  card.addEventListener('touchmove', (e) => { const t = e.touches[0]; move(t.clientX, t.clientY); }, { passive: true });
  card.addEventListener('touchend', up);
}
