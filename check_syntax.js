const fs = require('fs');
const vm = require('vm');
for (const file of ['regulatory.js', 'emergingTrends.js', 'globalMatrix.js']) {
  try {
    const ctx = {};
    vm.createContext(ctx);
    vm.runInContext(fs.readFileSync('data/' + file, 'utf8'), ctx, { filename: file });
    console.log(file + ': OK');
  } catch (e) {
    console.log(file + ': ERROR - ' + e.message);
    const lines = fs.readFileSync('data/' + file, 'utf8').split('\n');
    for (let i = Math.max(0, lines.length - 5); i < lines.length; i++) {
      console.log((i+1) + ': ' + lines[i].substring(0, 120));
    }
  }
}
