const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const { JSDOM } = require('jsdom');
const dom = new JSDOM(html);
const document = dom.window.document;

function test() {
    const getElem = id => document.getElementById(id);
    
    console.log("strategy-rating:", !!getElem('strategy-rating'));
    getElem('strategy-rating').parentNode.classList.remove('hidden');
    
    console.log("output-analysis:", !!getElem('output-analysis'));
    getElem('output-analysis').parentNode.classList.remove('hidden');
    
    console.log("output-location:", !!getElem('output-location'));
    getElem('output-location').parentNode.classList.remove('hidden');
    
    console.log("output-gear:", !!getElem('output-gear'));
    getElem('output-gear').parentNode.classList.remove('hidden');
    
    console.log("output-technique:", !!getElem('output-technique'));
    getElem('output-technique').parentNode.classList.remove('hidden');
    
    console.log("output-intelligence:", !!getElem('output-intelligence'));
    getElem('output-intelligence').parentNode.classList.remove('hidden');
    
    console.log("igfa-section:", !!getElem('igfa-section'));
    getElem('igfa-section').classList.add('hidden');
    
    console.log("planningOutputCard:", !!getElem('planningOutputCard'));
    getElem('planningOutputCard').classList.remove('hidden');
    
    ['output-analysis', 'output-location', 'output-gear', 'output-technique', 'output-intelligence'].forEach(id => {
        console.log(`Checking classList.remove for ${id}...`);
        getElem(id).classList.remove('placeholder-text');
    });
}

try {
    test();
    console.log("All DOM accesses passed!");
} catch(e) {
    console.log("ERROR:", e);
}
