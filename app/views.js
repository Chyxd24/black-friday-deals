// HTML for each page, built from the deal data. Every interpolated value is escaped before it reaches the page.
// `list` renders the search box, the category/store/discount filters and the deal grid; `deal` renders one deal
// with its store link, both prices, the discount, the check time, the source and the really-a-deal verdict.

import { verdictLabel } from './scoring.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const when = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

export function options(deals, key, label) {
  const vals = [...new Set(deals.map((d) => d[key]))].sort();
  return `<label class="filter"><span>${label}</span><select data-filter="${key}">
    <option value="">All ${label.toLowerCase()}</option>
    ${vals.map((v) => `<option value="${escape(v)}">${escape(v)}</option>`).join('')}
  </select></label>`;
}

export function discountOptions() {
  const tiers = [
    ['', 'Any discount'],
    ['20', '20%+ off'],
    ['30', '30%+ off'],
    ['40', '40%+ off'],
    ['50', '50%+ off'],
  ];
  return `<label class="filter"><span>Discount</span><select data-filter="minOff">
    ${tiers.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}
  </select></label>`;
}

export function card(d) {
  return `<li class="card card--${d.verdict}">
    <a class="card__title" href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a>
    <span class="card__store">${escape(d.store)} &middot; ${escape(d.category)}</span>
    <span class="card__price">${usd(d.price)} <s>${usd(d.was)}</s> <b>${percentOff(d)}% off</b></span>
    <span class="card__verdict">${verdictLabel(d.verdict)}</span>
    <span class="card__why">${escape(d.why)}</span>
  </li>`;
}

export function rows(deals, { query = '', category = '', store = '', minOff = '' } = {}) {
  const q = query.trim().toLowerCase();
  const floor = Number(minOff) || 0;
  const shown = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (category && d.category !== category) return false;
    if (store && d.store !== store) return false;
    if (floor && percentOff(d) < floor) return false;
    return true;
  });
  if (shown.length === 0) return '<li class="empty">No deal matches those filters.</li>';
  return shown.map(card).join('');
}

export function list(deals, count) {
  return `<h1>Black Friday &amp; Cyber Monday deals</h1>
<p class="sub">Every price was read on the maker's own site on 2026-11-27 and each deal says whether it is really a deal.</p>
<section class="controls">
  <label class="filter filter--search"><span>Search</span><input type="search" placeholder="Search products, stores, categories"></label>
  ${options(deals, 'category', 'Category')}
  ${options(deals, 'store', 'Store')}
  ${discountOptions()}
</section>
<p class="count" aria-live="polite">Showing ${count} of ${deals.length} deals</p>
<ul class="deals">${rows(deals)}</ul>`;
}

export function deal(d) {
  return `<p><a class="back" href="#/">&larr; All deals</a></p>
<article class="detail detail--${d.verdict}">
  <h1>${escape(d.title)}</h1>
  <span class="detail__verdict">${verdictLabel(d.verdict)}</span>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off (you save ${usd(d.was - d.price)})</dd>
    <dt>Price checked</dt><dd>${when(d.checked)}</dd>
    <dt>Read on</dt><dd>${escape(d.source)}</dd>
    <dt>Why it counts</dt><dd>${escape(d.why)}</dd>
  </dl>
  <blockquote>${escape(d.quote)}</blockquote>
  <p><a class="buy" href="${escape(d.url)}" rel="noopener">See it at ${escape(d.store)}</a></p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
