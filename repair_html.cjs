const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// The botched replace deleted clearAllDataButton and strategy-rating. Let's find exactly what's there now.
// It replaced everything from clearAllDataButton to strategy-rating with the output cards.

html = html.replace(
    /<button id="loadSessionButton"[\s\S]*?id="whyButton"/,
    `<button id="loadSessionButton" class="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg">Load</button>
                            <button id="clearAllDataButton" class="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg">Clear All Data</button>
                        </div>
                    </div>
                </div>
            </div>

            <div id="output-section" class="space-y-6">
                <!-- Initial Intelligence Card -->
                <div id="initialIntelligenceCard" class="glass-panel p-6 rounded-2xl mb-8 hidden">
                    <h3 class="text-xl font-bold text-[var(--neon-green)] mb-3 flex items-center gap-2"><span>📡</span> Proactive Field Intelligence</h3>
                    <div id="output-initial-intelligence" class="text-slate-300 leading-relaxed text-sm"></div>
                </div>

                <!-- Long Term Planning Card -->
                <div id="planningOutputCard" class="glass-panel p-6 rounded-2xl mb-8 hidden">
                    <h3 class="text-xl font-bold text-sky-400 mb-3 flex items-center gap-2"><span>📅</span> Long-Term Seasonal Outlook</h3>
                    <div id="output-planning" class="text-slate-300 leading-relaxed text-sm"></div>
                </div>
                
                <div class="strategy-card p-6 rounded-xl text-center">
                    <h2 id="strategy-title" class="text-3xl font-bold text-black">Strategy Briefing</h2>
                    <div id="strategy-generated-notification" class="text-center text-green-700 font-semibold hidden p-2">Strategy Generated. Scroll for details.</div>
                    <div id="strategy-metrics" class="mt-2 hidden">
                        <p class="text-2xl font-semibold" id="strategy-rating"></p>
                        <button id="whyButton"`
);

fs.writeFileSync('index.html', html, 'utf8');
console.log("SUCCESS: index.html repaired.");
