const fs = require('fs');

const original = fs.readFileSync('../Mazansi 17.4.html', 'utf8');
const current = fs.readFileSync('index.html', 'utf8');

// 1. Compare IDs
const extractIds = (html) => {
    const ids = [];
    const regex = /id="([^"]+)"/g;
    let match;
    while ((match = regex.exec(html)) !== null) {
        ids.push(match[1]);
    }
    return ids.sort();
};

const originalIds = extractIds(original);
const currentIds = extractIds(current);

const missingIds = originalIds.filter(id => !currentIds.includes(id));
const newIds = currentIds.filter(id => !originalIds.includes(id));

// 2. Compare Database
const getDb = (html) => {
    const match = html.match(/<script type="application\/json" id="speciesDatabase">([\s\S]*?)<\/script>/);
    return match ? match[1].trim() : null;
};

const originalDb = getDb(original);
const currentDb = getDb(current);
const dbMatch = originalDb === currentDb;

// 3. Compare Module Imports
const getImports = (html) => {
    const match = html.match(/<script type="module" src="([^"]+)"><\/script>/);
    return match ? match[1] : null;
};

console.log('--- LOGIC COMPARISON REPORT ---');
console.log('Total IDs in Original:', originalIds.length);
console.log('Total IDs in Current:', currentIds.length);
if (missingIds.length > 0) {
    console.log('CRITICAL: Missing IDs:', missingIds);
} else {
    console.log('SUCCESS: No logic IDs were lost.');
}

if (newIds.length > 0) {
    console.log('NOTE: New IDs added:', newIds);
}

console.log('Database Integrity:', dbMatch ? 'PERFECT MATCH' : 'MISMATCH!');
console.log('Main JS Import:', getImports(original) === getImports(current) ? 'PERFECT MATCH' : 'MISMATCH!');
