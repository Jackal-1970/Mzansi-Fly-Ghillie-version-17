const fs = require('fs');

// Read Pro Edition
const proHtml = fs.readFileSync('../Mzansi Fly Ghillie Pro Edition.html', 'utf8');
const proDbMatch = proHtml.match(/<script type="application\/json" id="speciesDatabase">([\s\S]*?)<\/script>/);
const proDb = JSON.parse(proDbMatch[1]);

// Read Modularized Edition
let modHtml = fs.readFileSync('index.html', 'utf8');
const modDbMatch = modHtml.match(/<script type="application\/json" id="speciesDatabase">([\s\S]*?)<\/script>/);
const modDb = JSON.parse(modDbMatch[1]);

// Map IGFA data
const igfaMap = {};
proDb.forEach(species => {
    if (species.igfa) {
        igfaMap[species.name] = species.igfa;
    }
});

// Merge IGFA data into modularized DB
modDb.forEach(species => {
    if (igfaMap[species.name]) {
        species.igfa = igfaMap[species.name];
    }
});

// Serialize back to HTML
const newModDbStr = JSON.stringify(modDb, null, 4);
modHtml = modHtml.replace(
    /<script type="application\/json" id="speciesDatabase">[\s\S]*?<\/script>/,
    `<script type="application/json" id="speciesDatabase">\n${newModDbStr}\n        </script>`
);

fs.writeFileSync('index.html', modHtml, 'utf8');
console.log("SUCCESS: IGFA database merged into index.html.");
