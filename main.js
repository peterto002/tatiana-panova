// Hide events and early prices once their day has passed (Warsaw time).
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Warsaw' }).format(new Date());
document.querySelectorAll('[data-until]').forEach(el => { if (today > el.dataset.until) el.hidden = true; });

const head = document.getElementById('head');
const onScroll = () => head.classList.toggle('solid', scrollY > 60);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Language: ?lang= in the link, then the visitor's own choice, then browser settings, then English.
const LANGS = ['uk', 'ru', 'en'];
const buttons = document.querySelectorAll('#lang button');
function setLang(lang) {
  document.querySelectorAll('[data-ru]').forEach(el => { el.innerHTML = el.getAttribute('data-' + lang); });
  for (const attr of ['href', 'alt']) {
    document.querySelectorAll(`[data-${attr}-ru]`).forEach(el => el.setAttribute(attr, el.getAttribute(`data-${attr}-${lang}`)));
  }
  document.documentElement.lang = lang;
  buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.set === lang));
}
function stored() { try { return localStorage.getItem('tp-lang'); } catch { return null; } }
const wanted = [new URLSearchParams(location.search).get('lang'), stored(),
  ...(navigator.languages || [navigator.language]).map(l => l.slice(0, 2).toLowerCase())];
setLang(wanted.find(l => LANGS.includes(l)) || 'en');
buttons.forEach(b => b.addEventListener('click', () => {
  setLang(b.dataset.set);
  try { localStorage.setItem('tp-lang', b.dataset.set); } catch {}
}));
