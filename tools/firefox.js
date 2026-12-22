// Składa wersję dla Firefoksa w folderze dist/firefox. Uruchomienie: node tools/firefox.js
// Kod jest wspólny, inny jest tylko manifest: Firefox nie obsługuje service workera, wymaga stałego id
// i deklaracji o zbieraniu danych. Osobna paczka, bo Chrome zgłasza błąd przy "background.scripts".
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'dist', 'firefox');

function firefoxManifest(manifest) {
  const { minimum_chrome_version, ...m } = manifest;
  return {
    ...m,
    background: { scripts: ['sites.js', manifest.background.service_worker] },
    browser_specific_settings: {
      gecko: {
        id: 'sitetrim@grayekk.github.io', // po podpisaniu przez Mozillę nie wolno zmieniać: to byłaby inna wtyczka
        strict_min_version: '140.0',
        data_collection_permissions: { required: ['none'] }
      }
    }
  };
}

function build() {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const files = fs.readdirSync(ROOT).filter((f) => /\.(js|html|css)$/.test(f));
  for (const f of [...files, 'icons', 'sites', 'rules', '_locales']) {
    fs.cpSync(path.join(ROOT, f), path.join(OUT, f), { recursive: true });
  }
  fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(firefoxManifest(manifest), null, 2) + '\n');
  console.log(`SiteTrim ${manifest.version} dla Firefoksa: ${OUT}`);
}

if (require.main === module) build();
module.exports = { firefoxManifest };
