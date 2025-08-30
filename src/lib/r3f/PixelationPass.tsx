'use client';

import { useMemo } from 'react';

interface PixelationPassProps {
  pixelationIntensity?: number;
}

export function PixelationPass({ pixelationIntensity = 8 }: PixelationPassProps) {
  // For now, we'll use a simpler approach without custom shaders
  // This can be enhanced later with proper post-processing
  return null;
}
