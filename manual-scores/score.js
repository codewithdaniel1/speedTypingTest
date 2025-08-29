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

function score(entry) {
  if (typeof entry.target !== 'string' || typeof entry.typed !== 'string' ||
      !Number.isFinite(entry.seconds) || entry.seconds <= 0) {
    throw new Error('Provide target text, typed text and a positive duration');
  }
  return {
    wpm: grossWpm(entry),
    seconds: entry.seconds,
    accuracy: entry.typed.length ? exactCharacters(entry) / entry.typed.length : 0
  };
}

const summaries = [];
for (const file of files) {
  const result = score(read(file));
  summaries.push(result.wpm);
  const minutes = (result.seconds / 60).toFixed(2);
  console.log(path.basename(file), result.wpm.toFixed(1) + ' WPM',
              (result.accuracy * 100).toFixed(1) + '% positional accuracy', minutes + ' min');
}
if (summaries.length > 1) {
  console.log('Best gross rate:', Math.max(...summaries).toFixed(1) + ' WPM');
}
