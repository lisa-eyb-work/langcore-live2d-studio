import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import {
  buildBridgeInfo,
  buildSessionCookie,
  cacheControlFor,
  contentTypeFor,
  createSessionToken,
  DEFAULT_HEARTBEAT_TIMEOUT_MS,
  extractSessionToken,
  injectBridgeRuntimeFlag,
  isAllowedOrigin,
  isAuthorizedBridgeRequest,
  isLocalHostHeader,
  isLoopbackAddress,
  parseCookieHeader,
  resolveStaticRequest,
  SESSION_COOKIE_NAME,
  shouldReapSocket,
  tokensMatch,
} from '../server/productionServerCore.ts';

const ROOT = '/srv/dist';
const files = new Set([
  path.join(ROOT, 'index.html'),
  path.join(ROOT, 'assets', 'index-abc123.js'),
  path.join(ROOT, 'model', 'rig.json'),
]);
const exists = (candidate) => files.has(candidate);

test('session token is random, url-safe and long enough', () => {
  const a = createSessionToken();
  const b = createSessionToken();
  assert.equal(a.length, 32);
  assert.match(a, /^[A-Za-z0-9_-]+$/);
  assert.notEqual(a, b);
});

test('cookie parsing finds the session cookie among others', () => {
  assert.equal(parseCookieHeader(`${SESSION_COOKIE_NAME}=abc; theme=dark`, SESSION_COOKIE_NAME), 'abc');
  assert.equal(parseCookieHeader('theme=dark', SESSION_COOKIE_NAME), null);
  assert.equal(parseCookieHeader(undefined, SESSION_COOKIE_NAME), null);
  assert.equal(parseCookieHeader(`${SESSION_COOKIE_NAME}=`, SESSION_COOKIE_NAME), null);
});

test('token comparison rejects empty and mismatched values', () => {
  assert.equal(tokensMatch('abc', 'abc'), true);
  assert.equal(tokensMatch('abc', 'abd'), false);
  assert.equal(tokensMatch('abc', 'abcd'), false);
  assert.equal(tokensMatch(null, 'abc'), false);
  assert.equal(tokensMatch('abc', undefined), false);
});

test('loopback and local host checks', () => {
  assert.equal(isLoopbackAddress('127.0.0.1'), true);
  assert.equal(isLoopbackAddress('::1'), true);
  assert.equal(isLoopbackAddress('::ffff:127.0.0.1'), true);
  assert.equal(isLoopbackAddress('192.168.1.5'), false);
  assert.equal(isLoopbackAddress(undefined), false);
  assert.equal(isLocalHostHeader('localhost:4173'), true);
  assert.equal(isLocalHostHeader('127.0.0.1:4173'), true);
  assert.equal(isLocalHostHeader('evil.example:4173'), false);
});

test('origin must match the served host, and no origin is left to the token', () => {
  assert.equal(isAllowedOrigin(undefined, 'localhost:4173'), true);
  assert.equal(isAllowedOrigin('http://localhost:4173', 'localhost:4173'), true);
  assert.equal(isAllowedOrigin('http://evil.example', 'localhost:4173'), false);
  assert.equal(isAllowedOrigin('file://nope', 'localhost:4173'), false);
});

test('token is read from cookie, header or query in that order', () => {
  const headers = { cookie: `${SESSION_COOKIE_NAME}=fromcookie`, 'x-langcore-token': 'fromheader' };
  assert.equal(extractSessionToken(headers, '/pet-ws?token=fromquery'), 'fromcookie');
  assert.equal(extractSessionToken({ 'x-langcore-token': 'fromheader' }, '/pet-ws'), 'fromheader');
  assert.equal(extractSessionToken({}, '/pet-ws?token=fromquery'), 'fromquery');
  assert.equal(extractSessionToken({}, '/pet-ws'), null);
});

