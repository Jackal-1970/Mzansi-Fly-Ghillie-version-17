const fs = require('fs');

const htmlPath = 'index.html';
let html = fs.readFileSync(htmlPath, 'utf8');

// Regex to capture the exact script block including tags
const scriptRegex = /(<script type="application\/json" id="speciesDatabase">\s*)([\s\S]*?)(\s*<\/script>)/;
const match = html.match(scriptRegex);

if (match) {
    const preTag = match[1];
    const jsonStr = match[2];
    const postTag = match[3];

    let data = JSON.parse(jsonStr);

    let updatedCount = 0;

    data.forEach(species => {
        // 1. Calibrate Trout
        if (species.name.includes('Trout')) {
            species.temp.stress = 20; // Lowered from 21
            updatedCount++;
        }
        
        // 2. Calibrate Yellowfish
        if (species.name.includes('Yellowfish')) {
            species.temp.optimal = [16, 24]; // Tightened from [16,26] or [18,26]
            species.temp.slow = 13; // Lowered from 15 to account for rapid feeding
            updatedCount++;
        }
    });

    // Format JSON carefully
    const newJsonStr = JSON.stringify(data, null, 4);
    
    // Replace in original HTML
    const newHtml = html.replace(scriptRegex, preTag + newJsonStr + postTag);
    
    fs.writeFileSync(htmlPath, newHtml, 'utf8');
    console.log(`Successfully calibrated ${updatedCount} species in the database.`);
} else {
    console.error('Failed to find species database in HTML.');
}
