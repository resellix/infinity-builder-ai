const form = document.querySelector('#site-form');
const preview = document.querySelector('#preview');
const statusEl = document.querySelector('#status');
let generated = '';

const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const themes = {
  cafe: { bg: '#fff7ea', panel: '#ffffff', dark: '#2b1a10', accent: '#d9a441', radius: '28px' },
  restaurant: { bg: '#12100e', panel: '#1d1915', dark: '#f7ead2', accent: '#c99a3c', radius: '10px' },
  salon: { bg: '#fff5f7', panel: '#ffffff', dark: '#35212a', accent: '#d98ca6', radius: '36px' },
  store: { bg: '#eef6ff', panel: '#ffffff', dark: '#10233b', accent: '#2f80ed', radius: '18px' }
};

function buildPage(data) {
  const ar = data.language === 'ar';
  const theme = themes[data.template] || themes.cafe;
  const phone = (data.phone || '').replace(/\D/g, '');
  const business = escapeHtml(data.business);
  const type = escapeHtml(data.type);
  const city = escapeHtml(data.city);
  const offer = escapeHtml(data.offer);
  const hours = escapeHtml(data.hours);
  const address = escapeHtml(data.address);
  const color = /^#[0-9a-f]{6}$/i.test(data.color) ? data.color : '#7c4a21';
  const items = (data.items || '').split('\n').map((line) => line.trim()).filter(Boolean).slice(0, 12);
  const itemHtml = items.map((item) => {
    const [name, price = ''] = item.split(/\s+[—-]\s+/, 2);
    return `<li><span>${escapeHtml(name)}</span><b>${escapeHtml(price)}</b></li>`;
  }).join('');
  const copy = ar ? {
    dir: 'rtl', eyebrow: `${type} في ${city}`, cta: 'اطلب عبر واتساب', menu: 'القائمة والخدمات',
    visit: 'زرنا', hours: 'ساعات العمل', address: 'العنوان', aboutTitle: 'تجربة تستحق التكرار',
    about: `في ${business} نجمع الجودة والاهتمام بالتفاصيل لنقدم لك تجربة مميزة في ${city}.`
  } : {
    dir: 'ltr', eyebrow: `${type} in ${city}`, cta: 'Order on WhatsApp', menu: 'Menu & Services',
    visit: 'Visit us', hours: 'Opening hours', address: 'Address', aboutTitle: 'An experience worth repeating',
    about: `At ${business}, quality and attention to detail come together for a memorable experience in ${city}.`
  };
  const wa = phone ? `https://wa.me/${phone}` : '#';
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${data.business} ${data.address} ${data.city}`)}`;
  return `<!doctype html>
<html lang="${data.language}" dir="${copy.dir}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${business} — ${city}</title>
<meta name="description" content="${offer}">
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,Tahoma,Arial,sans-serif;color:${theme.dark};background:${theme.bg}}
.hero{min-height:86vh;display:grid;place-items:center;text-align:center;padding:56px 20px;background:radial-gradient(circle at 50% 0,${theme.accent}55,transparent 52%),linear-gradient(160deg,${theme.bg},${theme.panel})}
.eyebrow{color:${color};font-weight:900;letter-spacing:.02em}h1{font-size:clamp(44px,9vw,88px);line-height:1.05;margin:14px 0}.lead{font-size:21px;line-height:1.8;opacity:.78;max-width:760px;margin:auto}
.cta{display:inline-block;margin-top:26px;background:${color};color:#fff;text-decoration:none;padding:15px 32px;border-radius:999px;font-weight:900;box-shadow:0 14px 30px ${color}44}
.wrap{max-width:1040px;margin:auto;padding:54px 20px}.grid{display:grid;grid-template-columns:1.15fr .85fr;gap:18px}.card{background:${theme.panel};border:1px solid ${theme.accent}44;border-radius:${theme.radius};padding:28px;box-shadow:0 16px 40px rgba(0,0,0,.07)}
h2{margin-top:0;font-size:30px}ul{list-style:none;padding:0;margin:0}li{display:flex;justify-content:space-between;gap:18px;padding:15px 0;border-bottom:1px dashed ${theme.accent}66}li b{color:${color};white-space:nowrap}
.meta p{line-height:1.8}.meta a{color:${color};font-weight:900}footer{text-align:center;padding:30px;opacity:.72}@media(max-width:760px){.grid{grid-template-columns:1fr}.hero{min-height:76vh}}
</style></head><body>
<section class="hero"><div><div class="eyebrow">${copy.eyebrow}</div><h1>${business}</h1><p class="lead">${offer}</p><a class="cta" href="${wa}">${copy.cta}</a></div></section>
<main class="wrap"><div class="grid">
<section class="card"><h2>${copy.menu}</h2><ul>${itemHtml}</ul></section>
<aside class="card meta"><h2>${copy.visit}</h2><p><b>${copy.hours}</b><br>${hours}</p><p><b>${copy.address}</b><br>${address}</p><p><a href="${maps}" target="_blank" rel="noopener">Google Maps ↗</a></p></aside>
</div><section class="card" style="margin-top:18px"><h2>${copy.aboutTitle}</h2><p>${copy.about}</p></section></main>
<footer>${business} — ${city}</footer></body></html>`;
}

function render() {
  generated = buildPage(Object.fromEntries(new FormData(form).entries()));
  preview.srcdoc = generated;
  statusEl.textContent = 'تم التحديث';
}
form.addEventListener('submit', (event) => { event.preventDefault(); render(); });
form.addEventListener('input', render);
document.querySelector('#download').addEventListener('click', () => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([generated], { type: 'text/html;charset=utf-8' }));
  link.download = 'infinity-builder-site.html';
  link.click();
  URL.revokeObjectURL(link.href);
});
document.querySelector('#copy').addEventListener('click', async () => {
  await navigator.clipboard.writeText(generated);
  statusEl.textContent = 'تم نسخ الكود';
});
render();
