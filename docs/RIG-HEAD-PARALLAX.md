# Rig head parallax (`headParallax`)

## Why this field exists

Every head layer is deformed with a depth factor when the head turns. The factor used to be a
hard-coded table of *role* values inside `src/engine/webglRenderer.ts`:

| Role | Factor (x, y) |
| --- | --- |
| `face_base` | 0.42 * chinLock, 0.36 * chinLock |
| `FACE_EXTRA` | 0.45, 0.38 |
| nose | 0.88, 0.78 |
| eye roles | 0.72 – 0.76 |
| mouth roles | 0.72 – 0.77 |
| `hair_bangs` | 0.88, 0.82 plus a physics sway of up to 15 canvas px at the tips |

That is a parallax depth effect: features that should read as closer to the camera travel further
than the face itself. It works when the overlays are *drawn art* that has room to slide.

It does not work when the overlays are **duplicates of pixels the base already paints**. In the
Soltan pack every face overlay is a cut of the same drawing that `face_base` carries in full, so
`face_base` moves at 0.42 while its copies move at 0.72 – 0.88. On a real head turn the copy slides
off the thing it copies and the base's own skin shows in the gap: a pale band above the hairline at
pitch, a pale patch under the lip, a gap at the ear.

## The field

```json
{ "id": "eye_L_iris", "headParallax": [0.42, 0.36], ... }
```

- Optional, per part, two numbers: the x and y depth factor to use instead of the role's own.
- Absent means the role default. A rig without the field renders exactly as before, which is why
  every other pack in this repo is unaffected.
- It only replaces the factor. The role still does everything else it did: eyes still blink, smile
  and squash, the mouth still shapes the visemes, the bangs still follow their own pass.

## Soltan's mapping

`public/characters/soltan/rig.json` sets `"headParallax": [0.42, 0.36]` (face_base's own numbers) on
every part that is a duplicate of the base: `face_nose`, all `eye_*`, all `brow_*`, all `mouth_*`,
and `face_hair_front`.

Two parts were also renamed, because their roles carried behaviour Soltan must not have:

| Old id | New id | Reason |
| --- | --- | --- |
| `hair_bangs` | `face_hair_front` | the `hair_bangs` role adds a physics sway on top of the transform. The character's rule is that hair is part of the head, with no movement and no hair physics, so the part must not be a `hair_bangs` layer at all. |
| `nose` | `face_nose` | keeps the part in the face family instead of the nose role, so the override is the only thing that decides how it moves. The nose role does nothing else. |

Do not rename the eye or mouth parts to get the same effect: their roles carry the blink and the
viseme shaping, and renaming them would silently stop the eyes blinking and the mouth speaking.
Use `headParallax` for those.

### `face_hair_front` is hidden

Soltan's rig sets `"visible": false` on `face_hair_front`. It is a duplicated forehead layer, a cut
of what `face_base` already carries in full: it contributes nothing at rest, and once the head
pitches it draws a second hairline above the real one, a thin band at pitch 15 and a wide one at 30.

It is hidden rather than deleted, so the texture is untouched and `headParallax` stays on it: it can
be re-cut and switched back on if the hairline ever needs it.
