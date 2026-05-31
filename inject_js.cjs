const fs = require('fs');
let js = fs.readFileSync('src/main.js', 'utf8');

// 1. Add inputs to getInputs()
js = js.replace(
    "inputs.fishingPressure = parseInt(getElem('fishingPressure')?.value, 10);",
    "inputs.fishingPressure = parseInt(getElem('fishingPressure')?.value, 10);\n            inputs.laneStrength = parseInt(getElem('laneStrength')?.value || 5, 10);\n            inputs.targetMonth = getElem('targetMonth')?.value;"
);

// 2. Add slider event listener for laneStrength
js = js.replace(
    "['waterClarity', 'fishingPressure']",
    "['waterClarity', 'fishingPressure', 'laneStrength']"
);
js = js.replace(
    "const pressureText = ['None', 'Very Low', 'Low', 'Light', 'Moderate', 'High', 'Very High', 'Extreme', 'Overfished', 'Barren', 'Collapsed'][pressureValue] || 'Moderate';\n            getElem('fishingPressureValue').textContent = pressureText;",
    "const pressureText = ['None', 'Very Low', 'Low', 'Light', 'Moderate', 'High', 'Very High', 'Extreme', 'Overfished', 'Barren', 'Collapsed'][pressureValue] || 'Moderate';\n            getElem('fishingPressureValue').textContent = pressureText;\n            const laneValue = getElem('laneStrength')?.value;\n            getElem('laneStrengthValue').textContent = ['Dead Calm', 'Very Weak', 'Weak', 'Light Breeze/Drift', 'Moderate Drift', 'Strong Lane', 'Heavy Current', 'Ripping', 'Gale Force', 'Unfishable', 'Dangerous'][laneValue] || 'Moderate Drift';"
);

// 3. Render IGFA Gear
const igfaRenderStr = `
            // IGFA Gear Render
            const igfaSection = getElem('igfa-section');
            if (speciesData[inputs.targetSpecies] && speciesData[inputs.targetSpecies].igfa) {
                const igfa = speciesData[inputs.targetSpecies].igfa;
                getElem('output-igfa').innerHTML = renderHTML(\`- **Rod:** \${igfa.rod}\\n- **Tippet Strength:** \${igfa.tippet}\\n- **Rules:** \${igfa.rules}\`);
                igfaSection.classList.remove('hidden');
            } else {
                igfaSection.classList.add('hidden');
            }
`;
js = js.replace(
    "getElem('output-technique').innerHTML = renderHTML(strategy.technique);",
    "getElem('output-technique').innerHTML = renderHTML(strategy.technique);\n" + igfaRenderStr
);

// 4. Implement Long-Term Planning Engine Override
const planningEngineStr = `
        function generateStrategy(inputs) {
            // PRO EDITION: Long Term Planning Override
            if (inputs.targetMonth) {
                return generateLongTermPlan(inputs);
            }
`;
js = js.replace('function generateStrategy(inputs) {', planningEngineStr);

const generateLongTermStr = `
        function generateLongTermPlan(inputs) {
            const speciesInfo = speciesDB[inputs.targetSpecies];
            const monthNames = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
            const targetMonthName = monthNames[parseInt(inputs.targetMonth, 10)];
            
            let planHTML = \`<p><strong>Seasonal Outlook for \${inputs.targetSpecies} in \${inputs.saDestination} during \${targetMonthName}:</strong></p><br>\`;
            
            // Basic seasonal assessment
            const seasonMap = {1:'Summer', 2:'Summer', 3:'Autumn', 4:'Autumn', 5:'Autumn', 6:'Winter', 7:'Winter', 8:'Winter', 9:'Spring', 10:'Spring', 11:'Spring', 12:'Summer'};
            const targetSeason = seasonMap[inputs.targetMonth];
            
            if (speciesInfo.seasonal_activity && speciesInfo.seasonal_activity[targetSeason]) {
                const activityLevel = speciesInfo.seasonal_activity[targetSeason];
                planHTML += \`<p>Historical activity level during \${targetSeason} is generally <strong>\${activityLevel}</strong>.</p>\`;
            } else {
                planHTML += \`<p>Historical activity data indicates this is a transitional period.</p>\`;
            }
            
            planHTML += \`<br><p><em>Recommendation:</em> Check hatch charts for \${targetSeason} to prepare your fly boxes in advance.</p>\`;
            
            return {
                isLongTerm: true,
                planningHTML: planHTML
            };
        }
`;
js += '\n' + generateLongTermStr;

// 5. Update displayStrategy to handle Long Term plans
const displayStrategyOverride = `
        function displayStrategy(strategy, inputs) {
            if (strategy.isLongTerm) {
                getElem('planningOutputCard').classList.remove('hidden');
                getElem('planningOutputCard').classList.add('block');
                getElem('output-planning').innerHTML = strategy.planningHTML;
                
                // Hide standard tactical output
                getElem('strategy-rating').parentNode.classList.add('hidden');
                getElem('output-analysis').parentNode.classList.add('hidden');
                getElem('output-location').parentNode.classList.add('hidden');
                getElem('output-gear').parentNode.classList.add('hidden');
                getElem('output-technique').parentNode.classList.add('hidden');
                getElem('igfa-section').classList.add('hidden');
                getElem('output-intelligence').parentNode.classList.add('hidden');
                return;
            }
            
            // Re-show standard tactical output
            getElem('planningOutputCard').classList.add('hidden');
            getElem('planningOutputCard').classList.remove('block');
            getElem('strategy-rating').parentNode.classList.remove('hidden');
            getElem('output-analysis').parentNode.classList.remove('hidden');
            getElem('output-location').parentNode.classList.remove('hidden');
            getElem('output-gear').parentNode.classList.remove('hidden');
            getElem('output-technique').parentNode.classList.remove('hidden');
            getElem('output-intelligence').parentNode.classList.remove('hidden');
`;
js = js.replace('function displayStrategy(strategy, inputs) {', displayStrategyOverride);

fs.writeFileSync('src/main.js', js, 'utf8');
console.log("SUCCESS: Pro Edition logic injected into main.js.");
