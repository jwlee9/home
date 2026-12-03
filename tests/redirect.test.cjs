const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../static/schedule/redirect.js'), 'utf8');

test('old event and organizer links retain their query and fragment', () => {
  let destination;
  const location = {
    href: 'https://jwlee9.github.io/home/schedule/?event=abc123#manage=private-token',
    search: '?event=abc123',
    hash: '#manage=private-token',
    replace(url) { destination = url; }
  };
  vm.runInNewContext(source, { URL, location });
  assert.equal(destination, 'https://jwlee9.github.io/home/scheduler/?event=abc123#manage=private-token');
});
