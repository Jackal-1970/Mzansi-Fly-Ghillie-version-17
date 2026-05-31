const fs = require('fs');

let js = fs.readFileSync('src/main.js', 'utf8');

const anchor = "getElem('generateReportButton')?.addEventListener('click', generatePDFReport);";
const listeners = `
            getElem('tabActivity')?.addEventListener('click', () => {
                getElem('tabActivity').classList.add('text-[var(--neon-green)]', 'border-b-2', 'border-[var(--neon-green)]');
                getElem('tabActivity').classList.remove('text-gray-400', 'hover:text-white');
                getElem('tabHatch').classList.add('text-gray-400', 'hover:text-white');
                getElem('tabHatch').classList.remove('text-[var(--neon-green)]', 'border-b-2', 'border-[var(--neon-green)]');
                getElem('activityGraphContainer').classList.remove('hidden');
                getElem('activityGraphContainer').classList.add('block');
                getElem('destHatchContainer').classList.remove('block');
                getElem('destHatchContainer').classList.add('hidden');
            });

            getElem('tabHatch')?.addEventListener('click', () => {
                getElem('tabHatch').classList.add('text-[var(--neon-green)]', 'border-b-2', 'border-[var(--neon-green)]');
                getElem('tabHatch').classList.remove('text-gray-400', 'hover:text-white');
                getElem('tabActivity').classList.add('text-gray-400', 'hover:text-white');
                getElem('tabActivity').classList.remove('text-[var(--neon-green)]', 'border-b-2', 'border-[var(--neon-green)]');
                getElem('destHatchContainer').classList.remove('hidden');
                getElem('destHatchContainer').classList.add('block');
                getElem('activityGraphContainer').classList.remove('block');
                getElem('activityGraphContainer').classList.add('hidden');
            });

            getElem('hatchDestinationSelect')?.addEventListener('change', (e) => {
                renderStandaloneHatchChart(e.target.value);
            });
`;

if (js.includes(anchor) && !js.includes('tabActivity')) {
    js = js.replace(anchor, anchor + '\n' + listeners);
    fs.writeFileSync('src/main.js', js, 'utf8');
    console.log("Listeners added!");
} else {
    console.log("Could not find anchor or already added.");
}
