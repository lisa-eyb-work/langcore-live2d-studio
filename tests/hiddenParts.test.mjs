import test from 'node:test';
import assert from 'node:assert/strict';
import { hidePartStates, parseHiddenPartIds } from '../src/state/hiddenParts.ts';

test('no parameter means nothing is hidden', () => {
  assert.deepEqual(parseHiddenPartIds(''), []);
  assert.deepEqual(parseHiddenPartIds('?char=soltan'), []);
  assert.deepEqual(parseHiddenPartIds('?hide='), []);
});

test('a comma list is trimmed, de-duplicated and order kept', () => {
  assert.deepEqual(parseHiddenPartIds('?hide=face_hair_front'), ['face_hair_front']);
  assert.deepEqual(parseHiddenPartIds('?hide=face_hair_front,%20face_base%20,face_hair_front'), [
    'face_hair_front',
    'face_base',
  ]);
  assert.deepEqual(parseHiddenPartIds('?char=soltan&hide=face_base,back_hair'), ['face_base', 'back_hair']);
});

test('stream and OBS mode ignore it', () => {
  assert.deepEqual(parseHiddenPartIds('?stream=1&hide=face_base'), []);
  assert.deepEqual(parseHiddenPartIds('?stream=true&layout=vertical&hide=face_base'), []);
});

test('hiding only touches the named parts that are visible', () => {
  const states = {
    face_base: { visible: true, opacity: 1 },
    face_hair_front: { visible: true, opacity: 0.8 },
    jacket: { visible: true, opacity: 1 },
  };
  const next = hidePartStates(states, ['face_hair_front', 'missing_part']);
  assert.equal(next.face_hair_front.visible, false);
  assert.equal(next.face_hair_front.opacity, 0.8, 'opacity is preserved');
  assert.equal(next.face_base.visible, true);
  assert.equal(states.face_hair_front.visible, true, 'input is not mutated');
});

test('a no-op returns the same object so React can skip the render', () => {
  const states = { face_base: { visible: true, opacity: 1 } };
  assert.equal(hidePartStates(states, []), states);
  assert.equal(hidePartStates(states, ['not_a_part']), states);
  const alreadyHidden = { face_base: { visible: false, opacity: 1 } };
  assert.equal(hidePartStates(alreadyHidden, ['face_base']), alreadyHidden);
});
