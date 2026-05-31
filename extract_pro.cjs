const fs = require('fs');
const html = fs.readFileSync('../Mzansi Fly Ghillie Pro Edition.html', 'utf8');

// Extract Target Month HTML
const targetMonthMatch = html.match(/<select id="targetMonth"[\s\S]*?<\/select>/);
console.log('--- TARGET MONTH HTML ---');
if (targetMonthMatch) console.log(targetMonthMatch[0]);

// Extract Lane Strength HTML
const laneStrengthMatch = html.match(/<input type="range" id="laneStrength"[\s\S]*?>/);
console.log('--- LANE STRENGTH HTML ---');
if (laneStrengthMatch) console.log(laneStrengthMatch[0]);

// Extract IGFA JSON example
const dbMatch = html.match(/<script type="application\/json" id="speciesDatabase">([\s\S]*?)<\/script>/);
if (dbMatch) {
    const db = JSON.parse(dbMatch[1]);
    console.log('--- IGFA DB EXAMPLE ---');
    console.log(db[0].name, db[0].igfa);
}
