const fs = require('fs');
const original = fs.readFileSync('../Mazansi 17.4.html', 'utf8');

// 1. Extract Head (up to </head>)
let headMatch = original.match(/([\s\S]*?)<\/head>/);
let head = headMatch ? headMatch[1] : '';

// Remove old <style> block from head
head = head.replace(/<style>[\s\S]*?<\/style>/, '');

// Inject Tailwind config and new fonts
head += `
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Inter:wght@400;500;700&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        heading: ['Outfit', 'sans-serif'],
                    },
                    colors: {
                        glass: 'rgba(20, 25, 22, 0.7)',
                        glassBorder: 'rgba(255, 255, 255, 0.1)',
                        neon: '#00ffa3',
                    }
                }
            }
        }
    </script>
    <link rel="stylesheet" href="/src/style.css">
`;

// 2. Extract Body content BEFORE the main <script> tag
// The main script starts with `// === DATA STRUCTURES ===` or similar. Let's find the script block that contains `const db = new Dexie`... no wait, Dexie is in head.
// The main script starts at `<script>\n        // === DATA STRUCTURES ===`
let bodyMatch = original.match(/<body[\s\S]*?(?=<script>\s*\/\/\s*===\s*DATA STRUCTURES)/);
let body = bodyMatch ? bodyMatch[0] : '';

if (!body) {
    // Fallback if regex fails
    body = original.match(/<body[\s\S]*?(?=<script>[\s\n]*const fishSpecies)/)[0];
}

// 3. Assemble
const finalHtml = head + '</head>\n' + body + '    <script type="module" src="/src/main.js"></script>\n</body>\n</html>';

fs.writeFileSync('index.html', finalHtml);
console.log('Restored index.html successfully!');
