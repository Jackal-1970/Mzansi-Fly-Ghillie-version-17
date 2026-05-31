const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/<script type="application\/json" id="speciesDatabase">([\s\S]*?)<\/script>/);

if (match) {
    const data = JSON.parse(match[1]);
    const speciesToCheck = ['Brown Trout', 'Rainbow Trout', 'Largemouth Yellowfish', 'Smallmouth Yellowfish', 'Tigerfish'];
    
    speciesToCheck.forEach(name => {
        const species = data.find(s => s.name === name);
        if (species) {
            console.log(`\n--- ${species.name} ---`);
            console.log('Temp Stats:', JSON.stringify(species.temp));
            console.log('Flies:', JSON.stringify(species.flies));
            console.log('Habitat:', JSON.stringify(species.habitat_locators));
        } else {
            console.log(`\n--- ${name} --- NOT FOUND`);
        }
    });
}
