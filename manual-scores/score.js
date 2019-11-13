const fs = require('fs');
const path = require('path');
const files = process.argv.slice(2);
if (!files.length) files.push(path.join(__dirname, 'sample.json'));

function read(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}
function grossWpm(entry) {
      return entry.typed.length / 5 / (entry.seconds / 60);
    }

const result = grossWpm(read(files[0]));
console.log(result.toFixed(1) + ' WPM');
