'use client';

import { Suspense, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamic import for R3F to avoid SSR issues
const GalaxyCanvasR3F = dynamic(() => import('./GalaxyCanvasR3F'), {
  ssr: false,
  loading: () => <GalaxyCanvasFallback />
});

interface GalaxyCanvasProps {
  pixelationIntensity?: number;
  reduceMotion?: boolean;
}

export function GalaxyCanvas({ 
  pixelationIntensity = 8, 
  reduceMotion = false 
}: GalaxyCanvasProps) {
  const [shouldLoadR3F, setShouldLoadR3F] = useState(false);

  useEffect(() => {
    // Only load R3F after component mounts and we're sure we're on the client
    const timer = setTimeout(() => {
      setShouldLoadR3F(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  // Always show fallback first, then conditionally load R3F
  if (!shouldLoadR3F) {
    return <GalaxyCanvasFallback reduceMotion={reduceMotion} />;
  }

  return (
    <Suspense fallback={<GalaxyCanvasFallback reduceMotion={reduceMotion} />}>
      <GalaxyCanvasR3F 
        pixelationIntensity={pixelationIntensity}
        reduceMotion={reduceMotion}
      />
    </Suspense>
  );
}

// Fallback component using CSS/SVG - deterministic to prevent hydration mismatch
function GalaxyCanvasFallback({ reduceMotion = false }: { reduceMotion?: boolean }) {
  // Use deterministic positions and delays to prevent hydration mismatch
  const particles = Array.from({ length: 100 }).map((_, i) => ({
    id: i,
    left: `${(i * 7) % 100}%`,
    top: `${(i * 11) % 100}%`,
    delay: `${(i * 0.06) % 6}s`,
    duration: `${6 + (i * 0.04) % 4}s`,
    symbol: ['*', '+', '·', '○', '●', '◆', '◇'][i % 7]
  }));

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div 
        className={`absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 ${
          !reduceMotion ? 'animate-pulse' : ''
        }`}
      >
        {/* ASCII/Text-based galaxy effect - deterministic */}
        <div className="absolute inset-0 opacity-20 font-mono text-xs text-blue-300 overflow-hidden">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className={`absolute ${
                !reduceMotion ? 'animate-float' : ''
              }`}
              style={{
                left: particle.left,
                top: particle.top,
                animationDelay: particle.delay,
                animationDuration: particle.duration
              }}
            >
              {particle.symbol}
            </div>
          ))}
        </div>
        
        {/* Pixelated overlay effect */}
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjIiIGhlaWdodD0iMiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIi8+Cjwvc3ZnPg==')] opacity-50" />
        </div>
      </div>
    </div>
  );
}