test('bridge requests need loopback, a local host, a matching origin and the token', () => {
  const token = 'tok_123';
  const base = {
    headers: { host: 'localhost:4173', cookie: `${SESSION_COOKIE_NAME}=${token}` },
    socket: { remoteAddress: '127.0.0.1' },
    url: '/api/pet/status',
  };
  assert.equal(isAuthorizedBridgeRequest(base, token), true);
  assert.equal(isAuthorizedBridgeRequest({ ...base, socket: { remoteAddress: '10.0.0.9' } }, token), false);
  assert.equal(isAuthorizedBridgeRequest({ ...base, headers: { host: 'evil.example' } }, token), false);
  assert.equal(
    isAuthorizedBridgeRequest({ ...base, headers: { ...base.headers, origin: 'http://evil.example' } }, token),
    false
  );
  assert.equal(isAuthorizedBridgeRequest({ ...base, headers: { host: 'localhost:4173' } }, token), false);
  assert.equal(
    isAuthorizedBridgeRequest({ ...base, socket: { remoteAddress: '10.0.0.9' } }, token, { allowLan: true }),
    true
  );
});

test('static resolution serves files, falls back to the SPA and refuses traversal', () => {
  assert.deepEqual(resolveStaticRequest('/assets/index-abc123.js', ROOT, exists), {
    kind: 'file',
    filePath: path.join(ROOT, 'assets', 'index-abc123.js'),
  });
  assert.deepEqual(resolveStaticRequest('/', ROOT, exists), {
    kind: 'spa',
    filePath: path.join(ROOT, 'index.html'),
  });
  assert.deepEqual(resolveStaticRequest('/stream/overlay', ROOT, exists), {
    kind: 'spa',
    filePath: path.join(ROOT, 'index.html'),
  });
  assert.deepEqual(resolveStaticRequest('/missing.js', ROOT, exists), { kind: 'missing' });
  assert.deepEqual(resolveStaticRequest('/../../etc/passwd', ROOT, exists), { kind: 'missing' });
  assert.deepEqual(resolveStaticRequest('/%2e%2e/%2e%2e/etc/passwd', ROOT, exists), { kind: 'missing' });
  assert.deepEqual(resolveStaticRequest('/bad%00.png', ROOT, exists), { kind: 'missing' });
});

test('content types and cache headers match the asset kind', () => {
  assert.equal(contentTypeFor('/x/index.html'), 'text/html; charset=utf-8');
  assert.equal(contentTypeFor('/x/app.js'), 'text/javascript; charset=utf-8');
  assert.equal(contentTypeFor('/x/pack.json'), 'application/json; charset=utf-8');
  assert.equal(contentTypeFor('/x/model.png'), 'image/png');
  assert.equal(contentTypeFor('/x/unknown.bin'), 'application/octet-stream');
  assert.equal(cacheControlFor('/srv/dist/index.html', 'spa'), 'no-store');
  assert.equal(
    cacheControlFor('/srv/dist/assets/index-abc.js', 'file'),
    'public, max-age=31536000, immutable'
  );
  assert.equal(cacheControlFor('/srv/dist/rig.json', 'file'), 'public, max-age=3600');
});

test('session cookie is HttpOnly, same-site and path-scoped', () => {
  const cookie = buildSessionCookie('tok', false);
  assert.match(cookie, /^langcore_session=tok; Path=\/; HttpOnly; SameSite=Strict$/);
  assert.match(buildSessionCookie('tok', true), /; Secure$/);
});

test('the injected runtime flag tells the page which bridges exist', () => {
  const info = buildBridgeInfo('1.0.0', 1000, 25000);
  const html = injectBridgeRuntimeFlag('<html><head><title>x</title></head><body></body></html>', info);
  assert.match(html, /window\.__LANG_CORE_BRIDGE__=\{/);
  assert.match(html, /"agentDriver":true/);
  assert.match(html, /"pet":true/);
  assert.match(html, /"heartbeatMs":25000/);
  assert.ok(html.indexOf('__LANG_CORE_BRIDGE__') < html.indexOf('</head>'));
  const noHead = injectBridgeRuntimeFlag('<html><body></body></html>', info);
  assert.ok(noHead.startsWith('<script>'));
});

test('silent sockets are reaped past the heartbeat window', () => {
  const now = 1_000_000;
  assert.equal(shouldReapSocket(now - 1000, now), false);
  assert.equal(shouldReapSocket(now - DEFAULT_HEARTBEAT_TIMEOUT_MS - 1, now), true);
  assert.equal(shouldReapSocket(now - 5000, now, 4000), true);
});
