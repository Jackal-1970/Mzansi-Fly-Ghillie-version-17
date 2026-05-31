const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/<script type="application\/json" id="speciesDatabase">([\s\S]*?)<\/script>/);
if (match) {
    const db = JSON.parse(match[1]);
    db.forEach(s => {
        if (s.pressure) console.log(s.name, s.pressure);
    });
}
