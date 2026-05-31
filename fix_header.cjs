const fs = require('fs');

const original = fs.readFileSync('../Mazansi 17.4.html', 'utf8');

let beforeStyle = original.substring(0, original.indexOf('<style>'));
let afterStyle = original.substring(original.indexOf('</style>') + 8, original.indexOf('</head>'));

let head = beforeStyle + `
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Inter:wght@400;500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/src/style.css">
` + afterStyle;

let bodyStartIdx = original.indexOf('<body');
let scriptStartIdx = original.indexOf('<script>\n        // === DATA STRUCTURES ===');
if (scriptStartIdx === -1) {
    scriptStartIdx = original.indexOf('<script>\n        const db = new Dexie');
    if (scriptStartIdx === -1) {
        scriptStartIdx = original.lastIndexOf('<script>'); 
    }
}

let body = original.substring(bodyStartIdx, scriptStartIdx);

// Convert layout to a clean, centered, single column
body = body.replace('<body class="text-slate-800">', '<body class="text-slate-800 selection:bg-[var(--neon-green)] selection:text-black antialiased">');

body = body.replace(
    '<div id="app-container" class="max-w-7xl mx-auto p-4 md:p-8">',
    '<div id="app-container" class="max-w-3xl mx-auto p-4 md:p-8 min-h-screen">'
);

// Remove grid classes causing overlap
body = body.replace('<main class="grid grid-cols-1 lg:grid-cols-5 gap-8">', '<main class="flex flex-col gap-8">');
body = body.replace('<div class="lg:col-span-2 space-y-6">', '<div class="space-y-6">');
body = body.replace('<div id="output-section" class="lg:col-span-3 space-y-6">', '<div id="output-section" class="space-y-6">');

// Fix species container grid
body = body.replace(
    '<div id="speciesChecklistContainer" class="max-h-64 overflow-y-auto p-2 border border-[var(--border-color)] rounded-lg grid grid-cols-2 gap-2">',
    '<div id="speciesChecklistContainer" class="max-h-64 overflow-y-auto p-2 border border-[var(--border-color)] rounded-lg flex flex-col gap-2">'
);

// Fix the header using robust Regex to avoid newline matching issues
// 1. Insert image
body = body.replace(
    /<header class="text-center mb-8 relative">\s*<div>/,
    `<header class="text-center mb-8 relative">\n             <div class="mb-6 flex justify-center">\n                 <img src="/fly-banner.png" alt="Premium Fly Patterns" class="w-full max-w-sm rounded-[1.5rem] shadow-2xl border border-[var(--glass-border)] opacity-90 hover:opacity-100 transition-opacity object-cover h-48">\n             </div>\n             <div>`
);

// 2. Remove v17.7 from h1
body = body.replace(
    /<h1[^>]*>[\s\S]*?<\/h1>/,
    `<h1 class="text-4xl md:text-5xl font-bold text-black relative z-10" style="color: var(--text-primary);">Mzansi Fly Ghillie</h1>`
);


const finalHtml = head + '</head>\n' + body + '    <script type="module" src="/src/main.js"></script>\n</body>\n</html>';

fs.writeFileSync('index.html', finalHtml);
console.log('UI rebuilt, image inserted, v17.7 removed.');
