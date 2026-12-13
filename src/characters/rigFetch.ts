/**
 * Character JSON must never be served stale.
 *
 * `rig.json` is fetched at runtime, so a browser or edge cache holding an old copy keeps an art or
 * rig fix invisible even after a hard refresh. Every character-pack fetch revalidates with the
 * origin (`cache: 'no-cache'` still allows a 304, so an unchanged rig costs one round trip).
 */
export const RIG_FETCH_INIT: RequestInit = { cache: 'no-cache' };
