const fs = require('fs');

const original = fs.readFileSync('../Mazansi 17.4.html', 'utf8');

// Get everything up to </style>
let beforeStyle = original.substring(0, original.indexOf('<style>'));
// Get everything from </style> to </head>
let afterStyle = original.substring(original.indexOf('</style>') + 8, original.indexOf('</head>'));

let head = beforeStyle + `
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
` + afterStyle;

// Get the body start
let bodyStartIdx = original.indexOf('<body');
let scriptStartIdx = original.indexOf('<script>\n        // === DATA STRUCTURES ===');
if (scriptStartIdx === -1) {
    scriptStartIdx = original.indexOf('<script>\n        const db = new Dexie');
    if (scriptStartIdx === -1) {
        scriptStartIdx = original.lastIndexOf('<script>'); // fallback to last script block
    }
}

let body = original.substring(bodyStartIdx, scriptStartIdx);

// Modify body for mobile wrapper
body = body.replace('<body class="text-slate-800">', '<body class="text-slate-800 selection:bg-neon selection:text-black">');
body = body.replace(
    '<div id="app-container" class="max-w-7xl mx-auto p-4 md:p-8">',
    `<!-- Mobile App Simulator Wrapper for Desktop -->
    <div class="min-h-screen flex items-center justify-center py-0 md:py-8">
        <div id="app-container" class="w-full max-w-md mx-auto p-4 md:p-6 min-h-screen md:min-h-[850px] relative md:rounded-[2.5rem] md:shadow-[0_0_50px_rgba(0,255,163,0.15)] md:border-[8px] md:border-[#1a1a1a] overflow-hidden bg-transparent">`
);

// Append closing tags
body += `
        </div>
    </div>
`;

const finalHtml = head + '</head>\n' + body + '    <script type="module" src="/src/main.js"></script>\n</body>\n</html>';

fs.writeFileSync('index.html', finalHtml);
console.log('Rebuilt index.html successfully!');
