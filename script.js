/* ==========================================================
   script.js — logika website
   Nomor WA & kontak: CONFIG · Data proyek: PROJECTS
   ========================================================== */

// Ganti nomor WhatsApp, email, dan media sosial di sini.
const CONFIG = {
  whatsapp:  '6281292279090',
  instagram: 'https://www.instagram.com/alzenafi_/',
  email:     'mailto:nafialzenanugroho@gmail.com',
  github:    'https://github.com/alzenafi',
  githubUser:'alzenafi'
};
document.querySelectorAll('[data-link]').forEach(a => a.href = CONFIG[a.dataset.link]);

const WA_CHAT = 'Halo ALZJASA, saya mau tanya soal jasa pembuatan website.';
document.querySelectorAll('[data-wa]').forEach(a => {
  const plan = a.dataset.wa;
  const msg = plan
    ? `Halo ALZJASA, saya tertarik dengan ${plan}. Boleh minta info harga dan estimasi pengerjaannya?`
    : WA_CHAT;
  a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  a.target = '_blank';
  a.rel = 'noopener';
});

// --- Data proyek ---
const CATEGORIES = ['Semua','Game','Web','IoT','Mobile APK'];

const PROJECTS = [
  {
    title:'Maca Eco Cash: Pixel Adventure', cat:'Game',
    desc:'Game petualangan edukasi literasi keuangan bergaya pixel art.',
    tags:['JavaScript','HTML5 Canvas'],
    image:'assets/maca-pixel.png',
    links:[{label:'Live Demo',url:'https://macaecocashpixeladventure.netlify.app'}]
  },
  {
    title:'Maca Eco Cash Dashboard', cat:'Web',
    desc:'Dashboard literasi keuangan interaktif untuk mencatat arus kas harian dan target tabungan.',
    tags:['JavaScript','CSS Grid','LocalStorage'],
    image:'assets/maca-dashboard.png',
    links:[{label:'Live Demo',url:'https://maca-eco-cash.netlify.app/'}]
  },
  {
    title:'Arduino Uno LCD & Buzzer System', cat:'IoT',
    desc:'Rangkaian purwarupa mikrokontroler Arduino Uno dengan LCD I2C, push button, LED indikator, dan buzzer.',
    tags:['C++','Arduino','Tinkercad'],
    links:[{label:'Lihat Repo',url:'https://github.com/alzenafi'}]
  }
];

const FALLBACK = {
  Game:`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a8cff" stop-opacity=".5"/><stop offset="1" stop-color="#5cd6ff" stop-opacity=".35"/></linearGradient></defs><rect width="320" height="200" fill="url(#g1)"/><g fill="currentColor" opacity=".75"><rect x="40" y="140" width="240" height="14"/><rect x="70" y="112" width="28" height="28"/><rect x="190" y="98" width="42" height="14"/><rect x="215" y="60" width="14" height="14"/></g><g fill="#fff" opacity=".9"><rect x="74" y="92" width="20" height="20"/><rect x="80" y="98" width="4" height="4" fill="#07101f"/></g></svg>`,
  Web:`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5cd6ff" stop-opacity=".4"/><stop offset="1" stop-color="#7a8cff" stop-opacity=".4"/></linearGradient></defs><rect width="320" height="200" fill="url(#g2)"/><g fill="currentColor"><rect x="36" y="32" width="248" height="136" rx="12" opacity=".14"/><rect x="50" y="48" width="70" height="44" rx="8" opacity=".35"/><rect x="130" y="48" width="70" height="44" rx="8" opacity=".35"/><rect x="210" y="48" width="60" height="44" rx="8" opacity=".35"/><rect x="50" y="104" width="220" height="10" rx="5" opacity=".3"/><rect x="50" y="124" width="150" height="10" rx="5" opacity=".2"/></g></svg>`,
  IoT:`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#12c6d6" stop-opacity=".4"/><stop offset="1" stop-color="#1b6dff" stop-opacity=".35"/></linearGradient></defs><rect width="320" height="200" fill="url(#g3)"/><g fill="none" stroke="currentColor" stroke-width="3" opacity=".7"><rect x="70" y="60" width="130" height="86" rx="8"/><rect x="215" y="76" width="44" height="20" rx="4"/><path d="M215 120h44M100 146v14M130 146v14M160 146v14"/></g><circle cx="100" cy="84" r="6" fill="#3ddc97"/><circle cx="124" cy="84" r="6" fill="#ff7a7a"/></svg>`,
  'Mobile APK':`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3ddc97" stop-opacity=".4"/><stop offset="1" stop-color="#5cd6ff" stop-opacity=".35"/></linearGradient></defs><rect width="320" height="200" fill="url(#g4)"/><g fill="currentColor"><rect x="125" y="22" width="70" height="156" rx="14" opacity=".2"/><rect x="134" y="40" width="52" height="108" rx="6" opacity=".35"/><circle cx="160" cy="162" r="6" opacity=".4"/></g></svg>`
};

// --- Tampilkan proyek & filter kategori ---
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const filtersEl = document.getElementById('filters');
const projEl = document.getElementById('projects');

