const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');

const [, , edition, input, destination] = process.argv;
assert(['candidate', 'rollback'].includes(edition), 'Choose candidate or rollback.');
assert(input && destination, 'Usage: node stage-pages.cjs candidate|rollback source directory');
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'runtime.manifest.json'), 'utf8'));
const entry = manifest[edition];
const source = fs.realpathSync(input);
const output = path.resolve(destination);
assert(!fs.existsSync(output), 'Use a new output directory.');
const inventory = Object.entries(entry.files);
assert.equal(inventory.length, entry.fileCount);

for (const [name, expected] of inventory) {
  assert(name.split('/').every(part => /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(part)), name);
  assert(/^[a-f0-9]{64}$/.test(expected), name);
  const file = path.join(source, name);
  assert.equal(fs.realpathSync(file), file, 'Symlinks are outside the publishing contract.');
  assert(fs.lstatSync(file).isFile(), name);
  const bytes = fs.readFileSync(file);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), expected, name);
  const target = path.join(output, name);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, bytes, { flag: 'wx' });
}
console.log(edition + ': staged ' + inventory.length + ' SHA-256-verified public files');
