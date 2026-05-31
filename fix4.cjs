const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Remove main grid
html = html.replace(
    '<main class="grid grid-cols-1 lg:grid-cols-5 gap-8">',
    '<main class="flex flex-col gap-8">'
);

// 2. Remove col-span from left panel
html = html.replace(
    '<div class="lg:col-span-2 space-y-6">',
    '<div class="space-y-6">'
);

// 3. Remove col-span from output section
html = html.replace(
    '<div id="output-section" class="lg:col-span-3 space-y-6">',
    '<div id="output-section" class="space-y-6">'
);

// 4. Fix species checklist grid
html = html.replace(
    '<div id="speciesChecklistContainer" class="max-h-64 overflow-y-auto p-2 border border-[var(--border-color)] rounded-lg grid grid-cols-2 gap-2">',
    '<div id="speciesChecklistContainer" class="max-h-64 overflow-y-auto p-2 border border-[var(--border-color)] rounded-lg flex flex-col gap-2">'
);

fs.writeFileSync('index.html', html);
console.log('Fixed overlapping columns');
