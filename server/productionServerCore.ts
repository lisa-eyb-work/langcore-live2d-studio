import { randomBytes as nodeRandomBytes, timingSafeEqual } from 'node:crypto';
import path from 'node:path';

/** Cookie the studio page receives so its own WebSocket handshake can prove it came from this server. */
export const SESSION_COOKIE_NAME = 'langcore_session';
/** Header alternative for non-browser clients (scripts, the MCP server, curl). */
export const SESSION_TOKEN_HEADER = 'x-langcore-token';
export const SESSION_TOKEN_BYTES = 24;

export const DEFAULT_HEARTBEAT_MS = 25_000;
export const DEFAULT_HEARTBEAT_TIMEOUT_MS = 70_000;

export interface BridgeRuntimeInfo {
  ok: true;
  product: string;
  version: string;
  startedAt: number;
  heartbeatMs: number;
  bridges: {
    pet: true;
    agentDriver: true;
    presence: true;
    vtsIphone: true;
  };
}

export function createSessionToken(randomBytes: (size: number) => Buffer = nodeRandomBytes): string {
  return randomBytes(SESSION_TOKEN_BYTES).toString('base64url');
}

export function parseCookieHeader(header: string | undefined, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(';')) {
    const separator = part.indexOf('=');
    if (separator === -1) continue;
    if (part.slice(0, separator).trim() !== name) continue;
    const raw = part.slice(separator + 1).trim();
    if (!raw) return null;
    try {
      return decodeURIComponent(raw);
    } catch {
      return raw;
    }
  }
  return null;
}

