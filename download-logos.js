const https = require('https');
const fs = require('fs');
const path = require('path');

const domains = {
  "TCS": "tcs.com",
  "Infosys": "infosys.com",
  "Wipro": "wipro.com",
  "HCL": "hcltech.com",
  "Tech Mahindra": "techmahindra.com",
  "Cognizant": "cognizant.com",
  "Accenture": "accenture.com",
  "Deloitte": "deloitte.com",
  "KPMG": "kpmg.com",
  "EY": "ey.com",
  "PwC": "pwc.com",
  "Capgemini": "capgemini.com"
};

const downloadFile = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadFile(response.headers.location, dest).then(resolve).catch(reject);
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
};

async function main() {
  for (const [name, domain] of Object.entries(domains)) {
    const filename = name.toLowerCase().replace(/\s+/g, '') + '.png';
    const dest = path.join(__dirname, 'public', 'logos', filename);
    const url = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
    console.log(`Downloading ${name} from ${url}...`);
    try {
      await downloadFile(url, dest);
      console.log(`Saved ${filename}`);
    } catch (e) {
      console.error(`Failed to download ${name}:`, e.message);
    }
  }
}

main();
