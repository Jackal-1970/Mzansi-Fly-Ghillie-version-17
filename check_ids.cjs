const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idsToCheck = [
    'output-analysis', 
    'output-location', 
    'output-gear', 
    'output-technique', 
    'output-intelligence',
    'strategy-rating'
];

idsToCheck.forEach(id => {
    if (html.includes(`id="${id}"`) || html.includes(`id='${id}'`)) {
        console.log(`FOUND: ${id}`);
    } else {
        console.log(`MISSING: ${id}`);
    }
});
