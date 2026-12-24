/**
 * Dev-only part hiding for diagnosis: `?hide=face_hair_front,face_base`.
 *
 * It is a client render switch only. It never writes the rig file, it does
 * nothing when the parameter is absent, and it is ignored in stream/OBS mode so
 * a capture URL can never carry it into a recording.
 */
export function parseHiddenPartIds(search: string): string[] {
  const params = new URLSearchParams(search);
  const stream = params.get('stream');
  if (stream === '1' || stream === 'true') return [];
  const raw = params.get('hide');
  if (!raw) return [];
  const seen = new Set<string>();
  for (const piece of raw.split(',')) {
    const id = piece.trim();
    if (id) seen.add(id);
  }
  return [...seen];
}

/** Returns the same object when nothing changed, so React can skip the update. */
export function hidePartStates<T extends { visible: boolean }>(
  states: Record<string, T>,
  ids: readonly string[]
): Record<string, T> {
  if (ids.length === 0) return states;
  let changed = false;
  const next: Record<string, T> = { ...states };
  for (const id of ids) {
    const current = next[id];
    if (!current || !current.visible) continue;
    next[id] = { ...current, visible: false };
    changed = true;
  }
  return changed ? next : states;
}
