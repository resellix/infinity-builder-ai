const form = document.querySelector('#site-form');
const preview = document.querySelector('#preview');
const statusEl = document.querySelector('#status');
let generated = '';

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function buildPage(data) {
  const ar = data.language === 'ar';
  const phone = data.phone.replace(/\D/g, '');
  const business = escapeHtml(data.business);
  const type = escapeHtml(data.type);
  const city = escapeHtml(data.city);
  const offer = escapeHtml(data.offer);
  const color = /^#[0-9a-f]{6}$/i.test(data.color) ? data.color : '#7c4a21';
  const copy = ar ? {
    dir: 'rtl', eyebrow: `${type} في ${city}`, title: business, subtitle: offer,
    cta: 'اطلب عبر واتساب', feature1: 'جودة تليق بك', feature2: 'خدمة سريعة', feature3: 'تجربة محلية أصيلة',
    about: `في ${business} نصنع تجربة تجمع الجودة والاهتمام بالتفاصيل، ونرحب بك في ${city}.`
  } : {
    dir: 'ltr', eyebrow: `${type} in ${city}`, title: business, subtitle: offer,
    cta: 'Order on WhatsApp', feature1: 'Quality you can taste', feature2: 'Fast friendly service', feature3: 'A local experience',
    about: `At ${business}, we focus on quality, detail, and a warm welcome in ${city}.`
  };
  const wa = phone ? `https://wa.me/${phone}` : '#';
  return `<!doctype html>
<html lang="${data.language}" dir="${copy.dir}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${business} — ${city}</title>
<meta name="description" content="${offer}">
<style>body{margin:0;font-family:system-ui,Tahoma,Arial,sans-serif;color:#1d1712;background:#fffaf3}.hero{min-height:82vh;display:grid;place-items:center;text-align:center;padding:48px 20px;background:radial-gradient(circle at top,#fff,transparent 55%),linear-gradient(160deg,#fff7ea,#f3dfc5)}.eyebrow{color:${color};font-weight:800}h1{font-size:clamp(42px,9vw,84px);margin:12px 0}p{font-size:20px;line-height:1.8;color:#66594d;max-width:720px}.cta{display:inline-block;margin-top:24px;background:${color};color:#fff;text-decoration:none;padding:15px 30px;border-radius:999px;font-weight:800}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px;max-width:1000px;margin:-42px auto 60px;padding:0 20px}.card{background:#fff;border:1px solid #eadfce;border-radius:20px;padding:24px;box-shadow:0 14px 35px rgba(0,0,0,.07)}footer{text-align:center;padding:28px;color:#776a5e}</style></head>
<body><section class="hero"><div><div class="eyebrow">${copy.eyebrow}</div><h1>${copy.title}</h1><p>${copy.subtitle}</p><a class="cta" href="${wa}">${copy.cta}</a></div></section>
<section class="grid"><article class="card"><h2>${copy.feature1}</h2><p>${copy.about}</p></article><article class="card"><h2>${copy.feature2}</h2><p>${copy.subtitle}</p></article><article class="card"><h2>${copy.feature3}</h2><p>${copy.eyebrow}</p></article></section>
<footer>${business} — ${city}</footer></body></html>`;
}

function render() {
  const data = Object.fromEntries(new FormData(form).entries());
  generated = buildPage(data);
  preview.srcdoc = generated;
  statusEl.textContent = 'تم التحديث';
}

form.addEventListener('submit', (event) => { event.preventDefault(); render(); });
form.addEventListener('input', render);
document.querySelector('#download').addEventListener('click', () => {
  const blob = new Blob([generated], { type: 'text/html;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'infinity-builder-site.html';
  link.click();
  URL.revokeObjectURL(link.href);
});
document.querySelector('#copy').addEventListener('click', async () => {
  await navigator.clipboard.writeText(generated);
  statusEl.textContent = 'تم نسخ الكود';
});
render();
