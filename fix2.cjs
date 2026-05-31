const fs = require('fs');
const original = fs.readFileSync('../Mazansi 17.4.html', 'utf8');

const startMarker = '<!-- AI Feature: Image Analysis -->';
const endMarker = '<!-- Settings Modal (API Key Input) -->';

const extracted = original.substring(original.indexOf(startMarker), original.indexOf(endMarker));

let indexHtml = fs.readFileSync('index.html', 'utf8');

// Ensure we don't duplicate markers if they exist in some broken way
let insertPos = indexHtml.indexOf('<div class="strategy-card p-6 rounded-xl">\n            </div>\n        </main>');
if (insertPos === -1) {
    insertPos = indexHtml.indexOf('            </div>\n        </main>');
}

// Find where to splice it in safely:
// Currently index.html has:
// 150:                 <div class="strategy-card p-6 rounded-xl">
// 151:             </div>
// 152:         </main>
// 153:     </div>
// 154: 
// 155:     <!-- Settings Modal (API Key Input) -->

// We should replace everything from `<div class="strategy-card p-6 rounded-xl">` (at line 150) up to `    <!-- Settings Modal (API Key Input) -->`
// Wait, the start of the missing block in original IS `<!-- AI Feature: Image Analysis -->`. 
// Let's replace the broken region.

const brokenStartRegex = /<div class="strategy-card p-6 rounded-xl">\s*<\/div>\s*<\/main>\s*<\/div>\s*<!-- Settings Modal/m;

const newContent = extracted + '\n    <!-- Settings Modal';

indexHtml = indexHtml.replace(brokenStartRegex, newContent);

fs.writeFileSync('index.html', indexHtml);
console.log('Restored');
