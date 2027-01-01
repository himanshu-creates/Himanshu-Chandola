import { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const ARROW_Z_POSITIONS = [8.2, 6.4, 4.6, 2.8, 1.0, -0.8, -2.6, -4.4];
const FLOOR_Y = -1.75 + 0.022;

/**
 * Generates a subtle hand-drawn double-stroke pencil chevron pointing forward (-Z).
 */
function createSketchArrowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Soft warm paper halo underneath so pencil lines stay legible over plank seams
  ctx.strokeStyle = 'rgba(250, 248, 243, 0.85)';
  ctx.lineWidth = 32;
  ctx.beginPath();
  ctx.moveTo(76, 198);
  ctx.quadraticCurveTo(170, 122, 256, 56);
  ctx.quadraticCurveTo(342, 122, 436, 198);
  ctx.stroke();

  // Primary graphite stroke with subtle natural curve
  ctx.strokeStyle = 'rgba(26, 26, 24, 0.96)';
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(76, 198);
  ctx.quadraticCurveTo(170, 122, 256, 56);
  ctx.quadraticCurveTo(342, 122, 436, 198);
  ctx.stroke();

  // Secondary slight offset sketch pass for authentic hand-drawn feel
  ctx.strokeStyle = 'rgba(26, 26, 24, 0.58)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(92, 208);
  ctx.quadraticCurveTo(178, 134, 258, 68);
  ctx.quadraticCurveTo(336, 132, 420, 206);
  ctx.stroke();

  // Subtle trailing feather dashes down the center
  ctx.strokeStyle = 'rgba(26, 26, 24, 0.42)';
  ctx.lineWidth = 6;
  ctx.setLineDash([16, 16]);
  ctx.beginPath();
  ctx.moveTo(256, 98);
  ctx.lineTo(256, 224);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * FloorGuidanceArrows
 * Hand-drawn directional pencil arrows placed flat on the 3D corridor floor.
 * Animates sequentially to create a subtle travelling-forward wave.
 */
const FloorGuidanceArrows = () => {
  const { camera } = useThree();
  const matRefs = useRef([]);
  const reducedMotionRef = useRef(false);

  const texture = useMemo(() => createSketchArrowTexture(), []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onChange = (e) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
      texture.dispose();
    };
  }, [texture]);

  useFrame((state) => {
    const camZ = camera.position.z;
    // Fade arrows down cleanly once visitor walks well past the corridor intro
    const corridorPresence = THREE.MathUtils.clamp((camZ + 12) / 14, 0, 1);
    const t = state.clock.getElapsedTime();

    matRefs.current.forEach((mat, idx) => {
      if (!mat) return;
      const arrowZ = ARROW_Z_POSITIONS[idx];
      // Don't pop right beneath the camera lens
      const nearFade = THREE.MathUtils.clamp((camZ - arrowZ - 1.2) / 2.2, 0, 1);
      // Natural depth softening further down the corridor
      const farFade = 1 - THREE.MathUtils.clamp(idx / (ARROW_Z_POSITIONS.length + 1), 0, 0.45);

      let pulse = 0.58;
      if (!reducedMotionRef.current) {
        // Sequential travelling-forward pulse (nearest arrow -> deeper arrows)
        const phase = t * 2.25 - idx * 0.72;
        const wave = Math.pow((Math.sin(phase) + 1) * 0.5, 1.9);
        pulse = 0.22 + wave * 0.58;
      }

      mat.opacity = pulse * corridorPresence * nearFade * farFade;
    });
  });

  return (
    <group name="floor-guidance-arrows">
      {ARROW_Z_POSITIONS.map((z, idx) => {
        const width = 1.08 + idx * 0.04;
        const depth = width * 0.5;
        return (
          <mesh
            key={z}
            position={[0, FLOOR_Y, z]}
            rotation={[-Math.PI / 2, 0, 0]}
            renderOrder={2}
          >
            <planeGeometry args={[width, depth]} />
            <meshBasicMaterial
              ref={(el) => {
                matRefs.current[idx] = el;
              }}
              map={texture}
              transparent
              opacity={0.3}
              depthWrite={false}
              polygonOffset
              polygonOffsetFactor={-1}
              polygonOffsetUnits={-1}
            />
          </mesh>
        );
      })}
    </group>
  );
};

export default FloorGuidanceArrows;
