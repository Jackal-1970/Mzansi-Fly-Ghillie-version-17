const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/<script type="application\/json" id="speciesDatabase">\s*(\[[\s\S]*?\])\s*<\/script>/);
if (match) {
    const data = JSON.parse(match[1]);
    console.log('Species count:', data.length);
    const names = data.map(s => s.name);
    console.log(names.join(', '));
} else {
    console.log('Database not found');
}
