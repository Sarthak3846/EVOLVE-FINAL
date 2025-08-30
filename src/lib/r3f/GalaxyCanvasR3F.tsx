'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { GalaxyParticles } from './GalaxyParticles';

interface GalaxyCanvasR3FProps {
  pixelationIntensity?: number;
  reduceMotion?: boolean;
}

function GalaxyScene({ pixelationIntensity = 8, reduceMotion = false }: GalaxyCanvasR3FProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current && !reduceMotion) {
      // Slow swirl animation
      groupRef.current.rotation.y += 0.001;
      groupRef.current.rotation.z += 0.0005;
    }
  });

  return (
    <group ref={groupRef}>
      <GalaxyParticles count={2000} reduceMotion={reduceMotion} />
    </group>
  );
}

export default function GalaxyCanvasR3F({ 
  pixelationIntensity = 8, 
  reduceMotion = false 
}: GalaxyCanvasR3FProps) {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ 
          antialias: false, 
          powerPreference: 'high-performance',
          alpha: true 
        }}
        dpr={[1, 2]}
        performance={{ min: 0.5 }}
      >
        <color attach="background" args={[0x0b0f14]} />
        <fog attach="fog" args={[0x0b0f14, 10, 50]} />
        
        <GalaxyScene pixelationIntensity={pixelationIntensity} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
