import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function StylusPen(props: any) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group ref={group} {...props} dispose={null}>
      {/* Pen Body */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 3, 32]} />
        <meshStandardMaterial color="#ffffff" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Pen Tip */}
      <mesh position={[0, -1.7, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[0.08, 0.4, 32]} />
        <meshStandardMaterial color="#FF5A1F" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Pen Cap / Top */}
      <mesh position={[0, 1.55, 0]} castShadow>
        <sphereGeometry args={[0.08, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#FF5A1F" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Accent Ring */}
      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[0.082, 0.082, 0.05, 32]} />
        <meshStandardMaterial color="#222" metalness={1} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Fallback() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-8 text-center">
      <img
        src={`${import.meta.env.BASE_URL}stuff-logo.png`}
        alt="Stuff.Jo"
        className="w-24 h-24 object-contain opacity-90"
      />
      <p className="max-w-xs text-sm text-gray-500">
        Your browser doesn't support 3D preview. Explore the full collection below.
      </p>
    </div>
  );
}

export default function ModelViewer() {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setSupported(detectWebGL());
  }, []);

  return (
    <div className="w-full h-[500px] md:h-[600px] relative bg-gradient-to-b from-gray-50 to-white rounded-3xl overflow-hidden border border-gray-100 shadow-xl shadow-gray-200/50">
      {supported === false ? (
        <Fallback />
      ) : supported === true ? (
        <WebGLErrorBoundary fallback={<Fallback />}>
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />

            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
              <StylusPen rotation={[0, 0, -Math.PI / 6]} />
            </Float>

            <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
            <Environment preset="city" />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
          </Canvas>
        </WebGLErrorBoundary>
      ) : null}
      <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
        <p className="text-sm text-gray-400 font-medium tracking-widest uppercase">Interactive 3D Preview</p>
      </div>
    </div>
  );
}
