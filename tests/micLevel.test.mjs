import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MIC_NOISE_GATE,
  micDeviceLabel,
  micMeterPercent,
  micOpenFromRms,
  pickMicDeviceId,
  smoothTowards,
} from '../src/engine/micLevel.ts';

test('room tone under the noise gate keeps the mouth shut', () => {
  assert.equal(micOpenFromRms(0), 0);
  assert.equal(micOpenFromRms(MIC_NOISE_GATE - 0.001), 0);
  assert.ok(micOpenFromRms(0.12) > 0.5);
});

test('mouth opening rises with louder speech and never leaves 0..1', () => {
  const quiet = micOpenFromRms(0.05);
  const loud = micOpenFromRms(0.2);
  assert.ok(loud > quiet);
  assert.equal(micOpenFromRms(10), 1);
  assert.equal(micOpenFromRms(-1), 0);
  assert.equal(micOpenFromRms(Number.NaN), 0);
});

test('release closes the mouth to a hard zero when speech stops', () => {
  let value = 1;
  for (let i = 0; i < 60; i++) value = smoothTowards(value, 0);
  assert.equal(value, 0);
});

test('attack opens faster than release closes', () => {
  const opened = smoothTowards(0, 1);
  const closed = smoothTowards(1, 0);
  assert.ok(opened > 0.3);
  assert.ok(1 - closed > 0.2);
});

test('level meter stays inside 0..100', () => {
  assert.equal(micMeterPercent(0), 0);
  assert.equal(micMeterPercent(1), 100);
  assert.equal(micMeterPercent(5), 100);
  assert.ok(micMeterPercent(0.05) > 0);
});

test('device labels fall back while the browser hides them', () => {
  assert.equal(micDeviceLabel({ deviceId: 'default', label: '' }, 'System default'), 'System default');
  assert.equal(micDeviceLabel({ deviceId: 'abc123', label: '  ' }, 'Mic'), 'Mic abc1');
  assert.equal(micDeviceLabel({ deviceId: 'abc123', label: 'Shure MV7' }, 'Mic'), 'Shure MV7');
});

test('a saved device is kept only while it is still plugged in', () => {
  const devices = [{ deviceId: 'a' }, { deviceId: 'b' }];
  assert.equal(pickMicDeviceId(devices, 'b'), 'b');
  assert.equal(pickMicDeviceId(devices, 'gone'), null);
  assert.equal(pickMicDeviceId(devices, null), null);
});
