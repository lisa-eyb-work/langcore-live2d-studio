import type { IncomingMessage, ServerResponse } from 'node:http';
import type { PluginOption } from 'vite';

export interface VtsBridgeController {
  middleware(req: IncomingMessage, res: ServerResponse, next: () => void): void;
  close(): void;
}

export declare function createBridgeController(): VtsBridgeController;

export declare function vtsIphoneBridgePlugin(): PluginOption;
