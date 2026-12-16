import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { parseRigManifest } from '../src/characters/parseRig.ts';

const soltanRig = new URL('../public/characters/soltan/rig.json', import.meta.url);
const readRig = () => JSON.parse(readFileSync(soltanRig, 'utf8'));

test('a part takes headParallax from rig.json instead of a built-in default', () => {
  const rig = readRig();
  const source = rig.parts.find(part => part.headParallax);
  assert.ok(source, 'the soltan rig carries a headParallax part');

  const parsed = parseRigManifest(rig, 'soltan');
  const part = parsed.parts.find(p => p.id === source.id);
  assert.deepEqual(part.headParallax, source.headParallax);

  const stripped = readRig();
  delete stripped.parts.find(p => p.id === source.id).headParallax;
  const withoutOverride = parseRigManifest(stripped, 'soltan');
  assert.equal(withoutOverride.parts.find(p => p.id === source.id).headParallax, undefined);
});

test('a headParallax that is not a pair is ignored rather than guessed', () => {
  const rig = readRig();
  const source = rig.parts.find(part => part.headParallax);
  for (const bad of [[1], [1, 2, 3], '1,2', { x: 1, y: 2 }]) {
    const broken = readRig();
    broken.parts.find(p => p.id === source.id).headParallax = bad;
    const parsed = parseRigManifest(broken, 'soltan');
    assert.equal(parsed.parts.find(p => p.id === source.id).headParallax, undefined, JSON.stringify(bad));
  }
});
