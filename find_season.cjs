const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
console.log('Has id="season"?', html.includes('id="season"'));
