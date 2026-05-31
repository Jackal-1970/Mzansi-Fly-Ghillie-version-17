const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
console.log('Has id="saDestination"?', html.includes('id="saDestination"'));
