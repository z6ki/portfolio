import { useRef, useMemo } from 'react';
import { Canvas, useFrame, type MeshProps } from '@react-three/fiber';
import { Float, Stars, Environment, Lightformer, MeshDistortMaterial, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

function SpinningIcosahedron() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.25;
      mesh.current.rotation.y += delta * 0.35;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={mesh} castShadow>
        <icosahedronGeometry args={[1.4, 0]} />
        <MeshDistortMaterial
          color="#22cdff"
          emissive="#0891b2"
          emissiveIntensity={0.35}
          roughness={0.18}
          metalness={0.85}
          distort={0.32}
          speed={2.4}
        />
      </mesh>
    </Float>
  );
}

function GlassTorus() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.18;
      mesh.current.rotation.y -= delta * 0.22;
    }
  });
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.6}>
      <mesh ref={mesh} position={[2.6, 0.8, -1.5]} scale={0.55}>
        <torusKnotGeometry args={[1, 0.32, 180, 24]} />
        <MeshTransmissionMaterial
          thickness={1.4}
          roughness={0.05}
          transmission={1}
          ior={1.35}
          chromaticAberration={0.06}
          color="#9be8ff"
          background={new THREE.Color('#05060a')}
        />
      </mesh>
    </Float>
  );
}

function MetalBox(props: MeshProps) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.4;
      mesh.current.rotation.z += delta * 0.3;
    }
  });
  return (
    <Float speed={2.2} rotationIntensity={0.8} floatIntensity={2}>
      <mesh ref={mesh} {...props}>
        <boxGeometry args={[0.7, 0.7, 0.7]} />
        <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.25} metalness={0.9} roughness={0.2} />
      </mesh>
    </Float>
  );
}

function SmallOctahedron(props: MeshProps) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.6;
    }
  });
  return (
    <Float speed={1.8} rotationIntensity={1} floatIntensity={2.2}>
      <mesh ref={mesh} {...props}>
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial color="#5fe0ff" emissive="#22cdff" emissiveIntensity={0.4} metalness={0.6} roughness={0.25} />
      </mesh>
    </Float>
  );
}

function ParticleField() {
  const count = 320;
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.04;
      ref.current.rotation.x += delta * 0.015;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#5fe0ff" transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 6], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 6, 4]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-6, -3, -4]} intensity={1.2} color="#22cdff" />
      <pointLight position={[4, -2, 3]} intensity={0.8} color="#fbbf24" />

      <SpinningIcosahedron />
      <GlassTorus />
      <MetalBox position={[-2.9, -1.1, -0.5]} />
      <MetalBox position={[2.2, -1.6, 0.6]} scale={0.65} />
      <SmallOctahedron position={[-2.4, 1.7, 0.2]} />
      <SmallOctahedron position={[3.1, 1.9, -1]} scale={0.7} />
      <ParticleField />
      <Stars radius={50} depth={30} count={1200} factor={4} saturation={0} fade speed={1} />
      {/* Built in the browser: a preset would download its HDR from a third-party host. */}
      <Environment resolution={128}>
        <Lightformer intensity={3} position={[0, 5, -4]} scale={[10, 4, 1]} />
        <Lightformer intensity={2} color="#22cdff" position={[-6, 0, 2]} scale={[4, 8, 1]} />
        <Lightformer intensity={2} color="#fbbf24" position={[6, -1, 2]} scale={[4, 6, 1]} />
      </Environment>
    </Canvas>
  );
}
