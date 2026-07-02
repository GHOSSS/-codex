/* eslint-disable react/no-unknown-property */
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { MeshTransmissionMaterial } from '@react-three/drei';
import { useEffect, useMemo, useRef } from 'react';
import './FluidGlass.css';

function CursorLens({
  scale = 0.56,
  ior = 1.24,
  thickness = 0.55,
  chromaticAberration = 0.16,
  anisotropy = 0.04,
}) {
  const groupRef = useRef(null);
  const lensRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const currentRef = useRef(new THREE.Vector3(0, 0, 0));
  const velocityRef = useRef(new THREE.Vector2(0, 0));
  const { camera, viewport } = useThree();
  const accent = useMemo(() => new THREE.Color('#e1322b'), []);
  const cyan = useMemo(() => new THREE.Color('#14d8e3'), []);

  useEffect(() => {
    const handlePointerMove = (event) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.active = true;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const lens = lensRef.current;
    if (!group || !lens) return;

    const view = viewport.getCurrentViewport(camera, [0, 0, 0]);
    const pointer = pointerRef.current;
    const target = new THREE.Vector3((pointer.x * view.width) / 2, (pointer.y * view.height) / 2, 0);
    const current = currentRef.current;
    const beforeX = current.x;
    const beforeY = current.y;

    current.lerp(target, pointer.active ? 0.13 : 0.04);
    velocityRef.current.set(current.x - beforeX, current.y - beforeY);

    group.position.copy(current);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, velocityRef.current.x * -0.7, 0.08);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, velocityRef.current.y * 0.4, 0.08);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, velocityRef.current.x * 0.3, 0.08);

    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.018;
    lens.scale.setScalar(scale * pulse);

    group.children.forEach((child, index) => {
      if (child.material?.opacity != null) {
        child.material.opacity = index === 1 ? 0.42 : 0.28;
      }
    });
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <mesh ref={lensRef} scale={scale}>
        <sphereGeometry args={[1, 64, 32]} />
        <MeshTransmissionMaterial
          backside
          transparent
          samples={8}
          resolution={256}
          transmission={1}
          roughness={0.08}
          color="#ffffff"
          attenuationColor="#ffffff"
          attenuationDistance={0.6}
          ior={ior}
          thickness={thickness}
          anisotropy={anisotropy}
          chromaticAberration={chromaticAberration}
        />
      </mesh>
      <mesh scale={[scale * 1.04, scale * 1.04, scale * 0.12]}>
        <torusGeometry args={[1, 0.012, 12, 96]} />
        <meshBasicMaterial color={accent} transparent opacity={0.28} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh scale={[scale * 0.84, scale * 0.84, scale * 0.12]} rotation-z={Math.PI / 5}>
        <torusGeometry args={[1, 0.008, 12, 96, Math.PI * 1.35]} />
        <meshBasicMaterial color={cyan} transparent opacity={0.42} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

export default function FluidGlass({ className = '', lensProps = {} }) {
  return (
    <div className={`fluid-glass-layer ${className}`} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.6]}
      >
        <ambientLight intensity={0.55} />
        <pointLight position={[2, 3, 4]} intensity={12} color="#ffffff" />
        <pointLight position={[-3, -2, 3]} intensity={8} color="#e1322b" />
        <CursorLens {...lensProps} />
      </Canvas>
    </div>
  );
}
