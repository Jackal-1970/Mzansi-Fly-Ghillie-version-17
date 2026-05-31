const fs = require('fs');
const css = `
/* Daily Activity Bar */
.daily-activity-bar { display: flex; height: 8px; border-radius: 4px; overflow: hidden; background: rgba(255,255,255,0.05); }
.activity-segment { height: 100%; transition: width 0.5s ease; }
.activity-peak { background-color: var(--neon-green); box-shadow: 0 0 8px var(--neon-green); }
.activity-trough { background-color: rgba(255,255,255,0.1); }
`;
fs.appendFileSync('src/style.css', css, 'utf8');
console.log('CSS appended.');
