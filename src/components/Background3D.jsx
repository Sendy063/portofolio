import React, { useRef, Suspense } from 'react';
import { useFrame, Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

function FloatingParticles() {
  const particlesRef = useRef();

  useFrame(() => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.003;
      particlesRef.current.rotation.x += 0.001;
    }
  });

  const particles = [];
  for (let i = 0; i < 100; i++) {
    const x = (Math.random() - 0.5) * 40;
    const y = (Math.random() - 0.5) * 40;
    const z = (Math.random() - 0.5) * 40;
    particles.push(
      <mesh key={i} position={[x, y, z]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial
          color={`hsl(${Math.random() * 360}, 70%, 60%)`}
          transparent
          opacity={0.6}
        />
      </mesh>
    );
  }

  return <group ref={particlesRef}>{particles}</group>;
}

function FloatingCubes() {
  const cubesRef = useRef();

  useFrame(() => {
    if (cubesRef.current) {
      cubesRef.current.rotation.y += 0.0005;
    }
  });

  const cubes = [];
  for (let i = 0; i < 20; i++) {
    const x = (Math.random() - 0.5) * 30;
    const y = (Math.random() - 0.5) * 30;
    const z = (Math.random() - 0.5) * 30;
    cubes.push(
      <mesh key={i} position={[x, y, z]}>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial
          color={`hsl(${Math.random() * 360}, 70%, 60%)`}
          transparent
          opacity={0.7}
        />
      </mesh>
    );
  }

  return <group ref={cubesRef}>{cubes}</group>;
}

function FloatingTorus() {
  const torusRef = useRef();

  useFrame(() => {
    if (torusRef.current) {
      torusRef.current.rotation.x += 0.004;
      torusRef.current.rotation.y += 0.002;
    }
  });

  const tori = [];
  for (let i = 0; i < 5; i++) {
    const x = (Math.random() - 0.5) * 25;
    const y = (Math.random() - 0.5) * 25;
    const z = (Math.random() - 0.5) * 25;
    tori.push(
      <mesh key={i} position={[x, y, z]}>
        <torusGeometry args={[0.5, 0.2, 8, 16]} />
        <meshStandardMaterial
          color={`hsl(${Math.random() * 360}, 70%, 60%)`}
          transparent
          opacity={0.5}
        />
      </mesh>
    );
  }

  return <group ref={torusRef}>{tori}</group>;
}

function Background3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        style={{ background: 'linear-gradient(135deg, #000000 0%, #1a0033 50%, #000000 100%)' }}
      >
        <ambientLight intensity={0.1} color="#ff00ff" />
        <pointLight position={[10, 10, 10]} intensity={1.2} color="#00ffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#ff0080" />
        <directionalLight position={[0, 10, 5]} intensity={0.5} color="#ff4500" />
        <Suspense fallback={null}>
          <FloatingParticles />
          <FloatingCubes />
          <FloatingTorus />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
}

export default Background3D;
