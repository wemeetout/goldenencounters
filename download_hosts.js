const https = require('https');
const fs = require('fs');
const path = require('path');

const destDir = 'c:\\Users\\mpz\\Documents\\Git\\golden_encounters\\public\\images';

const files = [
    { url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80', dest: 'host-isabella.jpg' },
    { url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=80', dest: 'host-sofia.jpg' },
    { url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80', dest: 'host-anastasia.jpg' }
];

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

const download = (url, dest) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(path.join(destDir, dest));
        https.get(url, (response) => {
            response.pipe(file);
            file.on('finish', () => {
                file.close(() => {
                    console.log(`Downloaded ${dest}`);
                    resolve();
                });
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => { });
            console.error(`Error downloading ${dest}: ${err.message}`);
            reject(err);
        });
    });
};

Promise.all(files.map(f => download(f.url, f.dest)))
    .then(() => console.log('All downloads complete'))
    .catch(err => console.error('Download failed', err));
