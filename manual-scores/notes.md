`node manual-scores/score.js` prints a saved run. To compare the two sample attempts, pass
`manual-scores/sample.json manual-scores/second-try.json` after the command.

Words per minute uses five characters per word. Positional accuracy compares characters at the same index,
so missing a character can make the following positions look wrong.
