import React, { useEffect, useRef } from 'react';
import { variantFor, type SceneDef } from '../stage/sceneLayers';

/**
 * Draws a layered scene behind the stage.
 *
 * Two motions, both small:
 *   - parallax follows the pointer, each layer by its own depth, so the room
 *     shifts a little as the user moves around the stage;
 *   - an idle drift keeps the scene alive when nobody is moving, at a slower
 *     speed for the far layer than for the near one.
 *
 * The layers are oversized by a few percent so neither motion can ever show an
 * edge of the picture.
 */
export const SceneLayers: React.FC<{ scene: SceneDef; active: boolean }> = ({ scene, active }) => {
  const root = useRef<HTMLDivElement | null>(null);
  const [aspect, setAspect] = React.useState(1);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const frame = useRef<number | undefined>(undefined);

  useEffect(() => {
    const el = root.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      if (box.width > 0) setAspect(box.height / box.width);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    const onMove = (event: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      target.current = {
        x: (event.clientX / w - 0.5) * 2,
        y: (event.clientY / h - 0.5) * 2,
      };
    };
    const tick = () => {
      const t = target.current;
      const c = current.current;
      c.x += (t.x - c.x) * 0.06;
      c.y += (t.y - c.y) * 0.06;
      const el = root.current;
      if (el) {
        el.style.setProperty('--scene-px', c.x.toFixed(4));
        el.style.setProperty('--scene-py', c.y.toFixed(4));
      }
      frame.current = window.requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    frame.current = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, [active]);

  const variant = variantFor(scene, aspect);

  return (
    <div
      ref={root}
      className="scene-layers"
      aria-hidden="true"
      data-scene={scene.id}
      data-art={variant === scene.portrait ? 'portrait' : 'landscape'}
    >
      {variant.layers.map((layer, i) => (
        <div
          key={layer.src}
          className="scene-layer"
          data-depth={layer.depth}
          style={{
            backgroundImage: `url("${layer.src}")`,
            // each layer travels depth * 14px at full deflection
            transform: `translate3d(calc(var(--scene-px, 0) * ${(layer.depth * 10).toFixed(2)}px), calc(var(--scene-py, 0) * ${(layer.depth * 7).toFixed(2)}px), 0) scale(1.0)`,
            animationDelay: `${i * -4.5}s`,
            animationDuration: `${26 - i * 4}s`,
          }}
        />
      ))}
    </div>
  );
};
