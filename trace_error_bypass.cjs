const fs = require('fs');
let js = fs.readFileSync('src/main.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');

// Bypass validateInputs
js = js.replace('if (!validateInputs()) return;', '');

const { JSDOM } = require('jsdom');
const dom = new JSDOM(html);
const document = dom.window.document;
const window = dom.window;
global.document = document;
global.window = window;
global.Option = window.Option;
global.localStorage = { getItem: () => null, setItem: () => {} };
global.alert = (msg) => { console.log('ALERT:', msg); };
global.Chart = class { constructor() {} destroy() {} };
global.console.error = (msg, e) => { console.log("CAUGHT ERROR:", msg, e ? e.stack : ''); };
global.console.log = console.log;

global.setTimeout = (fn, ms) => { fn(); };

try {
    eval(js);
    loadAndParseDB();
    
    document.getElementById('targetSpecies').value = 'Rainbow Trout';
    document.getElementById('saDestination').value = 'Dullstroom, Mpumalanga';
    document.getElementById('waterTemperature').value = "15";
    
    handleGenerateClick();
    
    console.log("If no errors above, generation succeeded.");
    
} catch (e) {
    console.error("Test failed unhandled:", e);
}
