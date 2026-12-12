/**
 * Per-character persistence keys.
 *
 * Accessories and the stage arrangement describe a specific rig: an accessory
 * placed on one character lands in the wrong spot on another, and a stage
 * layout tuned for one silhouette rarely fits the next. So both are stored per
 * character, with the old un-scoped key kept readable for the default one.
 */

export const WORN_STORAGE_KEY = 'live2d-studio-worn-accessories';
export const CAST_STORAGE_KEY = 'live2d-studio-stage-cast';
export const CHARACTER_STORAGE_KEY = 'live2d-studio-character';

export function scopedKey(base: string, characterId: string): string {
  return `${base}:${characterId}`;
}

export function wornStorageKey(characterId: string): string {
  return scopedKey(WORN_STORAGE_KEY, characterId);
}

export function castStorageKey(characterId: string): string {
  return scopedKey(CAST_STORAGE_KEY, characterId);
}

/** Scoped value first, legacy value second; null when neither exists. */
export function readScoped(
  storage: Pick<Storage, 'getItem'> | null,
  base: string,
  characterId: string
): string | null {
  if (!storage) return null;
  const scoped = storage.getItem(scopedKey(base, characterId));
  if (scoped !== null) return scoped;
  return storage.getItem(base);
}

export function writeScoped(
  storage: Pick<Storage, 'setItem'> | null,
  base: string,
  characterId: string,
  value: string
): void {
  if (!storage) return;
  storage.setItem(scopedKey(base, characterId), value);
}
