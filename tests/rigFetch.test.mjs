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
  // This fork routes the character rig through loadCharacterRigWithFallback, so the fetch lives
  // in the loader rather than in App.tsx. Scan wherever it is: every rig fetch must revalidate.
  const sources = {
    'src/App.tsx': appSource,
    'src/characters/remoteRigLoader.ts': fs.readFileSync(
      path.join(here, '..', 'src', 'characters', 'remoteRigLoader.ts'),
      'utf8'
    ),
  };
  let checked = 0;
  for (const [name, source] of Object.entries(sources)) {
    for (const call of source.match(/fetch(?:Impl)?\([^;]*?\)/gs) ?? []) {
      if (!/rigUrl/.test(call)) continue;
      checked += 1;
      assert.match(call, /,\s*(init|RIG_FETCH_INIT|source\.fetchCache)/, `${name}: ${call.slice(0, 80)} must pass a revalidating init`);
    }
  }
  assert.ok(checked > 0, 'expected a character rig fetch in App.tsx or the rig loader');
  const loader = sources['src/characters/remoteRigLoader.ts'];
  assert.match(loader, /const init: RequestInit = \{ \.\.\.RIG_FETCH_INIT \}/, 'the rig fetch init must start from RIG_FETCH_INIT');
});
