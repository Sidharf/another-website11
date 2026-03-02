'use client';
import React, { useRef, useEffect } from 'react';
import './SnowGlobe.css';

export const SnowGlobe: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<{ x: number; y: number; z: number; vx: number; vy: number; vz: number }[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const width = canvas.width;
    const height = canvas.height;

    // Initialize particles
    const particles = [];
    for (let i = 0; i < 200; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.6,
        z: Math.random() * 200 - 100,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 1 + 0.5,
        vz: (Math.random() - 0.5) * 2
      });
    }
    particlesRef.current = particles;

    let rotation = 0;
    let time = 0;

    const drawGlobe = () => {
      // Clear canvas
      ctx.fillStyle = '#f7f9fb';
      ctx.fillRect(0, 0, width, height);

      // Draw outer glow
      const gradientOuter = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, 150);
      gradientOuter.addColorStop(0, 'rgba(230, 240, 250, 0.3)');
      gradientOuter.addColorStop(1, 'rgba(230, 240, 250, 0)');
      ctx.fillStyle = gradientOuter;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, 150, 0, Math.PI * 2);
      ctx.fill();

      // Draw main globe
      const gradient = ctx.createRadialGradient(width / 2 - 20, height / 2 - 20, 0, width / 2, height / 2, 120);
      gradient.addColorStop(0, '#ffffff');
      gradient.addColorStop(0.5, '#e8f4f8');
      gradient.addColorStop(1, '#b0e0ff');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, 120, 0, Math.PI * 2);
      ctx.fill();

      // Draw inner shadow
      const shadowGradient = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, 120);
      shadowGradient.addColorStop(0, 'rgba(200, 230, 255, 0)');
      shadowGradient.addColorStop(1, 'rgba(100, 150, 200, 0.2)');
      ctx.fillStyle = shadowGradient;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, 120, 0, Math.PI * 2);
      ctx.fill();

      // Update and draw particles (snow)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      particles.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx * Math.sin(time * 0.01);

        if (p.y > height) {
          p.y = -10;
          p.x = Math.random() * width;
        }

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        const dist = Math.sqrt(
          Math.pow(p.x - width / 2, 2) + Math.pow(p.y - height / 2, 2)
        );

        if (dist < 130) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Draw base/stand
      ctx.fillStyle = '#d4a574';
      ctx.beginPath();
      ctx.ellipse(width / 2, height / 2 + 140, 100, 25, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#c99060';
      ctx.beginPath();
      ctx.ellipse(width / 2, height / 2 + 140, 95, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      // Draw text
      ctx.fillStyle = '#1f2933';
      ctx.font = 'bold 14px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Interactive Snow Globe', width / 2, height - 20);

      rotation += 0.5;
      time++;
      animationRef.current = requestAnimationFrame(drawGlobe);
    };

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    animationRef.current = requestAnimationFrame(drawGlobe);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="snowglobe-container">
      <canvas ref={canvasRef} className="snowglobe-canvas" />
    </div>
  );
};

export default SnowGlobe;
