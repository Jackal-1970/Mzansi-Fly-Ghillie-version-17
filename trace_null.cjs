const fs = require('fs');
let js = fs.readFileSync('src/main.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');

js = js.replace('if (!validateInputs()) return;', '');

// Add console.log before every getElem in that block
js = js.replace(
    "getElem('strategy-rating').parentNode.classList.remove('hidden');",
    `
    console.log("strategy-rating:", !!getElem('strategy-rating'));
    console.log("output-analysis:", !!getElem('output-analysis'));
    console.log("output-location:", !!getElem('output-location'));
    console.log("output-gear:", !!getElem('output-gear'));
    console.log("output-technique:", !!getElem('output-technique'));
    console.log("output-intelligence:", !!getElem('output-intelligence'));
    getElem('strategy-rating').parentNode.classList.remove('hidden');
    `
);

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
    
} catch (e) {
    console.error("Test failed unhandled:", e);
}
