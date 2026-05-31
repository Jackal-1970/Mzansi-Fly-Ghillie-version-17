const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const hatchMatch = html.match(/<script type="application\/json" id="hatchDatabase">([\s\S]*?)<\/script>/);
const hatchDB = JSON.parse(hatchMatch[1]);

function displayVisualHatchChart(destination, season) {
    const hatchData = hatchDB[destination];
    if (!hatchData) return '';
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const seasonMonthsMap = { 'Spring': [8, 9, 10], 'Summer': [11, 0, 1], 'Autumn': [2, 3, 4], 'Winter': [5, 6, 7] };
    const seasonMonths = seasonMonthsMap[season];
    let html = `<div class="hatch-chart"><strong>Freshwater Insect Hatch Chart for ${destination}</strong><div class="hatch-row hatch-header"><div class="hatch-label"></div>`;
    months.forEach((month, i) => { html += `<div class="hatch-month ${seasonMonths.includes(i) ? 'season-highlight' : ''}">${month}</div>`; });
    html += `</div>`;
    Object.entries(hatchData).forEach(([insect, activity]) => {
        html += `<div class="hatch-row"><div class="hatch-label">${insect}</div>`;
        activity.forEach((level, i) => {
            const intensityClass = ['hatch-none', 'hatch-sparse', 'hatch-consistent', 'hatch-peak'][level];
            html += `<div class="hatch-cell ${intensityClass} ${seasonMonths.includes(i) ? 'season-highlight' : ''}"></div>`;
        });
        html += `</div>`;
    });
    return html + `</div>`;
}

console.log('Result for Dullstroom Dams in Spring:');
console.log(displayVisualHatchChart("Dullstroom Dams", "Spring"));
