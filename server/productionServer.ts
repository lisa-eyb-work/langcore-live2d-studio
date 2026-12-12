/**
 * Production server for the studio.
 *
 * Vite's dev server is the only place the desktop-pet bridge, the agent-driver bridge, the
 * presence counter and the iPhone face-tracking bridge used to exist. This server serves the
 * built `dist/` bundle and runs those same bridges from a plain Node process, so a stream can
 * run from `npm run start` with no dev tooling in the loop.
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, type WebSocket } from 'ws';
import { createPetBridgeCore, isPetWsUpgradePath, type PetProcessLauncher } from './petBridgeCore.ts';
import { createAgentDriverCore, isAgentDriverWsPath } from './agentDriverCore.ts';
import { touchPresence } from './presenceCore.ts';
import { createBridgeController } from '../scripts/vtsIphoneBridgePlugin.mjs';
import type { PetCommandAction } from '../src/types/petBridge.ts';
import {
  buildBridgeInfo,
  buildSessionCookie,
  cacheControlFor,
  contentTypeFor,
  createSessionToken,
  DEFAULT_HEARTBEAT_MS,
  DEFAULT_HEARTBEAT_TIMEOUT_MS,
  injectBridgeRuntimeFlag,
  isAuthorizedBridgeRequest,
  resolveStaticRequest,
  securityHeaders,
  shouldReapSocket,
} from './productionServerCore.ts';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DIST_ROOT = process.env.LANG_CORE_DIST
  ? path.resolve(process.env.LANG_CORE_DIST)
  : path.join(PROJECT_ROOT, 'dist');
const ELECTRON_ENTRY = path.join(PROJECT_ROOT, 'electron', 'pet-main.cjs');
const VERSION = process.env.npm_package_version ?? '1.0.0';

const PORT = Number(process.env.PORT ?? 4173);
const HOST = process.env.HOST ?? '127.0.0.1';
const ALLOW_LAN = process.env.LANG_CORE_ALLOW_LAN === '1';
const TOKEN = process.env.LANG_CORE_TOKEN?.trim() || createSessionToken();
const STARTED_AT = Date.now();
const BRIDGE_INFO = buildBridgeInfo(VERSION, STARTED_AT, DEFAULT_HEARTBEAT_MS);

function resolveElectronBinary(): string | null {
  try {
    const resolved = require('electron') as unknown;
    if (typeof resolved === 'string' && existsSync(resolved)) return resolved;
    return null;
  } catch {
    return null;
  }
}

function sendJson(res: ServerResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function createLauncher(onExit: () => void): PetProcessLauncher {
  let child: ReturnType<typeof import('node:child_process').spawn> | null = null;
  let closing: Promise<void> | null = null;

  const sendIpc = (payload: Record<string, unknown>) => {
    if (!child || !child.connected) return;
    try {
      child.send(payload);
    } catch {
      // IPC channel already gone; the exit handler cleans up.
    }
  };

  const launcher: PetProcessLauncher = {
    isElectronAvailable: () => resolveElectronBinary() !== null,
    isRunning: () => child !== null && child.exitCode === null && !child.killed,
    async open(origin: string, characterId?: string) {
      if (closing) await closing;
      const electronBin = resolveElectronBinary();
      if (!electronBin) {
        throw new Error(
          'ELECTRON_NOT_INSTALLED: Electron binary is missing. Run "npm install" to enable Desktop Pet.'
        );
      }
      if (launcher.isRunning()) {
        sendIpc({ type: 'show' });
        return;
      }
      const petUrl = new URL('/', origin);
      petUrl.searchParams.set('mode', 'pet');
      petUrl.searchParams.set('token', TOKEN);
      if (characterId) petUrl.searchParams.set('character', characterId);

      const env = { ...process.env };
      delete env.ELECTRON_RUN_AS_NODE;

      const { spawn } = await import('node:child_process');
      const proc = spawn(
        electronBin,
        [
          ELECTRON_ENTRY,
          `--url=${petUrl.toString()}`,
          `--origin=${origin}`,
          `--character=${characterId || 'langcore'}`,
        ],
        {
          cwd: PROJECT_ROOT,
          env,
          stdio: ['ignore', 'ignore', 'pipe', 'ipc'],
          windowsHide: false,
        }
      );
      child = proc;
      proc.on('error', (err: Error) => {
        console.error(`[pet] spawn error: ${err.message}`);
        if (child === proc) child = null;
        onExit();
      });
      proc.stderr?.on('data', (chunk: Buffer) => {
        const text = chunk.toString('utf8').trim();
        if (text && !text.includes('Passthrough is not supported')) {
          console.error(`[pet] ${text}`);
        }
      });
      proc.once('exit', () => {
        if (child === proc) child = null;
        onExit();
      });
    },
    async close() {
      const proc = child;
      if (!proc || proc.exitCode !== null) {
        child = null;
        return;
      }
      if (closing) return closing;
      closing = new Promise<void>((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          if (child === proc) child = null;
          closing = null;
          resolve();
        };
        proc.once('exit', finish);
        sendIpc({ type: 'quit' });
        const timer = setTimeout(() => {
          if (!settled && proc.exitCode === null) {
            try {
              proc.kill();
            } catch {
              // already gone
            }
            finish();
          }
        }, 1500);
        timer.unref?.();
      });
      return closing;
    },
    sendCommand(action: PetCommandAction) {
      if (action === 'show') sendIpc({ type: 'show' });
      else if (action === 'quit') sendIpc({ type: 'quit' });
      else sendIpc({ type: 'command', action });
    },
  };

  return launcher;
}

function main(): void {
  if (!existsSync(path.join(DIST_ROOT, 'index.html'))) {
    console.error(
      '[start] dist/index.html is missing. Run "npm run build" first, then "npm run start".'
    );
    process.exit(1);
  }

  let petCoreRef: ReturnType<typeof createPetBridgeCore> | null = null;
  const petCore = createPetBridgeCore(createLauncher(() => petCoreRef?.notifyProcessExited()));
  petCoreRef = petCore;
  const agentCore = createAgentDriverCore({ projectRoot: PROJECT_ROOT, allowLan: ALLOW_LAN });
  const vtsBridge = createBridgeController();
  const presenceSessions = new Map<string, number>();

  const readBody = (req: IncomingMessage): Promise<string> =>
    new Promise((resolve) => {
      const chunks: Buffer[] = [];
      let size = 0;
      req.on('data', (chunk: Buffer | string) => {
        const buf = typeof chunk === 'string' ? Buffer.from(chunk) : chunk;
        size += buf.length;
        if (size <= 256 * 1024) chunks.push(buf);
      });
      req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      req.on('error', () => resolve(''));
    });

  async function serveStatic(req: IncomingMessage, res: ServerResponse, pathname: string) {
    const resolution = resolveStaticRequest(pathname, DIST_ROOT, existsSync);
    if (resolution.kind === 'missing') {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('Not found');
      return;
    }
    const headers = securityHeaders();
    for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
    res.setHeader('Content-Type', contentTypeFor(resolution.filePath));
    res.setHeader('Cache-Control', cacheControlFor(resolution.filePath, resolution.kind));

    if (resolution.kind === 'spa') {
      const secure = (req.headers['x-forwarded-proto'] ?? '').toString() === 'https';
      res.setHeader('Set-Cookie', buildSessionCookie(TOKEN, secure));
      const html = await new Promise<string>((resolve) => {
        const chunks: Buffer[] = [];
        createReadStream(resolution.filePath)
          .on('data', (chunk) => chunks.push(chunk as Buffer))
          .on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
          .on('error', () => resolve(''));
      });
      const body = injectBridgeRuntimeFlag(html, BRIDGE_INFO);
      res.setHeader('Content-Length', Buffer.byteLength(body));
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      res.end(body);
      return;
    }

    const stat = statSync(resolution.filePath);
    res.setHeader('Content-Length', stat.size);
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    createReadStream(resolution.filePath)
      .on('error', () => {
        res.statusCode = 500;
        res.end('Read error');
      })
      .pipe(res);
  }

  async function handleBridgeHttp(
    req: IncomingMessage,
    res: ServerResponse,
    pathname: string,
    origin: string
  ): Promise<boolean> {
    if (!pathname.startsWith('/api/')) return false;

    if (pathname === '/api/bridge/info') {
      sendJson(res, 200, BRIDGE_INFO);
      return true;
    }

    const needsAuth = pathname.startsWith('/api/pet/') || pathname.startsWith('/api/agent');
    if (needsAuth && !isAuthorizedBridgeRequest(req, TOKEN, { allowLan: ALLOW_LAN })) {
      sendJson(res, 403, { ok: false, error: 'UNAUTHORIZED_BRIDGE_REQUEST' });
      return true;
    }

    if (pathname === '/api/presence') {
      if (req.method !== 'GET' && req.method !== 'POST') {
        res.statusCode = 405;
        res.end();
        return true;
      }
      const raw = await readBody(req);
      let id = '';
      try {
        const parsed = JSON.parse(raw || '{}') as { id?: unknown };
        if (typeof parsed.id === 'string') id = parsed.id;
      } catch {
        id = '';
      }
      sendJson(res, 200, { count: touchPresence(presenceSessions, id, Date.now()) });
      return true;
    }

    if (pathname.startsWith('/api/pet/')) {
      return petCore.handleHttpRequest(req, res, origin);
    }
    if (pathname.startsWith('/api/agent')) {
      return agentCore.handleHttpRequest(req, res);
    }
    sendJson(res, 404, { ok: false, error: 'NOT_FOUND' });
    return true;
  }

  const route = (req: IncomingMessage, res: ServerResponse): void => {
    const rawUrl = req.url || '/';
    const pathname = (() => {
      try {
        return new URL(rawUrl, 'http://localhost').pathname;
      } catch {
        return '/';
      }
    })();
    const origin = `http://${req.headers.host ?? `${HOST}:${PORT}`}`;

    void handleBridgeHttp(req, res, pathname, origin)
      .then((handled) => {
        if (handled) return;
        return serveStatic(req, res, pathname);
      })
      .catch((err: unknown) => {
        console.error('[start] request failed:', err);
        if (!res.headersSent) {
          res.statusCode = 500;
          res.end('Internal error');
        }
      });
  };

  // The iPhone face-tracking bridge is written as connect middleware, so it gets first refusal
  // on every request and hands the rest to the router.
  const server = createServer((req, res) => {
    vtsBridge.middleware(req, res, () => route(req, res));
  });

  const wss = new WebSocketServer({ noServer: true });
  const alive = new WeakMap<WebSocket, number>();

  server.on('upgrade', (req, socket, head) => {
    const isBridgePath = isPetWsUpgradePath(req.url) || isAgentDriverWsPath(req.url);
    if (!isBridgePath) {
      socket.destroy();
      return;
    }
    if (!isAuthorizedBridgeRequest(req, TOKEN, { allowLan: ALLOW_LAN })) {
      socket.destroy();
      return;
    }
    wss.handleUpgrade(req, socket, head, (ws) => {
      alive.set(ws, Date.now());
      ws.on('pong', () => alive.set(ws, Date.now()));
      ws.on('message', () => alive.set(ws, Date.now()));
      if (isPetWsUpgradePath(req.url)) {
        const role = new URL(req.url || '/pet-ws', 'http://localhost').searchParams.get('role');
        petCore.handleWsConnection(ws, role === 'pet' ? 'pet' : 'studio');
      } else if (isAgentDriverWsPath(req.url)) {
        const role = new URL(req.url || '/', 'http://localhost').searchParams.get('role');
        agentCore.handleWsConnection(ws, role === 'pet' ? 'pet' : 'studio');
      }
    });
  });

  const heartbeat = setInterval(() => {
    const now = Date.now();
    for (const ws of wss.clients) {
      const lastSeen = alive.get(ws) ?? 0;
      if (shouldReapSocket(lastSeen, now, DEFAULT_HEARTBEAT_TIMEOUT_MS)) {
        ws.terminate();
        continue;
      }
      try {
        ws.ping();
      } catch {
        ws.terminate();
      }
    }
  }, DEFAULT_HEARTBEAT_MS);
  heartbeat.unref?.();

  server.listen(PORT, HOST, () => {
    const address = server.address() as AddressInfo | null;
    const shown = address ? `${address.address}:${address.port}` : `${HOST}:${PORT}`;
    console.log(`[start] LangCore studio on http://${shown}`);
    console.log('[start] bridges: pet, agent-driver, presence, vts-iphone');
    if (!process.env.LANG_CORE_TOKEN) {
      console.log('[start] session token generated for this run (set LANG_CORE_TOKEN to pin it)');
    }
  });

  const shutdown = () => {
    clearInterval(heartbeat);
    void petCore.dispose();
    void agentCore.dispose();
    vtsBridge.close();
    wss.close();
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 2000).unref?.();
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main();
