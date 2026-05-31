const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const startStr = '<div id="analyticsModal"';
const startIdx = html.indexOf(startStr);

if (startIdx !== -1) {
    const nextModalIdx = html.indexOf('<div id="handbookModal"', startIdx);
    if (nextModalIdx !== -1) {
        let newModal = `
    <div id="analyticsModal" class="fixed inset-0 z-50 items-center justify-center hidden modal">
        <div class="modal-content p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-4xl mx-auto max-h-[90vh] overflow-y-auto">
            <div class="flex justify-between items-center mb-6 border-b border-[var(--glass-border)] pb-4">
                <h2 class="text-3xl font-bold text-white">Hatch Charts & Analytics</h2>
                <button id="closeAnalyticsModal" class="text-3xl font-bold hover:text-red-500 text-white">&times;</button>
            </div>
            
            <div class="flex gap-4 mb-4 border-b border-[var(--glass-border)] pb-2" id="analyticsTabs">
                <button id="tabActivity" class="px-4 py-2 text-[var(--neon-green)] font-bold border-b-2 border-[var(--neon-green)]">Time of Day Activity</button>
                <button id="tabHatch" class="px-4 py-2 text-gray-400 font-bold hover:text-white">FOSAF Hatch Charts</button>
            </div>

            <div id="analytics-content" class="text-white mt-4">
                <!-- Time of Day Chart -->
                <div id="activityGraphContainer" class="chart-container block">
                    <h3 class="text-xl font-semibold mb-4 text-white">Optimal Feeding Windows</h3>
                    <div class="relative h-64 w-full bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-lg p-2">
                        <canvas id="timeOfDayChart"></canvas>
                    </div>
                    <p class="text-sm text-gray-300 mt-4 text-center">Data modeled from species metabolic rhythms and FOSAF feeding guidelines.</p>
                </div>

                <!-- Hatch Charts -->
                <div id="destHatchContainer" class="chart-container hidden">
                    <div class="flex flex-col md:flex-row justify-between items-center mb-4">
                        <h3 class="text-xl font-semibold text-white">Seasonal Insect Activity</h3>
                        <select id="hatchDestinationSelect" class="p-2 rounded bg-gray-800 text-white border border-gray-600">
                            <option value="Dullstroom Dams">Dullstroom Dams</option>
                            <option value="Drakensberg Streams">Drakensberg Streams</option>
                            <option value="Vaal River">Vaal River</option>
                            <option value="Western Cape Streams">Western Cape Streams</option>
                        </select>
                    </div>
                    <div id="standaloneHatchRender" class="w-full p-4 rounded border border-[var(--glass-border)]" style="background: rgba(0,0,0,0.3);">
                        <!-- Chart injected here by JS -->
                    </div>
                </div>
            </div>
        </div>
    </div>

    `;
        html = html.substring(0, startIdx) + newModal + html.substring(nextModalIdx);
        fs.writeFileSync('index.html', html, 'utf8');
        console.log("Analytics Modal Replaced successfully!");
    } else {
        console.log("Could not find next modal.");
    }
} else {
    console.log("Could not find analyticsModal.");
}
