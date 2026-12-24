/**
 * Layered stage scenes.
 *
 * A scene is not one picture: it is a far wall, the furniture on it and the
 * floor in front, each moving a different amount. The avatar stands between the
 * mid layer and the near layer, so the room reads as depth rather than a
 * backdrop pasted behind a figure.
 *
 * `depth` is how far the layer travels at full pointer deflection: 0 does not
 * move, 1 travels the whole parallax range.
 */
export interface SceneLayer {
  src: string;
  depth: number;
}

export interface SceneVariant {
  /** Shown as the still behind the scene, and used when motion is off. */
  poster: string;
  layers: SceneLayer[];
}

export interface SceneDef extends SceneVariant {
  id: string;
  label: string;
  /**
   * The 9:16 art direction, composed for a tall stage rather than cropped from
   * the wide one: its own panel spacing, its own shelf position, its own floor
   * line. Used when the stage is taller than it is wide.
   */
  portrait?: SceneVariant;
}

/** How tall the stage must be, relative to its width, before portrait art wins. */
const PORTRAIT_ASPECT = 1.05;

/** The art direction that fits a stage of this aspect ratio (height / width). */
export function variantFor(scene: SceneDef, aspect: number): SceneVariant {
  if (scene.portrait && aspect >= PORTRAIT_ASPECT) return scene.portrait;
  return { poster: scene.poster, layers: scene.layers };
}

