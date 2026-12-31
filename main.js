import './style.css';
import { commit, resetState } from './src/store.js';
import { renderSwipe } from './src/swipe.js';
import { renderSplit } from './src/split.js';
import { renderSquad } from './src/squad.js';

const renderers = { eat: renderSwipe, split: renderSplit, squad: renderSquad };

function showTab(tab) {
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === tab));
  document.querySelectorAll('.view').forEach((v) => v.classList.add('hidden'));
  const target = document.getElementById(`view-${tab}`);
  target.classList.remove('hidden');
  renderers[tab]();
}

function wireTabs() {
  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => showTab(tab.dataset.tab));
  });
}

function wireReset() {
  document.getElementById('reset-btn').addEventListener('click', () => {
    if (confirm('Reset everything? Swipes, bills and flake scores go back to the demo state.')) {
      resetState();
    }
  });
}

function refresh() {
  const active = document.querySelector('.tab.active');
  const tab = active ? active.dataset.tab : 'eat';
  renderers[tab]();
}

wireTabs();
wireReset();
showTab('eat');
document.addEventListener('statechange', refresh);
