const fs = require('fs');
if (!fs.readFileSync('README.md', 'utf8').includes('Safety guard completed.')) {
  throw new Error('missing safety guard line');
}
console.log('safety guard passed');
