# NetSpeed

Internet speed test and gaming latency analyzer — https://netspeedapp.com

## Structure

- `index.html` – page markup and SEO metadata
- `assets/styles.css` – styles
- `assets/app.js` – speed test, gaming ping estimates, download calculator, IP lookup
- `assets/i18n.js` – AZ / RU / EN translations
- `assets/vendor/speedtest-1.17.0.js` – self-hosted [@cloudflare/speedtest](https://www.npmjs.com/package/@cloudflare/speedtest) (MIT)
- `404.html`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, icons

After changing CSS or JS, bump the `?v=` number on the asset links in `index.html`
so browsers pick up the new files.

## Local preview

```bash
python3 -m http.server 8123
```

## Deployment

Production is hosted on GitHub Pages. Every push to `main` is deployed automatically by the
`.github/workflows/deploy.yml` workflow.

## Language pages

`ru/index.html` and `en/index.html` are generated from `index.html` and the dictionary in
`assets/i18n.js`. After changing either file, regenerate them before committing:

```bash
node scripts/build-langs.mjs
```
