const CATS = ['Food', 'Transport', 'Rent', 'Bills', 'Shopping', 'Health', 'Fun', 'Other'];
const DEFAULT_BUDGET = { Food: 8000, Transport: 3000, Rent: 15000, Bills: 4000, Shopping: 5000, Health: 2000, Fun: 3000, Other: 2000 };
const inr = v => '₹' + Math.round(v).toLocaleString('en-IN');
const $ = id => document.getElementById(id);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

let items = store.get('et-items', null);
let budget = store.get('et-budget', DEFAULT_BUDGET);
const now = new Date();
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10); // local date, not UTC
$('month').value = today.slice(0, 7);

if (!items) { // first run: demo data so the app isn't empty
  const m = today.slice(0, 8);
  items = [['Groceries', 2350, 'Food', '03'], ['Metro card', 500, 'Transport', '02'], ['Flat rent', 15000, 'Rent', '01'], ['Electricity', 1840, 'Bills', '05'],
    ['Shoes', 2999, 'Shopping', '06'], ['Dinner out', 1450, 'Fun', '06'], ['Pharmacy', 620, 'Health', '04'], ['Swiggy', 980, 'Food', '07'], ['Uber', 410, 'Transport', '07']]
    .map(([title, amount, cat, d], i) => ({ id: Date.now() + i, title, amount, cat, date: m + d }));
  store.set('et-items', items);
}

const f = $('f');
f.cat.innerHTML = CATS.map(c => `<option>${c}</option>`).join('');
f.date.value = today;
f.onsubmit = e => {
  e.preventDefault();
  items.push({ id: Date.now(), title: f.title.value.trim(), amount: +f.amount.value, cat: f.cat.value, date: f.date.value });
  store.set('et-items', items);
  f.title.value = ''; f.amount.value = ''; f.title.focus();
  render();
};

function render() {
  const month = $('month').value;
  const list = items.filter(i => i.date.startsWith(month)).sort((a, b) => b.date.localeCompare(a.date));
  const spent = list.reduce((a, i) => a + i.amount, 0);
  const total = Object.values(budget).reduce((a, b) => a + b, 0);
  $('spent').textContent = inr(spent);
  $('budgetK').textContent = inr(total);
  $('left').textContent = inr(total - spent);
  $('left').style.color = total - spent < 0 ? '#dc2626' : '';

  $('bars').innerHTML = CATS.map(c => {
    const s = list.filter(i => i.cat === c).reduce((a, i) => a + i.amount, 0), b = budget[c] || 0;
    const p = b ? Math.min(100, s / b * 100) : (s ? 100 : 0);
    return `<div><div class="t"><span>${c}</span><span>${inr(s)} / ${inr(b)}</span></div><div class="b"><i class="${s > b ? 'over' : ''}" style="width:${p}%"></i></div></div>`;
  }).join('');

  $('budgets').innerHTML = CATS.map(c => `<div style="display:flex;justify-content:space-between;align-items:center;margin:6px 0"><span>${c}</span>
    <input type="number" min="0" step="500" value="${budget[c] || 0}" data-c="${c}" style="width:120px"></div>`).join('');
  $('budgets').querySelectorAll('input').forEach(inp => inp.onchange = () => { budget[inp.dataset.c] = +inp.value || 0; store.set('et-budget', budget); render(); });

  $('list').innerHTML = '<tr><th>Date</th><th>Item</th><th>Category</th><th class="r">Amount</th><th></th></tr>' + (list.length ? list.map(i =>
    `<tr><td>${new Date(i.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</td><td>${esc(i.title)}</td><td><span class="pill">${i.cat}</span></td><td class="r">${inr(i.amount)}</td>
     <td class="r"><button class="x" title="Delete" data-id="${i.id}">×</button></td></tr>`).join('') : '<tr><td colspan="5" style="color:#64748b">No expenses this month yet.</td></tr>');
  $('list').querySelectorAll('.x').forEach(b => b.onclick = () => { items = items.filter(i => i.id != b.dataset.id); store.set('et-items', items); render(); });
}

function esc(s) { return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

$('month').onchange = render;
$('csv').onclick = () => {
  const rows = [['date', 'title', 'category', 'amount'], ...items.map(i => [i.date, '"' + i.title.replace(/"/g, '""') + '"', i.cat, i.amount])];
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' })), download: 'expenses.csv' });
  a.click();
};
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
render();
