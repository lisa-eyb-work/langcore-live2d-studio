import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';

const file = path => new URL('../' + path, import.meta.url);
const pieces = JSON.parse(readFileSync(file('src/workshop/pieces.json'), 'utf8'));

test('workshop entries have unique sources, creator credits, local covers and five titles', () => {
  for (const key of ['id', 'href']) assert.equal(new Set(pieces.map(p => p[key])).size, pieces.length);
  for (const p of pieces) {
    assert.equal(new URL(p.href).protocol, 'https:');
    assert.ok(p.author.trim() && !/^BV[0-9a-z]{10}$/i.test(p.author), p.id);
    assert.match(p.cover, /^[\w.-]+\.(jpg|jpeg|webp|png|svg)$/);
    assert.ok(statSync(file('docs/workshop/' + p.cover)).size > 0);
    for (const lang of ['zh-CN', 'zh-TW', 'en', 'ja', 'ko']) assert.ok(p.title[lang]?.trim(), p.id);
  }
});

test('README editions only reference images that ship, and the Arabic edition keeps its own gallery', () => {
  const editions = {
    ar: 'README.md',
    en: 'README.en.md',
    ja: 'docs/README.ja.md',
    ko: 'docs/README.ko.md',
  };
  const covers = new Set(pieces.map(p => p.cover));
  const arabicGallery = [
    'docs/demo-preview.gif',
    'docs/soltan-app-88.png',
    'docs/soltan-app-134.png',
    'docs/soltan-motion-poster.png',
  ];
  for (const [lang, path] of Object.entries(editions)) {
    const text = readFileSync(file(path), 'utf8');
    const dir = path.startsWith('docs/') ? 'docs/' : '';
    const local = [...text.matchAll(/<img[^>]+src="([^"]+)"/g)]
      .map(m => m[1])
      .filter(src => !/^(https?:)?\/\//.test(src))
      .map(src => src.replace(/^\.\//, ''));
    assert.ok(local.length > 0, `${path} references no local image`);
    for (const src of local) assert.ok(statSync(file(dir + src)).size > 0, `${path} references missing or empty ${src}`);
    if (lang === 'ar') {
      assert.ok(!text.includes('<!-- WORKSHOP_GRID_START -->'), 'the Arabic edition keeps its own gallery, not the upstream grid');
      assert.match(text, /[\u0600-\u06FF]/, 'README.md must be the Arabic edition');
      assert.deepEqual([...new Set(local)].sort(), [...arabicGallery].sort(), 'the Arabic edition ships its own four screenshots');
      continue;
    }
    if (!text.includes('<!-- WORKSHOP_GRID_START -->')) continue;
    const grid = text.split('<!-- WORKSHOP_GRID_START -->')[1].split('<!-- WORKSHOP_GRID_END -->')[0];
    const gridCovers = [...grid.matchAll(/<img src="([^"]+)"/g)].map(m => m[1].split('/').pop());
    assert.ok(gridCovers.length > 0, `${path} has an empty workshop grid`);
    for (const cover of gridCovers) assert.ok(covers.has(cover), `${path} grid shows a cover that is not a workshop entry: ${cover}`);
    for (const [, href] of grid.matchAll(/<a href="([^"]+)"/g)) assert.match(href, /^https:\/\//, `${path} grid links a non-https href`);
  }
});
