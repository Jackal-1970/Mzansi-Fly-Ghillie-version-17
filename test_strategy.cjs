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
global.Chart = class { constructor() {} destroy() {} };

try {
    eval(js);
    console.log("main.js evaluated successfully in mock DOM.");
    
    if (typeof loadAndParseDB === 'function') {
        const loaded = loadAndParseDB();
        console.log("loadAndParseDB returned:", loaded);
    }
    
    if (typeof generateStrategy === 'function') {
        const testInputs = {
            targetSpecies: 'Brown Trout',
            saDestination: 'Dullstroom, Mpumalanga',
            season: 'Spring',
            timeOfDay: 'Dawn',
            weatherConditions: 'Overcast',
            pressureTrend: 'Falling',
            waterTemperature: 15,
            waterClarity: 8,
            fishingPressure: 3,
            foodSource: 'Mayflies',
            riverWaterLevel: 'Normal',
            tidalPhase: 'Neap',
            tidalCurrent: 'Moving'
        };
        
        const strategy = generateStrategy(testInputs);
        if (strategy && strategy.score) {
            console.log("SUCCESS: generateStrategy executed perfectly.");
            console.log("Generated Score:", strategy.score);
        } else {
            console.log("WARNING: generateStrategy returned invalid object.");
        }
    }
} catch (e) {
    console.error("Test failed:", e);
}
