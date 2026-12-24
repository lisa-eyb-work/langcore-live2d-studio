/**
 * Starts the real production server on a free port and talks to it over HTTP and WebSocket.
 * Uses a temporary build directory so it does not depend on `npm run build` having run.
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { WebSocket } from 'ws';

const PROJECT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TOKEN = 'smoke-token';

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function startServer() {
  const dist = mkdtempSync(path.join(os.tmpdir(), 'langcore-dist-'));
  writeFileSync(
    path.join(dist, 'index.html'),
    '<!doctype html><html><head><title>EYB Live2D Studio</title></head><body><div id="root"></div></body></html>',
    'utf8'
  );
  const port = await freePort();
  const child = spawn(process.execPath, ['server/productionServer.ts'], {
    cwd: PROJECT_ROOT,
    env: {
      ...process.env,
      PORT: String(port),
      HOST: '127.0.0.1',
      LANG_CORE_TOKEN: TOKEN,
      LANG_CORE_DIST: dist,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  const base = `http://127.0.0.1:${port}`;
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('server did not start in time')), 15000);
    let output = '';
    child.stdout.on('data', (chunk) => {
      output += chunk.toString();
      if (output.includes('[start] LangCore studio on')) {
        clearTimeout(timer);
        resolve();
      }
    });
    child.stderr.on('data', (chunk) => {
      output += chunk.toString();
    });
    child.once('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`server exited early (${code}): ${output}`));
    });
  });

  return {
    base,
    wsBase: `ws://127.0.0.1:${port}`,
    stop() {
      child.kill('SIGTERM');
      rmSync(dist, { recursive: true, force: true });
    },
  };
}

function openSocket(url) {
  return new Promise((resolve) => {
    const ws = new WebSocket(url);
    const timer = setTimeout(() => {
      ws.terminate();
      resolve({ status: 'timeout' });
    }, 5000);
    ws.on('message', (data) => {
      clearTimeout(timer);
      resolve({ status: 'message', data: String(data), ws });
    });
    ws.on('open', () => {
      // stay open until a message arrives or the timer fires
    });
    ws.on('error', () => {
      clearTimeout(timer);
      resolve({ status: 'error' });
    });
    ws.on('close', () => {
      clearTimeout(timer);
      resolve({ status: 'closed' });
    });
  });
}

test('production server smoke: static page, token gate, bridges', { timeout: 45000 }, async (t) => {
  const server = await startServer();
  t.after(() => server.stop());

  await t.test('serves the page with a session cookie and the injected bridge flag', async () => {
    const res = await fetch(`${server.base}/`);
    assert.equal(res.status, 200);
    const cookie = res.headers.get('set-cookie') || '';
    assert.match(cookie, /langcore_session=/);
    assert.match(cookie, /HttpOnly/);
    assert.match(cookie, /SameSite=Strict/);
    const html = await res.text();
    assert.match(html, /__LANG_CORE_BRIDGE__/);
    assert.match(html, /"agentDriver":true/);
  });

  await t.test('reports which bridges exist', async () => {
    const res = await fetch(`${server.base}/api/bridge/info`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.ok, true);
    assert.equal(body.bridges.pet, true);
    assert.equal(body.bridges.agentDriver, true);
  });

  await t.test('refuses bridge HTTP calls without the token', async () => {
    const res = await fetch(`${server.base}/api/pet/status`);
    assert.equal(res.status, 403);
  });

  await t.test('answers bridge HTTP calls with the token', async () => {
    const res = await fetch(`${server.base}/api/pet/status`, {
      headers: { 'x-langcore-token': TOKEN },
    });
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.available, true);
  });

  await t.test('refuses a WebSocket without the token', async () => {
    const result = await openSocket(`${server.wsBase}/pet-ws?role=studio`);
    assert.ok(result.status === 'error' || result.status === 'closed', result.status);
  });

  await t.test('accepts a WebSocket with the token and sends the first frame', async () => {
    const result = await openSocket(`${server.wsBase}/pet-ws?role=studio&token=${TOKEN}`);
    assert.equal(result.status, 'message');
    const frame = JSON.parse(result.data);
    assert.equal(frame.type, 'pet:status');
    result.ws.close();
  });

  await t.test('refuses a path that escapes the build directory', async () => {
    const res = await fetch(`${server.base}/..%2f..%2f..%2fetc%2fpasswd`);
    assert.equal(res.status, 404);
  });
});
