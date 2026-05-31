const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Inject Target Month
const targetMonthHTML = `
                                    <div class="input-group">
                                        <label for="targetMonth" class="block text-sm font-semibold mb-2">Target Planning Month (Long-Term):</label>
                                        <select id="targetMonth" class="w-full p-2.5 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[var(--border-color)] text-white">
                                            <option value="">-- Now (Current Season) --</option>
                                            <option value="1">January</option><option value="2">February</option><option value="3">March</option>
                                            <option value="4">April</option><option value="5">May</option><option value="6">June</option>
                                            <option value="7">July</option><option value="8">August</option><option value="9">September</option>
                                            <option value="10">October</option><option value="11">November</option><option value="12">December</option>
                                        </select>
                                    </div>`;
html = html.replace('<!-- Insert dynamic species checklist via JS here -->', '<!-- Insert dynamic species checklist via JS here -->\n' + targetMonthHTML);

// 2. Inject Lane Strength
const laneStrengthHTML = `
                                    <div class="input-group">
                                        <label for="laneStrength" class="block text-sm font-semibold mb-2">Wind/Current Lane Strength: <span id="laneStrengthValue">Moderate</span></label>
                                        <input type="range" id="laneStrength" min="0" max="10" value="5" class="w-full">
                                    </div>`;
html = html.replace('<div class="input-group"><label for="waterClarity"', laneStrengthHTML + '\n                                    <div class="input-group"><label for="waterClarity"');

// 3. Inject Novice Fish ID Modal & Output Elements
const fishIdModalHTML = `
    <!-- Fish ID Modal -->
    <div id="fishIdModal" class="hidden fixed inset-0 z-50 items-center justify-center modal">
        <div class="modal-content p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-md mx-auto relative overflow-hidden">
            <button onclick="document.getElementById('fishIdModal').classList.add('hidden')" class="absolute top-4 right-4 text-gray-400 hover:text-white">✕</button>
            <h2 class="text-2xl font-bold text-white mb-6">Novice Fish ID Tool</h2>
            <div class="text-slate-300 mb-6 space-y-4">
                <p>Upload a photo of your catch. The AI will cross-reference morphology, lateral line patterns, and fin structure to identify the species.</p>
                <div class="border-2 border-dashed border-[var(--border-color)] rounded-xl p-8 text-center bg-[rgba(255,255,255,0.02)] cursor-pointer hover:bg-[rgba(255,255,255,0.05)] transition-colors">
                    <span class="text-4xl mb-4 block">📸</span>
                    <span class="font-semibold">Tap to Upload Image</span>
                </div>
            </div>
            <button class="w-full bg-[var(--neon-green)] text-black font-bold py-3 rounded-lg hover:bg-[#00e673] transition-colors" onclick="alert('AI Image Processing Module is disconnected in this environment.')">Identify Species</button>
        </div>
    </div>`;

const outputCardsHTML = `
                        <!-- Initial Intelligence Card -->
                        <div id="initialIntelligenceCard" class="glass-panel p-6 rounded-2xl mb-8 hidden">
                            <h3 class="text-xl font-bold text-[var(--neon-green)] mb-3 flex items-center gap-2"><span>📡</span> Proactive Field Intelligence</h3>
                            <div id="output-initial-intelligence" class="text-slate-300 leading-relaxed text-sm"></div>
                        </div>

                        <!-- Long Term Planning Card -->
                        <div id="planningOutputCard" class="glass-panel p-6 rounded-2xl mb-8 hidden">
                            <h3 class="text-xl font-bold text-sky-400 mb-3 flex items-center gap-2"><span>📅</span> Long-Term Seasonal Outlook</h3>
                            <div id="output-planning" class="text-slate-300 leading-relaxed text-sm"></div>
                        </div>`;

const igfaSectionHTML = `
                                <div id="igfa-section" class="mt-6 pt-6 border-t border-[var(--border-color)] hidden">
                                    <h4 class="font-bold text-sky-400 mb-2">⚖️ IGFA Compliant Gear (C&R)</h4>
                                    <div id="output-igfa" class="text-sm text-slate-300"></div>
                                </div>`;

html = html.replace('<!-- End Why Modal -->', '<!-- End Why Modal -->\n' + fishIdModalHTML);
html = html.replace('<div id="outputCard" class="hidden">', '<div id="outputCard" class="hidden">\n' + outputCardsHTML);
html = html.replace('<!-- RENDER GEAR HERE -->', '<!-- RENDER GEAR HERE -->\n' + igfaSectionHTML);

// 4. Inject Fish ID Button in Header
html = html.replace('</header>', `
        <button onclick="document.getElementById('fishIdModal').classList.remove('hidden')" class="bg-gray-800 border border-gray-600 hover:bg-gray-700 text-xs font-bold py-1.5 px-3 rounded-full transition-colors flex items-center gap-2">
            <span>🔍</span> Fish ID
        </button>
    </header>`);

fs.writeFileSync('index.html', html, 'utf8');
console.log("SUCCESS: Pro Edition UI Elements injected into index.html.");
