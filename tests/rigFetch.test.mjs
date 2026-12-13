import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RIG_FETCH_INIT } from '../src/characters/rigFetch.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const appSource = fs.readFileSync(path.join(here, '..', 'src', 'App.tsx'), 'utf8');

test('character JSON revalidates with the origin instead of trusting the cache', () => {
  assert.equal(RIG_FETCH_INIT.cache, 'no-cache');
  assert.notEqual(RIG_FETCH_INIT.cache, 'force-cache', 'a stale rig must never be served from cache');
});

test('every character-pack rig fetch passes the revalidating init', () => {
  const calls = appSource.match(/fetch\(pack\.rigUrl[^)]*\)/g) ?? [];
  assert.ok(calls.length > 0, 'expected the character loader to fetch pack.rigUrl');
  for (const call of calls) {
    assert.match(call, /RIG_FETCH_INIT/, `${call} must pass RIG_FETCH_INIT so a cached rig.json cannot hide a fix`);
  }
});
