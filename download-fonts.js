const fs = require('fs');
const path = require('path');
const https = require('https');

const fontDir = path.join(__dirname, 'mobile-app', 'assets', 'fonts');

// Create directory if not exists
if (!fs.existsSync(fontDir)) {
  fs.mkdirSync(fontDir, { recursive: true });
  console.log('Created directory: assets/fonts/');
}

const fonts = {
  'Inter-Regular.ttf': 'https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-400-normal.ttf',
  'Inter-Medium.ttf': 'https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-500-normal.ttf',
  'CormorantGaramond-Regular.ttf': 'https://cdn.jsdelivr.net/fontsource/fonts/cormorant-garamond@latest/latin-400-normal.ttf',
  'CormorantGaramond-Italic.ttf': 'https://cdn.jsdelivr.net/fontsource/fonts/cormorant-garamond@latest/latin-400-italic.ttf',
  'PlayfairDisplay-Medium.ttf': 'https://cdn.jsdelivr.net/fontsource/fonts/playfair-display@latest/latin-500-normal.ttf',
  'SpecialElite-Regular.ttf': 'https://cdn.jsdelivr.net/fontsource/fonts/special-elite@latest/latin-400-normal.ttf'
};

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      // Check for redirects
      if (response.statusCode === 302 || response.statusCode === 301) {
        downloadFile(response.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
        return;
      }

      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Downloaded: ${path.basename(dest)}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function start() {
  console.log('Downloading custom fonts from Fontsource jsDelivr CDN...');
  for (const [name, url] of Object.entries(fonts)) {
    const dest = path.join(fontDir, name);
    try {
      await downloadFile(url, dest);
    } catch (err) {
      console.error(`Failed to download ${name}:`, err.message);
    }
  }
  console.log('Font download task completed.');
}

start();
