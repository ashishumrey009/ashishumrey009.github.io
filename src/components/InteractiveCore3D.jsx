import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const EngineeringCore = ({ accentHex, wireframe, boost, dragVelocity, isDragging }) => {
  const groupRef = useRef(null);
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const pointsRef = useRef(null);

  const particlePositions = useMemo(() => {
    const count = 180;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.65 + Math.random() * 0.65;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const mult = boost ? 2.4 : 1;

    if (groupRef.current) {
      groupRef.current.rotation.y += dragVelocity.current.x;
      groupRef.current.rotation.x += dragVelocity.current.y;
      if (!isDragging.current) {
        dragVelocity.current.x *= 0.92;
        dragVelocity.current.y *= 0.92;
      }
    }
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.32 * mult;
      outerRef.current.rotation.x += delta * 0.14 * mult;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.55 * mult;
      innerRef.current.rotation.z += delta * 0.25 * mult;
      const s = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.05;
      innerRef.current.scale.set(s, s, s);
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.4 * mult;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= delta * 0.35 * mult;
    if (pointsRef.current) pointsRef.current.rotation.y -= delta * 0.12 * mult;
  });

  const color = useMemo(() => new THREE.Color(accentHex), [accentHex]);

  return (
    <group ref={groupRef}>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.28}
          wireframe={wireframe}
          roughness={0.25}
          metalness={0.75}
        />
      </mesh>

      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.56, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={color}
          emissiveIntensity={0.65}
          roughness={0.15}
          metalness={0.9}
        />
      </mesh>

      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[1.42, 0.014, 16, 100]} />
        <meshBasicMaterial color={color} transparent opacity={0.65} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, -0.4, 0]}>
        <torusGeometry args={[1.62, 0.01, 16, 100]} />
        <meshBasicMaterial color="#94A3B8" transparent opacity={0.35} />
      </mesh>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color={color} size={0.032} transparent opacity={0.7} sizeAttenuation />
      </points>
    </group>
  );
};

const InteractiveCore3D = ({ accentHex = '#C8FF00' }) => {
  const [wireframe, setWireframe] = useState(true);
  const [boost, setBoost] = useState(false);
  const isDragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const dragVelocity = useRef({ x: 0, y: 0 });

  return (
    <div className="core3d-wrap">
      <div
        className="core3d-canvas-box"
        style={{ touchAction: 'none' }}
        onPointerDown={(e) => {
          isDragging.current = true;
          lastPos.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerMove={(e) => {
          if (!isDragging.current) return;
          const dx = e.clientX - lastPos.current.x;
          const dy = e.clientY - lastPos.current.y;
          dragVelocity.current = { x: dx * 0.008, y: dy * 0.008 };
          lastPos.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={() => { isDragging.current = false; }}
        onPointerLeave={() => { isDragging.current = false; }}
      >
        <Canvas camera={{ position: [0, 0, 4.1], fov: 44 }} dpr={[1, 2]}>
          <ambientLight intensity={0.45} />
          <pointLight position={[4, 4, 4]} intensity={1.4} color={accentHex} />
          <pointLight position={[-4, -3, -2]} intensity={0.6} color="#ffffff" />
          <EngineeringCore
            accentHex={accentHex}
            wireframe={wireframe}
            boost={boost}
            dragVelocity={dragVelocity}
            isDragging={isDragging}
          />
        </Canvas>
      </div>

      <div className="core3d-controls">
        <button
          type="button"
          onClick={() => setWireframe((w) => !w)}
          className={`globe-city-btn${wireframe ? ' active' : ''}`}
        >
          {wireframe ? 'Wireframe: ON' : 'Solid Mesh'}
        </button>
        <button
          type="button"
          onClick={() => setBoost((b) => !b)}
          className={`globe-city-btn${boost ? ' active' : ''}`}
        >
          {boost ? 'Overdrive: 2.4×' : 'Overdrive: 1×'}
        </button>
      </div>

      <div className="globe-drag-hint">
        <span>Drag to spin WebGL core · Toggle mesh &amp; overdrive</span>
      </div>
    </div>
  );
};

export default InteractiveCore3D;
