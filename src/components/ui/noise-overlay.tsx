'use client';

import React from 'react';

export function NoiseOverlay() {
  return (
    <>
      {/* Film grain noise texture */}
      <div className='noise-overlay' aria-hidden='true' />

      {/* Subtle grid pattern */}
      <div className='grid-overlay' aria-hidden='true' />
    </>
  );
}

export function GradientBackground() {
  return (
    <div
      className='fixed inset-0 pointer-events-none overflow-hidden'
      aria-hidden='true'>
      {/* Primary glow - top center */}
      <div
        className='absolute -top-[40%] left-1/2 -translate-x-1/2 w-[80%] h-[80%] rounded-full opacity-30'
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0, 240, 255, 0.15), transparent 60%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Secondary glow - bottom left */}
      <div
        className='absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full opacity-20'
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0, 255, 148, 0.1), transparent 60%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Tertiary glow - right side */}
      <div
        className='absolute top-[30%] -right-[10%] w-[40%] h-[40%] rounded-full opacity-15'
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 0, 229, 0.08), transparent 60%)',
          filter: 'blur(100px)',
        }}
      />
    </div>
  );
}
