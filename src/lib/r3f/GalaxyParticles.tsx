'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface GalaxyParticlesProps {
  count: number;
  reduceMotion?: boolean;
}

export function GalaxyParticles({ count, reduceMotion = false }: GalaxyParticlesProps) {
  const mesh = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      // Create spiral galaxy distribution - deterministic
      const radius = (i * 0.005) % 10 + 2;
      const spinAngle = radius * 0.5;
      const branchAngle = (Math.PI * 2 * i) / count;
      
      // Use deterministic "random" values based on index
      const seed = i * 16807 % 2147483647; // Linear congruential generator
      const randomX = ((seed % 1000) / 1000 - 0.5) * 0.6;
      const randomY = (((seed * 16807) % 2147483647) % 1000 / 1000 - 0.5) * 0.6;
      const randomZ = (((seed * 16807 * 16807) % 2147483647) % 1000 / 1000 - 0.5) * 0.6;
      
      positions[i * 3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
      positions[i * 3 + 1] = randomY;
      positions[i * 3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;
      
      // Color based on distance from center
      const colorInside = new THREE.Color(0x8b5cf6); // Purple
      const colorOutside = new THREE.Color(0x06b6d4); // Cyan
      const mixedColor = colorInside.clone();
      mixedColor.lerp(colorOutside, radius / 12);
      
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }
    
    return { positions, colors };
  }, [count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions.positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(positions.colors, 3));
    return geo;
  }, [positions]);

  useFrame((state) => {
    if (mesh.current && !reduceMotion) {
      // Perlin noise drift effect
      const time = state.clock.elapsedTime;
      mesh.current.rotation.y += 0.0005;
      mesh.current.rotation.z += 0.0003;
      
      // Subtle breathing effect
      mesh.current.scale.setScalar(1 + Math.sin(time * 0.5) * 0.02);
    }
  });

  return (
    <points ref={mesh}>
      <primitive object={geometry} />
      <pointsMaterial
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexColors={true}
        transparent={true}
        opacity={0.8}
      />
    </points>
  );
}
