// The deal finder: a list with search and category/store/discount filters, plus a page per deal, on hash routes.
// Deals live in data.js, so the site needs no network to show them; each deal links out to its maker's page.
//
//   #/            the list, with search box and filters
//   #/deal/<id>   one deal
//
// window.__shotReady is false while a page renders and true once it is on screen, so a screenshot script knows
// when to capture.

import { deals } from './data.js';
import { deal, list, missing, rows } from './views.js';

const app = document.getElementById('app');

// The filter state, read back out of the controls on every change so the URL and the grid stay in sync.
function readFilters(scope) {
  const filters = { query: '', category: '', store: '', minOff: '' };
  for (const el of scope.querySelectorAll('[data-filter]')) filters[el.dataset.filter] = el.value;
  const search = scope.querySelector('input[type="search"]');
  if (search) filters.query = search.value;
  return filters;
}

function renderList() {
  document.title = 'BF deals checked by an agent';
  app.innerHTML = list(deals, deals.length);
  const shown = app.querySelector('.deals');
  const count = app.querySelector('.count');

  // One handler for the search box and every dropdown: re-filter and update the count line.
  const update = () => {
    const f = readFilters(app);
    shown.innerHTML = rows(deals, f);
    const n = shown.querySelectorAll('.card').length;
    count.textContent = `Showing ${n} of ${deals.length} deals`;
  };
  const controls = app.querySelector('.controls');
  controls.addEventListener('input', update);
  controls.addEventListener('change', update);
  update();
}

function renderDeal(id) {
  const found = deals.find((d) => d.id === id);
  document.title = `${found ? found.title : 'Not found'} | BF deals`;
  app.innerHTML = found ? deal(found) : missing();
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) renderDeal(decodeURIComponent(match[1]));
  else renderList();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
