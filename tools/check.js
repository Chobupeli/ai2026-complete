const fs = require('fs');
const path = require('path');
const cp = require('child_process');

let count = 0;

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.git') {
      continue;
    }

    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else if (fullPath.endsWith('.js')) {
      cp.execFileSync(process.execPath, ['--check', fullPath]);
      count++;
    }
  }
}

walk('.');
console.log('Syntax OK:', count, 'JavaScript files');