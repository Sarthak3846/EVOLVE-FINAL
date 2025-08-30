'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { GalaxyCanvas } from '@/lib/r3f/GalaxyCanvas';
import { fadeInVariants, slideUpVariants } from '@/lib/animations/variants';
import { User, Search, Sparkles } from 'lucide-react';

export function GalaxyHero() {
  const prefersReducedMotion = typeof window !== 'undefined' 
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
    : false;

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <GalaxyCanvas 
        pixelationIntensity={prefersReducedMotion ? 4 : 8}
        reduceMotion={prefersReducedMotion}
      />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1 
          className="headline text-6xl md:text-8xl lg:text-9xl text-white mb-6"
          variants={fadeInVariants}
          initial="initial"
          animate="animate"
        >
          EVOLV
        </motion.h1>
        
        <motion.p 
          className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto"
          variants={slideUpVariants}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.2 }}
        >
          Transform and evolve your artwork with AI-powered tools. 
          Create, iterate, and discover new possibilities.
        </motion.p>
        
        {/* CTA Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          variants={slideUpVariants}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.4 }}
        >
          <Link href="/signup" className="btn-primary flex items-center gap-2">
            <User className="w-5 h-5" />
            Sign Up
          </Link>
          
          <Link href="/login" className="btn-secondary flex items-center gap-2">
            <Search className="w-5 h-5" />
            Log In
          </Link>
          
          <Link href="/app/gallery" className="btn-ghost text-white border-white/20 hover:bg-white/10 flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Explore
          </Link>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce" />
        </div>
      </motion.div>
    </div>
  );
}
