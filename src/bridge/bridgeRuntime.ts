/**
 * The production server injects one small runtime flag into the served page so the studio knows
 * which local bridges exist. In Vite dev the flag is absent and the dev plugins are the bridge.
 */
export interface BridgeRuntimeFlag {
  product?: string;
  version?: string;
  heartbeatMs?: number;
  pet?: boolean;
  agentDriver?: boolean;
  presence?: boolean;
  vtsIphone?: boolean;
}

export function readBridgeRuntimeFlag(): BridgeRuntimeFlag | null {
  const raw = (globalThis as { __LANG_CORE_BRIDGE__?: unknown }).__LANG_CORE_BRIDGE__;
  if (!raw || typeof raw !== 'object') return null;
  return raw as BridgeRuntimeFlag;
}

export function isLocalBridgeAvailable(): boolean {
  return import.meta.env.DEV || readBridgeRuntimeFlag() !== null;
}

export function isPetBridgeAvailable(): boolean {
  const flag = readBridgeRuntimeFlag();
  return import.meta.env.DEV || flag?.pet === true;
}

export function isAgentDriverBridgeAvailable(): boolean {
  const flag = readBridgeRuntimeFlag();
  return import.meta.env.DEV || flag?.agentDriver === true;
}
