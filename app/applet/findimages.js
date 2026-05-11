const fs = require('fs');
const path = require('path');
function walk(d) {
  let r = [];
  try {
    fs.readdirSync(d).forEach(f => {
      f = path.join(d, f);
      if (f.includes('node_modules') || f.includes('.next')) return;
      if (fs.statSync(f).isDirectory()) r = r.concat(walk(f));
      else if (f.endsWith('.jpg') || f.endsWith('.png') || f.endsWith('.jpeg')) r.push(f);
    });
  } catch (e) {}
  return r;
}
console.log(walk('/app').join('\n'));
console.log('--- root ---');
console.log(walk('/').join('\n'));
