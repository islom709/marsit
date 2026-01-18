// main.js
// Real-time currency converter using exchangerate.host (no API key required).
// Includes graceful fallback rates if network fails.

const amountInput = document.getElementById('amount');
const fromSelect = document.getElementById('fromCurrency');
const toSelect = document.getElementById('toCurrency');
const convertBtn = document.getElementById('convertBtn');
const resultEl = document.getElementById('result');

const API_BASE = 'https://api.exchangerate.host';

// A small fallback if API unreachable (not exhaustive)
const FALLBACK = {
  base: 'USD',
  rates: {
    USD: 1,
    EUR: 0.92,
    UZS: 12500,
    GBP: 0.79,
    JPY: 156.0,
    RUB: 94.0,
    CNY: 7.1,
    KZT: 460.0
  }
};

// Utility: format number as currency string with Intl
function formatCurrency(value, currencyCode) {
  try {
    return new Intl.NumberFormat(navigator.language || 'en-US', {
      style: 'currency',
      currency: currencyCode,
      maximumFractionDigits: 2
    }).format(value);
  } catch(e) {
    // fallback simple formatting
    return `${value.toFixed(2)} ${currencyCode}`;
  }
}

// Show temporary loading message
function showLoading(text = 'Loading...') {
  resultEl.innerHTML = '';
  const loader = document.createElement('div');
  loader.className = 'loader';
  resultEl.appendChild(loader);
  const t = document.createElement('div');
  t.textContent = text;
  resultEl.appendChild(t);
}

// Show result or error
function showResult(text, isError=false) {
  resultEl.style.color = isError ? '#ffb3b3' : '';
  resultEl.textContent = text;
}

// Fetch available currency symbols
async function loadSymbols(){
  try {
    const res = await fetch(`${API_BASE}/symbols`);
    if(!res.ok) throw new Error('Network response not ok');
    const json = await res.json();
    if(!json.symbols) throw new Error('No symbols in response');
    return json.symbols; // object of {USD: {description, code}, ...}
  } catch (e) {
    console.warn('Failed fetching symbols, using fallback subset.', e);
    // build a minimal subset from FALLBACK
    const s = {};
    Object.keys(FALLBACK.rates).forEach(code=>{
      s[code] = { code, description: code };
    });
    return s;
  }
}

// Populate select elements
function populateSelects(symbols){
  const codes = Object.keys(symbols).sort();
  // prefer some common pairs on top
  const preferred = ['USD','EUR','UZS','GBP','JPY','RUB','CNY'];
  const ordered = Array.from(new Set([...preferred.filter(c=>codes.includes(c)), ...codes]));

  ordered.forEach(code=>{
    const opt1 = document.createElement('option');
    opt1.value = code;
    opt1.textContent = `${code} — ${symbols[code].description || ''}`;
    fromSelect.appendChild(opt1);

    const opt2 = opt1.cloneNode(true);
    toSelect.appendChild(opt2);
  });

  // sensible defaults
  fromSelect.value = 'USD' in symbols ? 'USD' : ordered[0];
  toSelect.value = 'UZS' in symbols ? 'UZS' : (ordered[1] || ordered[0]);
}

// Do conversion (fetch latest rates)
async function convert(){
  const amt = parseFloat(amountInput.value);
  if (isNaN(amt) || amt <= 0) { showResult('Iltimos, toʻgʻri summa kiriting.'); return; }
  const from = fromSelect.value;
  const to = toSelect.value;
  showLoading('Converting...');

  try {
    // Use API endpoint that returns rates relative to "from"
    const url = `${API_BASE}/latest?base=${encodeURIComponent(from)}&symbols=${encodeURIComponent(to)}`;
    const res = await fetch(url);
    if(!res.ok) throw new Error('Network error');
    const data = await res.json();
    if (!data || !data.rates || typeof data.rates[to] !== 'number') throw new Error('Bad API response');

    const rate = data.rates[to];
    const converted = amt * rate;
    const formatted = formatCurrency(converted, to);
    showResult(`${formatCurrency(amt, from)} → ${formatted} (1 ${from} = ${rate.toFixed(6)} ${to})`);
  } catch (e) {
    console.warn('API failed, using fallback:', e);
    // fallback calculation using FALLBACK which is based on USD rates
    const rates = FALLBACK.rates;
    if (rates[from] && rates[to]) {
      // convert via base (USD)
      const usdValue = amt / rates[from];
      const converted = usdValue * rates[to];
      const formatted = formatCurrency(converted, to);
      showResult(`${formatCurrency(amt, from)} → ${formatted} (approx)`);
    } else {
      showResult('Kechirasiz, kurslarni olib kelib bo‘lmadi. Internetni tekshiring.', true);
    }
  }
}

// Initialization
async function init(){
  showLoading('Loading currencies...');
  const symbols = await loadSymbols();
  fromSelect.innerHTML = '';
  toSelect.innerHTML = '';
  populateSelects(symbols);
  showResult('💵 Tayyor — summani kiriting va "Covert" tugmasini bosing.');
  convertBtn.disabled = false;
}

// Events
convertBtn.addEventListener('click', convert);
amountInput.addEventListener('keydown', (e)=>{
  if (e.key === 'Enter') convert();
});

// init on page load
convertBtn.disabled = true;
init();