const fs = require('fs');
const path = require('path');

// The joke: apologising for treating a one-letter "k" like a three-paragraph essay.
const text =
  'Sorry for the k - I read all three paragraphs, felt every word deeply, ' +
  'and my brain filed it under acknowledged, overwhelmed, will overthink at 2am.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n');
