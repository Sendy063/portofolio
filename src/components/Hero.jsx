import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function Model3D() {
  const modelRef = useRef();

  useFrame(() => {
    if (modelRef.current) {
      modelRef.current.rotation.y += 0.005;
      modelRef.current.rotation.x += 0.002;
    }
  });

  return (
      <mesh ref={modelRef}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="#52542F" />
      </mesh>
  );
}

function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden section-padding">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Suspense fallback={null}>
            <Model3D />
          </Suspense>
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>
      <div className="text-center text-secondary z-10 max-w-4xl px-4">
        <h1 className="text-7xl md:text-8xl font-extrabold mb-6 gradient-text animate-pulse">
          Halo, Saya Sendy Setyawan
        </h1>
        <p className="text-xl text-white md:text-2xl mb-8 text-primary font-light">
          Mahasiswa Informatika | Pengembang Web & Desainer UI/UX
        </p>
        <div className="flex justify-center space-x-4">
          <button className="btn-primary">
            Jelajahi Proyek
          </button>
          <button className="btn-secondary">
            Hubungi Saya
          </button>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default Hero;
