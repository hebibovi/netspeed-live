// Generates /ru/index.html and /en/index.html from the Azerbaijani index.html, using the
// dictionary in assets/i18n.js, so each language has its own crawlable URL.
// Run after editing index.html or i18n.js:  node scripts/build-langs.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const SITE = 'https://netspeedapp.com';
const PATHS = { az: '/', ru: '/ru/', en: '/en/' };
const LOCALES = { az: 'az_AZ', ru: 'ru_RU', en: 'en_US' };

const i18n = readFileSync('assets/i18n.js', 'utf8');
const D = new Function(`return ${i18n.match(/const D = (\{[\s\S]*?\n  \});/)[1]}`)();
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const attr = s => esc(s).replace(/"/g, '&quot;');

// Static text: every data-t element holds plain text only.
const fillText = (s, d) => s
  .replace(/(<(\w+)\b[^>]*\sdata-t="(\w+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, text, close) => d[key] != null ? open + esc(d[key]) + close : m)
  .replace(/(data-tp="(\w+)" placeholder=")[^"]*/g, (m, a, key) => d[key] != null ? a + attr(d[key]) : m);

// The Azerbaijani page is filled from the dictionary too, so its HTML always matches i18n.js.
let base = fillText(readFileSync('index.html', 'utf8'), D.az);

// hreflang alternates, kept in sync on the root page too.
const alternates = Object.entries(PATHS).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${p}">`).join('\n')
  + `\n<link rel="alternate" hreflang="x-default" href="${SITE}/">`;
base = base.replace(/(<link rel="alternate" hreflang[^>]*>\n?)+/g, '');
base = base.replace(/(<link rel="canonical"[^>]*>)/, `$1\n${alternates}`);
writeFileSync('index.html', base);

for (const lang of ['ru', 'en']) {
  const d = D[lang];
  let s = base;
  s = s.replace('<html lang="az"', `<html lang="${lang}"`);
  s = s.replace(/<title>[^<]*<\/title>/, `<title>${esc(d.meta_title)}</title>`);
  for (const sel of ['name="description"', 'property="og:description"', 'name="twitter:description"'])
    s = s.replace(new RegExp(`(<meta ${sel} content=")[^"]*`), `$1${attr(d.meta_desc)}`);
  for (const sel of ['property="og:title"', 'name="twitter:title"'])
    s = s.replace(new RegExp(`(<meta ${sel} content=")[^"]*`), `$1${attr(d.meta_title)}`);
  s = s.replace(/(<meta property="og:locale" content=")[^"]*/, `$1${LOCALES[lang]}`);
  s = s.replace(/(<meta property="og:url" content=")[^"]*/, `$1${SITE}${PATHS[lang]}`);
  s = s.replace(/(<link rel="canonical" href=")[^"]*/, `$1${SITE}${PATHS[lang]}`);

  // Structured data in the page language.
  s = s.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, a, json, b) => {
    const g = JSON.parse(json);
    for (const node of g['@graph']) {
      if (node['@type'] === 'WebSite') node.inLanguage = lang;
      if (node['@type'] === 'WebApplication') { node.description = d.meta_desc; node.url = SITE + PATHS[lang]; }
      if (node['@type'] === 'FAQPage') {
        node.inLanguage = lang;
        node.mainEntity = node.mainEntity.map((_, i) => ({ '@type': 'Question', name: d[`fq${i + 1}`], acceptedAnswer: { '@type': 'Answer', text: d[`fa${i + 1}`] } }));
      }
    }
    return `${a}\n${JSON.stringify(g, null, 1)}\n${b}`;
  });

  s = fillText(s, d);
  s = s.replace('href="/privacy.html"', `href="${PATHS[lang]}privacy.html"`);
  const alt = { ru: 'NetSpeed: надпись «Одно касание. Десять секунд.» и шкала скорости 92,7 Мбит/с', en: 'NetSpeed: “One tap. Ten seconds.” and a speed dial showing 92.7 Mbps' }[lang];
  s = s.split('/assets/social/og-az.jpg').join(`/assets/social/og-${lang}.jpg`);
  s = s.replace(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*/g, `$1${alt}`);

  mkdirSync(lang, { recursive: true });
  writeFileSync(`${lang}/index.html`, s);
  console.log(`${lang}/index.html written`);
}
