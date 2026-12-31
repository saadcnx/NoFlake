import { getState, commit } from './store.js';
import { esc, money } from './utils.js';

let root = null;

function computed() {
  const b = getState().bill;
  const subtotal = Math.max(0, Number(b.total) || 0);
  const tip = subtotal * ((Number(b.tipPct) || 0) / 100);
  const tax = Math.max(0, Number(b.tax) || 0);
  const grand = subtotal + tip + tax;
  const n = b.members.length || 1;
  const perEven = grand / n;
  const rows = b.members.map((name) => {
    let share = perEven;
    if (b.mode === 'custom') {
      const raw = b.custom[name];
      const v = Math.max(0, Number(raw) || 0);
      const customSum = b.members.reduce((sum, m) => sum + Math.max(0, Number(b.custom[m]) || 0), 0);
      share = customSum > 0 ? grand * (v / customSum) : 0;
    }
    return { name, share, paid: !!b.paid[name] };
  });
  return { subtotal, tip, tax, grand, rows };
}

export function renderSplit() {
  root = document.getElementById('view-split');
  const b = getState().bill;
  const { subtotal, tip, tax, grand, rows } = computed();
  const unpaid = rows.filter((r) => !r.paid).length;

  root.innerHTML = `
    <div class="split-wrap">
      <div class="deck-head">
        <h1 class="page-title">Bill Split</h1>
        <p class="page-sub">${unpaid ? `${unpaid} still owe` : 'Everyone paid. Legend behavior.'}</p>
      </div>

      <div class="panel">
        <div class="panel-grid">
          <label class="field">
            <span class="field-label">Bill total ($)</span>
            <input id="bill-total" type="number" min="0" step="0.01" value="${b.total}" />
          </label>
          <label class="field">
            <span class="field-label">Tip (%)</span>
            <input id="bill-tip" type="number" min="0" max="100" step="1" value="${b.tipPct}" />
          </label>
          <label class="field">
            <span class="field-label">Tax ($)</span>
            <input id="bill-tax" type="number" min="0" step="0.01" value="${b.tax}" />
          </label>
        </div>
        <div class="tip-presets" role="group" aria-label="Tip presets">
          ${[0, 15, 18, 20, 25].map((p) => `
            <button type="button" class="preset ${Number(b.tipPct) === p ? 'preset-on' : ''}" data-pct="${p}">${p}%</button>`).join('')}
        </div>
        <div class="mode-row" role="group" aria-label="Split mode">
          <button type="button" class="mode-btn ${b.mode === 'even' ? 'mode-on' : ''}" data-mode="even">Split evenly</button>
          <button type="button" class="mode-btn ${b.mode === 'custom' ? 'mode-on' : ''}" data-mode="custom">By what they ate</button>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h3>The squad</h3>
          <button class="btn btn-ghost btn-sm" id="add-person" type="button">+ Add person</button>
        </div>
        <div class="person-list">
          ${rows.length ? rows.map((r) => rowHTML(r, b.mode)).join('') : '<p class="muted">Add at least one person.</p>'}
        </div>
        <div class="grand">
          <div class="grand-row"><span>Subtotal</span><span>${money(subtotal)}</span></div>
          <div class="grand-row"><span>Tip</span><span>${money(tip)}</span></div>
          <div class="grand-row"><span>Tax</span><span>${money(tax)}</span></div>
          <div class="grand-row grand-total"><span>Grand total</span><span>${money(grand)}</span></div>
        </div>
      </div>
    </div>`;

  wire(b);
}

function rowHTML(r, mode) {
  return `
    <div class="person-row ${r.paid ? 'row-paid' : ''}">
      ${mode === 'custom'
        ? `<input class="custom-amt" type="number" min="0" step="0.01" placeholder="0.00"
             data-name="${esc(r.name)}" value="${getState().bill.custom[r.name] ?? ''}" aria-label="What ${esc(r.name)} ate" />`
        : ''}
      <span class="person-name">${esc(r.name)}</span>
      <span class="person-share">${money(r.share)}</span>
      <button type="button" class="pay-btn ${r.paid ? 'pay-on' : ''}" data-name="${esc(r.name)}">
        ${r.paid ? 'Paid ✓' : 'Mark paid'}
      </button>
      <button type="button" class="remove-x" data-name="${esc(r.name)}" aria-label="Remove ${esc(r.name)}">✕</button>
    </div>`;
}

function wire(b) {
  const rerender = () => renderSplit();
  const update = (fn) => {
    commit((st) => fn(st.bill));
  };

  root.querySelector('#bill-total').addEventListener('input', (e) => update((bl) => { bl.total = e.target.value; }));
  root.querySelector('#bill-tip').addEventListener('input', (e) => update((bl) => { bl.tipPct = e.target.value; }));
  root.querySelector('#bill-tax').addEventListener('input', (e) => update((bl) => { bl.tax = e.target.value; }));

  root.querySelectorAll('.preset').forEach((btn) => btn.addEventListener('click', () => {
    update((bl) => { bl.tipPct = btn.dataset.pct; });
  }));
  root.querySelectorAll('.mode-btn').forEach((btn) => btn.addEventListener('click', () => {
    update((bl) => { bl.mode = btn.dataset.mode; });
  }));

  root.querySelector('#add-person').addEventListener('click', () => {
    const name = prompt('Who\u2019s eating?');
    if (name && name.trim()) update((bl) => { bl.members.push(name.trim()); });
  });

  root.querySelectorAll('.pay-btn').forEach((btn) => btn.addEventListener('click', () => {
    const name = btn.dataset.name;
    update((bl) => { bl.paid[name] = !bl.paid[name]; });
  }));
  root.querySelectorAll('.remove-x').forEach((btn) => btn.addEventListener('click', () => {
    const name = btn.dataset.name;
    update((bl) => {
      bl.members = bl.members.filter((m) => m !== name);
      delete bl.paid[name];
      delete bl.custom[name];
    });
  }));
  root.querySelectorAll('.custom-amt').forEach((input) => input.addEventListener('input', () => {
    const name = input.dataset.name;
    update((bl) => { bl.custom[name] = input.value; });
  }));
}
