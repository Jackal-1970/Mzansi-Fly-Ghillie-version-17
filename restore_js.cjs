const fs = require('fs');

let js = fs.readFileSync('src/main.js', 'utf8');

const targetStr = `            getElem('analyticsButton')?.addEventListener('click', showAnalytics);
            getElem('whyButton')?.addEventListener('click', () => {`;

const missingBlock = `
            getElem('whyButton')?.addEventListener('click', () => {
                const content = getElem('whyContent');
                content.innerHTML = \`<ul>\${appState.lastOutlookInsights.map(item => \`<li>\${item.replace(/\\*\\*(.*?)\\*\\*/g, '<strong class="text-sky-600">$1</strong>')}</li>\`).join('')}</ul>\`;
                getElem('whyModal')?.classList.add('flex');
                getElem('whyModal')?.classList.remove('hidden');
            });
            
            // Data Persistence Listeners (Save/Load/Clear)
            getElem('saveSessionButton')?.addEventListener('click', () => {
                db.sessions.put({ ...getInputs(), id: 'currentUserSession' }).then(() => {
                    const modal = document.createElement('div');
                    modal.className = 'fixed inset-0 z-50 flex items-center justify-center modal';
                    modal.innerHTML = \`<div class="modal-content p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-sm mx-auto"><h3 class="text-2xl font-bold mb-4">Session Saved</h3><p class="text-slate-700 mb-6">Your current fishing session inputs have been saved locally.</p><button onclick="this.closest('.modal').remove()" class="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-lg">OK</button></div>\`;
                    document.body.appendChild(modal);
                });
            });
            getElem('loadSessionButton')?.addEventListener('click', () => {
                db.sessions.get('currentUserSession').then(sessionData => {
                    if (sessionData) {
                        Object.keys(sessionData).forEach(id => { const elem = getElem(id); if (elem && sessionData[id] !== null) elem.value = sessionData[id]; });
                        const speciesButton = document.querySelector(\`.species-button[data-species-name="\${sessionData.targetSpecies}"]\`);
                        if(speciesButton) {
                            document.querySelectorAll('.species-button').forEach(btn => btn.classList.remove('active'));`;

if (js.includes("getElem('analyticsButton')?.addEventListener('click', showAnalytics);")) {
    js = js.replace(
        `            getElem('analyticsButton')?.addEventListener('click', showAnalytics);\n            getElem('whyButton')?.addEventListener('click', () => {\n                             speciesButton.classList.add('active');`,
        `            getElem('analyticsButton')?.addEventListener('click', showAnalytics);\n${missingBlock}\n                             speciesButton.classList.add('active');`
    );
    fs.writeFileSync('src/main.js', js, 'utf8');
    console.log("Restored missing code.");
}
