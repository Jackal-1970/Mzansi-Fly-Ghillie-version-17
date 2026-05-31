const fs = require('fs');
const js = fs.readFileSync('src/main.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');

const getElemMatches = [...js.matchAll(/getElem\(['"]([^'"]+)['"]\)/g)];
const queryMatches = [...js.matchAll(/document\.querySelector\(['"]#([^'"]+)['"]\)/g)];
const queryIdMatches = [...js.matchAll(/document\.getElementById\(['"]([^'"]+)['"]\)/g)];

const missingIds = [];
const allIds = [...new Set([...getElemMatches, ...queryMatches, ...queryIdMatches].map(m => m[1]))];

allIds.forEach(id => {
    // Some IDs might be dynamic, but let's check exact matches first
    if (!html.includes(`id="${id}"`) && !html.includes(`id='${id}'`)) {
        missingIds.push(id);
    }
});

if (missingIds.length > 0) {
    console.log("WARNING: The following IDs are referenced in JS but missing in HTML:");
    missingIds.forEach(id => console.log(`- ${id}`));
} else {
    console.log("SUCCESS: All JS DOM references exist in the HTML file.");
}
