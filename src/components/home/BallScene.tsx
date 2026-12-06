import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { CanvasTexture, IcosahedronGeometry, SRGBColorSpace, Vector3, type Mesh } from 'three';

// The twelve vertices and twenty face centres define the panels of a football.
function panelTexture() {
  const ico = new IcosahedronGeometry(1, 0);
  const points = ico.getAttribute('position');
  const corners: Vector3[] = [];
  const faces: Vector3[] = [];
  for (let i = 0; i < points.count; i += 3) {
    const centre = new Vector3();
    for (let j = 0; j < 3; j++) {
      const v = new Vector3().fromBufferAttribute(points, i + j);
      centre.add(v);
      if (!corners.some(other => other.distanceToSquared(v) < 0.0001)) corners.push(v);
    }
    faces.push(centre.normalize());
  }
  ico.dispose();
  const panels = [...corners, ...faces];
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;
  const pixels = ctx.createImageData(canvas.width, canvas.height);
  const normal = new Vector3();
  for (let y = 0; y < canvas.height; y++) {
    const lat = Math.PI * (y + 0.5) / canvas.height;
    for (let x = 0; x < canvas.width; x++) {
      const lon = 2 * Math.PI * (x + 0.5) / canvas.width;
      normal.set(-Math.cos(lon) * Math.sin(lat), Math.cos(lat), Math.sin(lon) * Math.sin(lat));
      let best = -2, second = -2, index = 0;
      panels.forEach((v, k) => {
        const d = normal.dot(v) - (k < corners.length ? 0.02 : 0);
        if (d > best) { second = best; best = d; index = k; }
        else second = Math.max(second, d);
      });
      const colour = best - second < 0.005 ? [93,110,128] :
        index < corners.length ? [16,54,94] : index % 7 === 0 ? [250,194,44] : [230,235,239];
      pixels.data.set([...colour,255], (y * canvas.width + x) * 4);
    }
  }
  ctx.putImageData(pixels, 0, 0);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function Ball() {
  const mesh = useRef<Mesh>(null);
  const elapsed = useRef(0);
  const texture = useMemo(panelTexture, []);
  useEffect(() => () => texture.dispose(), [texture]);
  useFrame(({ invalidate }, dt) => {
    elapsed.current += Math.min(dt, .05);
    if (!mesh.current || elapsed.current > 1.5) return;
    mesh.current.rotation.y += Math.min(dt, .05) * (1.5 - elapsed.current);
    invalidate();
  });
  return <mesh ref={mesh} rotation={[.24,.4,-.23]}><sphereGeometry args={[1,40,28]} />
    <meshStandardMaterial map={texture} roughness={.75} /></mesh>;
}

export default function BallScene() {
  return <Canvas frameloop="demand" dpr={[1,1.5]} camera={{ position: [0,0,3.8], fov: 36 }}
    gl={{ alpha: true, antialias: true }} fallback={null}>
    <ambientLight intensity={1.35} /><directionalLight position={[-3,4,5]} intensity={2} /><Ball />
  </Canvas>;
}
