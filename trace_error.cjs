const fs = require('fs');
const js = fs.readFileSync('src/main.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');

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
global.console.error = (msg, e) => { console.log("CAUGHT ERROR:", msg, e); };

try {
    eval(js);
    loadAndParseDB();
    
    // Set some valid inputs so validation passes
    document.getElementById('targetSpecies').value = 'Brown Trout';
    document.getElementById('saDestination').value = 'Dullstroom, Mpumalanga';
    
    // Find the generate button click handler
    // It's attached via event listener, but the function is handleGenerateClick
    handleGenerateClick();
    
} catch (e) {
    console.error("Test failed unhandled:", e);
}