CATEGORIES.forEach((c, i) => {
  const b = document.createElement('button');
  b.className = 'chip'; b.textContent = c; b.dataset.cat = c;
  b.setAttribute('aria-pressed', i === 0);
  b.onclick = () => applyFilter(c);
  filtersEl.appendChild(b);
});

PROJECTS.forEach(p => {
  const el = document.createElement('article');
  el.className = 'card glass'; el.dataset.cat = p.cat;
  el.innerHTML = `
    <div class="shot">${FALLBACK[p.cat] || FALLBACK.Web}</div>
    <div class="body">
      <span class="cat mono">${esc(p.cat)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      <div class="tags">${p.tags.map(t => `<span class="tag mono">${esc(t)}</span>`).join('')}</div>
      <div class="actions">${p.links.map((l, i) => `<a class="btn ${i ? '' : 'primary'}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}</div>
    </div>`;
  
  if (p.image) {
    const img = new Image(); 
    img.alt = 'Tampilan ' + p.title; 
    img.onload = () => el.querySelector('.shot').replaceChildren(img);
    img.onerror = () => console.warn('Gagal memuat gambar:', p.image);
    img.src = p.image;
  }
  projEl.appendChild(el);
});

function applyFilter(cat) {
  filtersEl.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === cat));
  let n = 0;
  projEl.querySelectorAll('.card').forEach(c => {
    const ok = cat === 'Semua' || c.dataset.cat === cat;
    c.classList.toggle('hide', !ok);
    c.classList.remove('pop');
    if (ok) { c.style.animationDelay = Math.min(n++ * 70, 420) + 'ms'; void c.offsetWidth; c.classList.add('pop'); }
  });
  let empty = document.getElementById('emptyMsg');
  if (!n) {
    if (!empty) { empty = document.createElement('div'); empty.id = 'emptyMsg'; empty.className = 'glass state'; projEl.appendChild(empty); }
    empty.textContent = `Belum ada proyek di kategori ${cat}. Segera hadir.`;
  } else if (empty) empty.remove();
}

// --- Repositori GitHub terbaru ---
const reposEl = document.getElementById('repos');

async function fetchJSON(url, ms = 8000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    return res.ok ? await res.json() : null;
  } finally {
    clearTimeout(timer);
  }
}

async function findApk(repo) {
  try {
    const data = await fetchJSON(
      `https://api.github.com/repos/${CONFIG.githubUser}/${encodeURIComponent(repo)}/releases/latest`
    );
    const a = (data?.assets || []).find(x => /\.apk$/i.test(x.name));
    return a ? a.browser_download_url : null;
  } catch {
    return null;
  }
}

async function loadRepos() {
  try {
    const data = await fetchJSON(
      `https://api.github.com/users/${CONFIG.githubUser}/repos?sort=updated&per_page=12`
    );
    if (!data) throw new Error('Gagal memuat data GitHub.');

    const repos = data.filter(r => !r.fork).slice(0, 6);
    if (!repos.length) {
      reposEl.innerHTML = '<div class="glass state">Belum ada repositori publik.</div>';
      return;
    }

    reposEl.innerHTML = repos.map((r, i) => `
      <article class="repo glass">
        <h3 class="mono"><a href="${esc(r.html_url)}" target="_blank" rel="noopener">${esc(r.name)}</a></h3>
        <p>${esc(r.description || 'Belum ada deskripsi.')}</p>
        <div class="meta mono">
          ${r.language ? `<span class="lang">${esc(r.language)}</span>` : ''}
          <span>★ ${r.stargazers_count}</span>
          <span>${new Date(r.pushed_at).toLocaleDateString('id-ID', {day:'numeric', month:'short', year:'numeric'})}</span>
          <span id="apk-${i}" hidden></span>
        </div>
      </article>`).join('');

    repos.forEach(async (r, i) => {
      const apk = await findApk(r.name);
      if (!apk) return;
      const slot = document.getElementById(`apk-${i}`);
      if (slot) slot.outerHTML = `<a class="apk" href="${esc(apk)}" rel="noopener">APK tersedia</a>`;
    });
  } catch (err) {
    const slow = err?.name === 'AbortError';
    reposEl.innerHTML = `<div class="glass state">${slow ? 'Koneksi lambat. ' : ''}Gagal memuat repositori otomatis. <a class="mono" style="color:var(--accent)" href="${CONFIG.github}" target="_blank" rel="noopener">Buka GitHub langsung</a></div>`;
  }
}
loadRepos();

// --- Tema terang/gelap & efek klik ---
document.getElementById('themeBtn').onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
};

let clickCtx;
function playClick() {
  try {
    clickCtx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (clickCtx.state === 'suspended') clickCtx.resume().catch(() => {});
    const t = clickCtx.currentTime;
    const osc = clickCtx.createOscillator();
    const gain = clickCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1000, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
    osc.connect(gain).connect(clickCtx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  } catch {}
}

document.addEventListener('click', e => {
  if (e.target.closest('.chip, .tbtn')) playClick();
}, { passive: true });

document.getElementById('yr').textContent = new Date().getFullYear();