export function tokensMatch(
  candidate: string | null | undefined,
  expected: string | null | undefined
): boolean {
  if (!candidate || !expected) return false;
  const a = Buffer.from(candidate, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function isLoopbackAddress(address: string | undefined): boolean {
  if (!address) return false;
  const value = address.trim().toLowerCase();
  return (
    value === '::1' ||
    value === '127.0.0.1' ||
    value.startsWith('127.') ||
    value === '::ffff:127.0.0.1' ||
    value.startsWith('::ffff:127.')
  );
}

export function isLocalHostHeader(host: string | undefined): boolean {
  if (!host) return false;
  const lower = host.trim().toLowerCase();
  return (
    lower === 'localhost' ||
    lower.startsWith('localhost:') ||
    lower === '127.0.0.1' ||
    lower.startsWith('127.0.0.1:') ||
    lower === '[::1]' ||
    lower.startsWith('[::1]:')
  );
}

/**
 * A browser page served by this server sends Origin equal to its own host. Anything else
 * (another site reaching for the local bridge, or a DNS-rebinding host) is rejected.
 * Non-browser clients send no Origin at all and are left to the token check.
 */
export function isAllowedOrigin(origin: string | undefined, host: string | undefined): boolean {
  if (!origin) return true;
  let parsed: URL;
  try {
    parsed = new URL(origin);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
  if (!host) return false;
  return parsed.host.toLowerCase() === host.trim().toLowerCase();
}

export function extractSessionToken(
  headers: Record<string, string | string[] | undefined>,
  url: string | undefined
): string | null {
  const cookie = parseCookieHeader(
    Array.isArray(headers.cookie) ? headers.cookie.join('; ') : headers.cookie,
    SESSION_COOKIE_NAME
  );
  if (cookie) return cookie;

  const header = headers[SESSION_TOKEN_HEADER];
  const headerValue = Array.isArray(header) ? header[0] : header;
  if (headerValue && headerValue.trim()) return headerValue.trim();

  if (url) {
    try {
      const token = new URL(url, 'http://localhost').searchParams.get('token');
      if (token && token.trim()) return token.trim();
    } catch {
      // fall through
    }
  }
  return null;
}

export interface BridgeRequestLike {
  headers: Record<string, string | string[] | undefined>;
  url?: string;
  socket?: { remoteAddress?: string };
}

/**
 * Bridge authorization for the production server:
 *  - loopback only unless LAN access was explicitly enabled,
 *  - the Host header must be local when not on LAN (DNS-rebinding guard),
 *  - a browser Origin must be this same host,
 *  - and the caller must present the session token.
 */
export function isAuthorizedBridgeRequest(
  req: BridgeRequestLike,
  token: string,
  options: { allowLan?: boolean } = {}
): boolean {
  const allowLan = options.allowLan === true;
  if (!allowLan) {
    if (!isLoopbackAddress(req.socket?.remoteAddress)) return false;
    if (!isLocalHostHeader(headerValue(req.headers, 'host'))) return false;
  }
  if (!isAllowedOrigin(headerValue(req.headers, 'origin'), headerValue(req.headers, 'host'))) {
    return false;
  }
  return tokensMatch(extractSessionToken(req.headers, req.url), token);
}

function headerValue(
  headers: Record<string, string | string[] | undefined>,
  name: string
): string | undefined {
  const raw = headers[name];
  return Array.isArray(raw) ? raw[0] : raw;
}

export function buildSessionCookie(token: string, secure: boolean): string {
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
  ];
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

export type StaticResolution =
  | { kind: 'file'; filePath: string }
  | { kind: 'spa'; filePath: string }
  | { kind: 'missing' };

/**
 * Resolve a request path to a file under the build directory. Directory-ish paths serve the
 * SPA entry, extension-less paths fall back to it (client routing), and anything that escapes
 * the build directory is refused.
 */
export function resolveStaticRequest(
  pathname: string,
  distRoot: string,
  exists: (candidate: string) => boolean,
  spaFallback = 'index.html'
): StaticResolution {
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return { kind: 'missing' };
  }
  if (decoded.includes('\0')) return { kind: 'missing' };

  const root = path.resolve(distRoot);
  const spaPath = path.join(root, spaFallback);

  const relative = decoded.replace(/^\/+/, '');
  const candidate = path.resolve(root, relative);
  if (candidate !== root && !candidate.startsWith(root + path.sep)) {
    return { kind: 'missing' };
  }

  if (decoded.endsWith('/')) {
    return exists(spaPath) ? { kind: 'spa', filePath: spaPath } : { kind: 'missing' };
  }
  if (exists(candidate)) {
    return { kind: 'file', filePath: candidate };
  }
  const hasExtension = path.extname(candidate) !== '';
  if (!hasExtension && exists(spaPath)) {
    return { kind: 'spa', filePath: spaPath };
  }
  return { kind: 'missing' };
}

const CONTENT_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

export function contentTypeFor(filePath: string): string {
  return CONTENT_TYPES[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream';
}

export function cacheControlFor(filePath: string, kind: 'file' | 'spa'): string {
  if (kind === 'spa' || path.extname(filePath).toLowerCase() === '.html') return 'no-store';
  const normalized = filePath.split(path.sep).join('/');
  if (normalized.includes('/assets/')) return 'public, max-age=31536000, immutable';
  return 'public, max-age=3600';
}

export function securityHeaders(): Record<string, string> {
  return {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'same-origin',
    'X-Frame-Options': 'SAMEORIGIN',
  };
}

/**
 * The built page has no idea a bridge exists. The server injects one small runtime flag so the
 * studio connects to the agent driver in production too, without rebuilding the bundle.
 */
export function injectBridgeRuntimeFlag(html: string, info: BridgeRuntimeInfo): string {
  const payload = {
    product: info.product,
    version: info.version,
    heartbeatMs: info.heartbeatMs,
    ...info.bridges,
  };
  const script = `<script>window.__LANG_CORE_BRIDGE__=${JSON.stringify(payload)};</script>`;
  if (html.includes('</head>')) {
    return html.replace('</head>', `${script}</head>`);
  }
  return `${script}${html}`;
}

export function buildBridgeInfo(
  version: string,
  startedAt: number,
  heartbeatMs = DEFAULT_HEARTBEAT_MS
): BridgeRuntimeInfo {
  return {
    ok: true,
    product: 'langcore-live2d-studio',
    version,
    startedAt,
    heartbeatMs,
    bridges: { pet: true, agentDriver: true, presence: true, vtsIphone: true },
  };
}

/** A socket is dropped when it has been silent past the heartbeat window. */
export function shouldReapSocket(lastSeenAt: number, now: number, timeoutMs = DEFAULT_HEARTBEAT_TIMEOUT_MS): boolean {
  return now - lastSeenAt > timeoutMs;
}
