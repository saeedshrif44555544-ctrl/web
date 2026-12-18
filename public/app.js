// --- تغییر تب ---
document.querySelectorAll('#tabs button').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('#tabs button').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  };
});

// --- ابزار ---
async function api(path, method = 'GET', body) {
  const res = await fetch('/api' + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  return res.json();
}

// --- داشبورد ---
async function loadStats() {
  const s = await api('/stats');
  document.getElementById('stats').innerHTML = `
    <div class="card">گله‌ها<b>${s.totalFlocks}</b></div>
    <div class="card">تلفات<b>${s.totalDeaths}</b></div>
    <div class="card">دان (kg)<b>${s.totalFeed}</b></div>
    <div class="card">تخم<b>${s.totalEggs}</b></div>
  `;
}

// --- گله‌ها ---
async function loadFlocks() {
  const list = await api('/flocks');
  document.getElementById('flockList').innerHTML = list
    .map(f => `<li><span>${f.name} (${f.breed || '-'})</span><span>${f.initial_count || 0}</span></li>`)
    .join('');
  // پر کردن select ثبت روزانه
  const sel = document.getElementById('flockSelect');
  sel.innerHTML = list.map(f => `<option value="${f.id}">${f.name}</option>`).join('');
}

document.getElementById('flockForm').onsubmit = async (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  await api('/flocks', 'POST', Object.fromEntries(fd));
  e.target.reset();
  loadFlocks();
};

// --- ثبت روزانه ---
async function loadDaily() {
  const list = await api('/daily');
  document.getElementById('dailyList').innerHTML = list
    .map(r => `<li><span>${r.date}</span><span>تلفات: ${r.deaths} | دان: ${r.feed_kg}</span></li>`)
    .join('');
}

document.getElementById('dailyForm').onsubmit = async (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  await api('/daily', 'POST', Object.fromEntries(fd));
  e.target.reset();
  loadDaily();
  loadStats();
};

// --- انبار ---
async function loadInv() {
  const list = await api('/inventory');
  document.getElementById('invList').innerHTML = list
    .map(i => `<li><span>${i.item_name}</span><span>${i.quantity} ${i.unit || ''}</span></li>`)
    .join('');
}

document.getElementById('invForm').onsubmit = async (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  await api('/inventory', 'POST', Object.fromEntries(fd));
  e.target.reset();
  loadInv();
};

// --- شروع ---
loadStats();
loadFlocks();
loadDaily();
loadInv();