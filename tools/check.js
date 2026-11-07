const fs = require('fs'),
  path = require('path'),
  cp = require('child_process');
let n = 0;

function walk(d) {
  for (const f of fs.readdirSync(d, {
      withFileTypes: true
    })) {
    if (['node_modules', '.git'].includes(f.name)) continue;
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (p.endsWith('.js')) {
      cp.execFileSync(process.execPath, ['--check', p]);
      n++;
    }
  }
}
walk('.');
console.log('Syntax OK:', n, 'JavaScript files');
