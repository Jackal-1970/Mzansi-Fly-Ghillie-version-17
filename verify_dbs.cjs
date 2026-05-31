const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

['speciesDatabase', 'hatchDatabase', 'baitfishDatabase'].forEach(id => {
    const regex = new RegExp('<script type="application\\/json" id="' + id + '">([\\s\\S]*?)<\\/script>');
    const match = html.match(regex);
    if (match) {
        try {
            JSON.parse(match[1]);
            console.log(id + ' parsed successfully.');
        } catch (e) {
            console.log(id + ' FAILED: ' + e.message);
        }
    } else {
        console.log(id + ' not found.');
    }
});
