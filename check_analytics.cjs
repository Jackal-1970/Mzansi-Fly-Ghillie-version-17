const fs = require('fs');

const original = fs.readFileSync('../Mazansi 17.4.html', 'utf8');
const originalAnalytics = original.match(/<div id="analyticsModal"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/);
if (originalAnalytics) console.log("ORIGINAL ANALYTICS MODAL EXISTS");

const current = fs.readFileSync('index.html', 'utf8');
const currentAnalytics = current.match(/<div id="analyticsModal"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/);
if (currentAnalytics) {
    console.log("CURRENT ANALYTICS MODAL:");
    console.log(currentAnalytics[0].substring(0, 500));
} else {
    console.log("CURRENT ANALYTICS MODAL MISSING");
}
