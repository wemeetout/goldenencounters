const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\mpz\\.gemini\\antigravity\\brain\\0855827a-89c4-4a1e-bcab-9443a6eaeb0d';
const destDir = 'c:\\Users\\mpz\\Documents\\Git\\golden_encounters\\public\\images';

const files = [
    { src: 'hero_luxury_atmosphere_1764943180754.png', dest: 'hero.png' },
    { src: 'encounter_dinner_ritz_1764943237157.png', dest: 'encounter-dinner.png' },
    { src: 'encounter_wine_tuscany_1764944007498.png', dest: 'encounter-wine.png' },
    { src: 'encounter_gala_night_1764944259594.png', dest: 'encounter-gala.png' }
];

console.log('Starting file copy...');

if (!fs.existsSync(destDir)) {
    console.log('Creating directory:', destDir);
    fs.mkdirSync(destDir, { recursive: true });
}

files.forEach(f => {
    const srcPath = path.join(srcDir, f.src);
    const destPath = path.join(destDir, f.dest);
    try {
        if (fs.existsSync(srcPath)) {
            fs.copyFileSync(srcPath, destPath);
            console.log(`Successfully copied ${f.src} to ${f.dest}`);
        } else {
            console.error(`Source file not found: ${srcPath}`);
        }
    } catch (e) {
        console.error(`Error copying ${f.dest}:`, e);
    }
});

console.log('Copy operation complete.');
