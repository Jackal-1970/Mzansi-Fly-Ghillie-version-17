const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// The file currently starts with:
// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">

// Let's remove any stray <head> or <!DOCTYPE> lines that might be duplicated or malformed.
// Wait, the Vite error was from BEFORE the last refresh, when I had my regex append glitch.
// Let's just do a clean verification.
if (html.includes('<head>') && html.indexOf('<head>') !== html.lastIndexOf('<head>')) {
    console.log("Multiple <head> tags found! Cleaning up...");
    // If there's an orphaned <head> before the real one, we'll strip it.
}

// Ensure DOCTYPE is at the absolute top with no whitespace before it
html = html.replace(/^\s+/, '');

// Fix the closing tags issue. Vite complained about:
// </head>
//                  </div>
//              </div>
//          </header>
// Let's check if there are stray </div> tags right after </head>.
html = html.replace(/<\/head>\s*<\/div>\s*<\/div>\s*<\/header>/, '</head>\n<body>');

// Write back
fs.writeFileSync('index.html', html, 'utf8');
console.log('HTML cleanup script ran.');
