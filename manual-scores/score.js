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

function exactCharacters(entry) {
  let matches = 0;
  for (let index = 0; index < entry.typed.length; index += 1) {
    if (entry.typed[index] === entry.target[index]) matches += 1;
  }
  return matches;
}

const entry = read(files[0]);
console.log(grossWpm(entry).toFixed(1) + ' WPM');
console.log(exactCharacters(entry) + ' matching character positions');
