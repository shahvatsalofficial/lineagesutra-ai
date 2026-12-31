import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('CI never asks for a macOS runner, and still runs Linux and Windows', () => {
  const dir = new URL('../.github/workflows/', import.meta.url);
  for (const f of fs.readdirSync(dir)) assert.doesNotMatch(fs.readFileSync(new URL(f, dir), 'utf8'), /macos/i, f);
  const ci = fs.readFileSync(new URL('ci.yml', dir), 'utf8');
  assert.match(ci, /ubuntu-latest/);
  assert.match(ci, /windows-latest/);
});
