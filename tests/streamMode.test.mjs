import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildStreamUrl,
  frameBudgetMs,
  parseStreamMode,
  STREAM_SIZES,
  streamLayouts,
} from '../src/stage/streamMode.ts';

test('stream mode is off unless asked for', () => {
  assert.equal(parseStreamMode('').enabled, false);
  assert.equal(parseStreamMode('?char=langcore').enabled, false);
  assert.equal(parseStreamMode('?stream=1').enabled, true);
  assert.equal(parseStreamMode('?stream=true').enabled, true);
});

test('vertical and horizontal give the fixed broadcast sizes', () => {
  const v = parseStreamMode('?stream=1&layout=vertical');
  assert.deepEqual([v.width, v.height], [1080, 1920]);
  const h = parseStreamMode('?stream=1&layout=horizontal');
  assert.deepEqual([h.width, h.height], [1920, 1080]);
  assert.deepEqual([STREAM_SIZES.vertical.width, STREAM_SIZES.vertical.height], [1080, 1920]);
});

test('portrait/landscape aliases and an unknown layout fall back safely', () => {
  assert.equal(parseStreamMode('?stream=1&layout=portrait').layout, 'vertical');
  assert.equal(parseStreamMode('?stream=1&layout=landscape').layout, 'horizontal');
  assert.equal(parseStreamMode('?stream=1&layout=weird').layout, 'horizontal');
});

test('frame rate is capped and only accepts sane values', () => {
  assert.equal(parseStreamMode('?stream=1&fps=30').fps, 30);
  assert.equal(parseStreamMode('?stream=1&fps=60').fps, 60);
  assert.equal(parseStreamMode('?stream=1&fps=144').fps, 60);
  assert.equal(parseStreamMode('?stream=1&fps=abc').fps, 60);
  assert.equal(parseStreamMode('').fps, 0);
});

test('generated links carry the stream contract', () => {
  const url = buildStreamUrl('https://example.com/studio?char=langcore', 'vertical', 30);
  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get('stream'), '1');
  assert.equal(parsed.searchParams.get('layout'), 'vertical');
  assert.equal(parsed.searchParams.get('fps'), '30');
  assert.equal(parsed.searchParams.get('char'), 'langcore');
});

test('frame budget maps fps to milliseconds', () => {
  assert.equal(frameBudgetMs(60), 1000 / 60);
  assert.equal(frameBudgetMs(0), 0);
  assert.equal(frameBudgetMs(-5), 0);
});

test('each layout keeps its own dimensions everywhere', () => {
  const rows = streamLayouts();
  assert.deepEqual(rows.map((r) => r.layout), ['vertical', 'horizontal']);
  for (const row of rows) {
    // The row the dialog renders, the URL contract and the real canvas agree.
    assert.equal(row.width, STREAM_SIZES[row.layout].width);
    assert.equal(row.height, STREAM_SIZES[row.layout].height);
    const parsed = parseStreamMode(`?stream=1&layout=${row.layout}`);
    assert.deepEqual([parsed.width, parsed.height], [row.width, row.height]);
  }
  assert.deepEqual([rows[0].width, rows[0].height], [1080, 1920]);
  assert.deepEqual([rows[1].width, rows[1].height], [1920, 1080]);
});
