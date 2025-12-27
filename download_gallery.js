const https = require('https');
const fs = require('fs');
const path = require('path');

const destDir = 'c:\\Users\\mpz\\Documents\\Git\\golden_encounters\\public\\images';
if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

const files = [
    // Isabella
    { url: 'https://images.unsplash.com/photo-1502444330042-d1a1ddf9bb5b?w=400&q=80', dest: 'isabella-1.jpg' },
    { url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=400&q=80', dest: 'isabella-2.jpg' }, // Wedding dress / Fashion
    { url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80', dest: 'isabella-3.jpg' }, // Fashion

    // Sofia
    { url: 'https://images.unsplash.com/photo-1516541196185-399315c68925?w=400&q=80', dest: 'sofia-1.jpg' }, // Nature
    { url: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400&q=80', dest: 'sofia-2.jpg' }, // Portrait
    { url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80', dest: 'sofia-3.jpg' }, // Nature/Hat

    // Anastasia
    { url: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=400&q=80', dest: 'anastasia-1.jpg' }, // Reuse Gala
    { url: 'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?w=400&q=80', dest: 'anastasia-2.jpg' }, // Night
    { url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80', dest: 'anastasia-3.jpg' } // Model
];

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
        }).on('error', (err) => { fs.unlink(dest, () => { }); console.error(err); reject(err); });
    });
};

Promise.all(files.map(f => download(f.url, f.dest)))
    .then(() => console.log('All gallery images downloaded.'))
    .catch(console.error);
