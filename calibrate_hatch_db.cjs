const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const regex = /(<script type="application\/json" id="hatchDatabase">\s*)([\s\S]*?)(\s*<\/script>)/;
const match = html.match(regex);

if (match) {
    const pre = match[1];
    let data = JSON.parse(match[2]);
    const post = match[3];

    // FOSAF Calibrations
    // Months are 0=Jan, 1=Feb, 2=Mar, 3=Apr, 4=May, 5=Jun, 6=Jul, 7=Aug, 8=Sep, 9=Oct, 10=Nov, 11=Dec
    
    if (data["Drakensberg Streams"]) {
        // Mayflies: Peak Spring (8,9,10) and Autumn (2,3,4)
        data["Drakensberg Streams"]["Mayflies"] = [1, 1, 3, 3, 3, 1, 1, 1, 3, 3, 3, 1];
        // Terrestrials: Peak Late Summer/Autumn (0,1,2,3,4)
        data["Drakensberg Streams"]["Terrestrials"] = [3, 3, 3, 3, 2, 1, 1, 1, 1, 1, 2, 2];
    }
    
    if (data["Dullstroom Dams"]) {
        // Midges (Buzzers): Peak Winter (5,6,7) and Early Spring
        data["Dullstroom Dams"]["Midges"] = [1, 1, 2, 2, 2, 3, 3, 3, 2, 1, 1, 1];
        // Terrestrials
        data["Dullstroom Dams"]["Terrestrials"] = [3, 3, 3, 2, 1, 1, 1, 1, 1, 2, 2, 3];
    }

    if (data["Vaal River"]) {
        // Caddis: Peak Summer (11,0,1,2)
        data["Vaal River"]["Caddis"] = [3, 3, 2, 1, 1, 1, 1, 1, 2, 2, 3, 3];
    }

    const newJson = JSON.stringify(data, null, 4);
    html = html.replace(regex, pre + newJson + post);
    fs.writeFileSync('index.html', html, 'utf8');
    console.log("Hatch DB mathematically calibrated to FOSAF standards.");
} else {
    console.log("Failed to find hatchDatabase");
}
