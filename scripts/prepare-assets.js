
const fs = require('fs');
const path = require('path');
const AdmZip = require('adm-zip');

const imagesDir = path.join(__dirname, '../images');
const publicDir = path.join(__dirname, '../public');

if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir);
}

const zip = new AdmZip();
const filesToZip = ['1L.jpg', '2L.jpg', '3L.jpg', '4L.jpg', '5L.jpg', '6L.jpg', '7L.jpg', '8L.jpg'];
let addedCount = 0;

filesToZip.forEach(file => {
    const filePath = path.join(publicDir, file);
    if (fs.existsSync(filePath)) {
        zip.addLocalFile(filePath);
        addedCount++;
        console.log(`Added ${file} to zip`);
    } else {
        console.warn(`File not found: ${file}`);
    }
});

if (addedCount > 0) {
    zip.writeZip(path.join(imagesDir, 'i.zip'));
    console.log('Zip created successfully at images/i.zip');

    filesToZip.forEach(file => {
        const filePath = path.join(publicDir, file);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            console.log(`Deleted ${file}`);
        }
    });
} else {
    console.log('No files to zip.');
}
