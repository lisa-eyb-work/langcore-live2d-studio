import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAST_STORAGE_KEY,
  WORN_STORAGE_KEY,
  castStorageKey,
  readScoped,
  scopedKey,
  wornStorageKey,
  writeScoped,
} from '../src/state/scopedStorage.ts';

function fakeStorage(initial = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
    removeItem: (k) => { delete data[k]; },
  };
}

test('keys are scoped per character and keep the legacy base', () => {
  assert.equal(wornStorageKey('langcore'), 'live2d-studio-worn-accessories:langcore');
  assert.equal(castStorageKey('dafeiyu'), 'live2d-studio-stage-cast:dafeiyu');
  assert.equal(scopedKey(WORN_STORAGE_KEY, 'x'), `${WORN_STORAGE_KEY}:x`);
  assert.equal(scopedKey(CAST_STORAGE_KEY, 'x'), `${CAST_STORAGE_KEY}:x`);
});

test('a character never reads another character\'s accessories', () => {
  const s = fakeStorage({
    [wornStorageKey('langcore')]: 'L',
    [wornStorageKey('dafeiyu')]: 'D',
  });
  assert.equal(readScoped(s, WORN_STORAGE_KEY, 'langcore'), 'L');
  assert.equal(readScoped(s, WORN_STORAGE_KEY, 'dafeiyu'), 'D');
  assert.equal(readScoped(s, WORN_STORAGE_KEY, 'someone-else'), null);
});

test('the legacy un-scoped value is still read, so existing users keep their state', () => {
  const s = fakeStorage({ [WORN_STORAGE_KEY]: 'legacy' });
  assert.equal(readScoped(s, WORN_STORAGE_KEY, 'langcore'), 'legacy');
});

test('a scoped value wins over the legacy one', () => {
  const s = fakeStorage({ [WORN_STORAGE_KEY]: 'legacy', [wornStorageKey('langcore')]: 'scoped' });
  assert.equal(readScoped(s, WORN_STORAGE_KEY, 'langcore'), 'scoped');
});

test('writing never touches the legacy key or another character', () => {
  const s = fakeStorage({ [WORN_STORAGE_KEY]: 'legacy' });
  writeScoped(s, WORN_STORAGE_KEY, 'langcore', 'new');
  assert.equal(s.data[wornStorageKey('langcore')], 'new');
  assert.equal(s.data[WORN_STORAGE_KEY], 'legacy');
  assert.equal(s.data[wornStorageKey('dafeiyu')], undefined);
});

test('a blocked or missing storage is not fatal', () => {
  assert.equal(readScoped(null, WORN_STORAGE_KEY, 'x'), null);
  assert.doesNotThrow(() => writeScoped(null, WORN_STORAGE_KEY, 'x', 'v'));
});