export const SCENES: SceneDef[] = [
  {
    id: 'scene-studio',
    label: 'Stream studio',
    poster: './scenes/studio_full.png',
    layers: [
      { src: './scenes/studio_far.png', depth: 0.22 },
      { src: './scenes/studio_mid.png', depth: 0.62 },
      { src: './scenes/studio_near.png', depth: 1.0 },
    ],
    portrait: {
      poster: './scenes/studio_port_full.png',
      layers: [
        { src: './scenes/studio_port_far.png', depth: 0.22 },
        { src: './scenes/studio_port_mid.png', depth: 0.62 },
        { src: './scenes/studio_port_near.png', depth: 1.0 },
      ],
    },
  },
  {
    id: 'scene-studio-light',
    label: 'Stream studio (OBS light)',
    poster: './scenes/studio_light.png',
    layers: [
      { src: './scenes/studio_light_far.png', depth: 0.22 },
      { src: './scenes/studio_light_mid.png', depth: 0.62 },
      { src: './scenes/studio_light_near.png', depth: 1.0 },
    ],
    portrait: {
      poster: './scenes/studio_light_port_full.png',
      layers: [
        { src: './scenes/studio_light_port_far.png', depth: 0.22 },
        { src: './scenes/studio_light_port_mid.png', depth: 0.62 },
        { src: './scenes/studio_light_port_near.png', depth: 1.0 },
      ],
    },
  },
  {
    id: 'scene-teaching',
    label: 'Teaching room',
    poster: './scenes/teaching_wide_flat.png',
    layers: [
      { src: './scenes/teaching_wide_far.png', depth: 0.22 },
      { src: './scenes/teaching_wide_mid.png', depth: 0.62 },
      { src: './scenes/teaching_wide_near.png', depth: 1.0 },
    ],
    portrait: {
      poster: './scenes/teaching_port_flat.png',
      layers: [
        { src: './scenes/teaching_port_far.png', depth: 0.22 },
        { src: './scenes/teaching_port_mid.png', depth: 0.62 },
        { src: './scenes/teaching_port_near.png', depth: 1.0 },
      ],
    },
  },
  {
    id: 'scene-teaching-light',
    label: 'Teaching room (OBS light)',
    poster: './scenes/teaching_wide_light_flat.png',
    layers: [
      { src: './scenes/teaching_wide_light_far.png', depth: 0.22 },
      { src: './scenes/teaching_wide_light_mid.png', depth: 0.62 },
      { src: './scenes/teaching_wide_light_near.png', depth: 1.0 },
    ],
    portrait: {
      poster: './scenes/teaching_port_light_flat.png',
      layers: [
        { src: './scenes/teaching_port_light_far.png', depth: 0.22 },
        { src: './scenes/teaching_port_light_mid.png', depth: 0.62 },
        { src: './scenes/teaching_port_light_near.png', depth: 1.0 },
      ],
    },
  },
  {
    id: 'scene-home',
    label: 'Home desk',
    poster: './scenes/home_wide_flat.png',
    layers: [
      { src: './scenes/home_wide_far.png', depth: 0.22 },
      { src: './scenes/home_wide_mid.png', depth: 0.62 },
      { src: './scenes/home_wide_near.png', depth: 1.0 },
    ],
    portrait: {
      poster: './scenes/home_port_flat.png',
      layers: [
        { src: './scenes/home_port_far.png', depth: 0.22 },
        { src: './scenes/home_port_mid.png', depth: 0.62 },
        { src: './scenes/home_port_near.png', depth: 1.0 },
      ],
    },
  },
  {
    id: 'scene-home-light',
    label: 'Home desk (OBS light)',
    poster: './scenes/home_wide_light_flat.png',
    layers: [
      { src: './scenes/home_wide_light_far.png', depth: 0.22 },
      { src: './scenes/home_wide_light_mid.png', depth: 0.62 },
      { src: './scenes/home_wide_light_near.png', depth: 1.0 },
    ],
    portrait: {
      poster: './scenes/home_port_light_flat.png',
      layers: [
        { src: './scenes/home_port_light_far.png', depth: 0.22 },
        { src: './scenes/home_port_light_mid.png', depth: 0.62 },
        { src: './scenes/home_port_light_near.png', depth: 1.0 },
      ],
    },
  },
  {
    id: 'scene-brand',
    label: 'EYB Tech brand',
    poster: './scenes/brand_wide_flat.png',
    layers: [
      { src: './scenes/brand_wide_far.png', depth: 0.22 },
      { src: './scenes/brand_wide_mid.png', depth: 0.62 },
      { src: './scenes/brand_wide_near.png', depth: 1.0 },
    ],
    portrait: {
      poster: './scenes/brand_port_flat.png',
      layers: [
        { src: './scenes/brand_port_far.png', depth: 0.22 },
        { src: './scenes/brand_port_mid.png', depth: 0.62 },
        { src: './scenes/brand_port_near.png', depth: 1.0 },
      ],
    },
  },
  {
    id: 'scene-brand-light',
    label: 'EYB Tech brand (OBS light)',
    poster: './scenes/brand_wide_light_flat.png',
    layers: [
      { src: './scenes/brand_wide_light_far.png', depth: 0.22 },
      { src: './scenes/brand_wide_light_mid.png', depth: 0.62 },
      { src: './scenes/brand_wide_light_near.png', depth: 1.0 },
    ],
    portrait: {
      poster: './scenes/brand_port_light_flat.png',
      layers: [
        { src: './scenes/brand_port_light_far.png', depth: 0.22 },
        { src: './scenes/brand_port_light_mid.png', depth: 0.62 },
        { src: './scenes/brand_port_light_near.png', depth: 1.0 },
      ],
    },
  },
  {
    id: 'scene-neon',
    label: 'Neon tech',
    poster: './scenes/neon_wide_flat.png',
    layers: [
      { src: './scenes/neon_wide_far.png', depth: 0.22 },
      { src: './scenes/neon_wide_mid.png', depth: 0.62 },
      { src: './scenes/neon_wide_near.png', depth: 1.0 },
    ],
    portrait: {
      poster: './scenes/neon_port_flat.png',
      layers: [
        { src: './scenes/neon_port_far.png', depth: 0.22 },
        { src: './scenes/neon_port_mid.png', depth: 0.62 },
        { src: './scenes/neon_port_near.png', depth: 1.0 },
      ],
    },
  },
  {
    id: 'scene-neon-light',
    label: 'Neon tech (OBS light)',
    poster: './scenes/neon_wide_light_flat.png',
    layers: [
      { src: './scenes/neon_wide_light_far.png', depth: 0.22 },
      { src: './scenes/neon_wide_light_mid.png', depth: 0.62 },
      { src: './scenes/neon_wide_light_near.png', depth: 1.0 },
    ],
    portrait: {
      poster: './scenes/neon_port_light_flat.png',
      layers: [
        { src: './scenes/neon_port_light_far.png', depth: 0.22 },
        { src: './scenes/neon_port_light_mid.png', depth: 0.62 },
        { src: './scenes/neon_port_light_near.png', depth: 1.0 },
      ],
    },
  },
  {
    id: 'scene-cafe',
    label: 'Cafe',
    poster: './scenes/cafe_wide_flat.png',
    layers: [
      { src: './scenes/cafe_wide_far.png', depth: 0.22 },
      { src: './scenes/cafe_wide_mid.png', depth: 0.62 },
      { src: './scenes/cafe_wide_near.png', depth: 1.0 },
    ],
    portrait: {
      poster: './scenes/cafe_port_flat.png',
      layers: [
        { src: './scenes/cafe_port_far.png', depth: 0.22 },
        { src: './scenes/cafe_port_mid.png', depth: 0.62 },
        { src: './scenes/cafe_port_near.png', depth: 1.0 },
      ],
    },
  },
  {
    id: 'scene-cafe-light',
    label: 'Cafe (OBS light)',
    poster: './scenes/cafe_light_wide_flat.png',
    layers: [
      { src: './scenes/cafe_light_wide_far.png', depth: 0.22 },
      { src: './scenes/cafe_light_wide_mid.png', depth: 0.62 },
      { src: './scenes/cafe_light_wide_near.png', depth: 1.0 },
    ],
    portrait: {
      poster: './scenes/cafe_light_port_flat.png',
      layers: [
        { src: './scenes/cafe_light_port_far.png', depth: 0.22 },
        { src: './scenes/cafe_light_port_mid.png', depth: 0.62 },
        { src: './scenes/cafe_light_port_near.png', depth: 1.0 },
      ],
    },
  },
];

/** The scene behind a background image URL, or null when it is a plain image. */
export function findSceneByUrl(url: string | null | undefined): SceneDef | null {
  if (!url) return null;
  return SCENES.find((scene) => scene.poster === url) ?? null;
}

/** The scene a picker id names. */
export function findSceneById(id: string | null | undefined): SceneDef | null {
  if (!id) return null;
  return SCENES.find((scene) => scene.id === id) ?? null;
}
