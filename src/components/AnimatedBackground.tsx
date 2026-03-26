"use client";

import React, { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  size: number;
  color: string;
}

export default function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ 
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0, 
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 0 
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = container.clientWidth;
    let height = container.clientHeight;
    canvas.width = width;
    canvas.height = height;

    const numDots = 40;
    const dots: Dot[] = [];

    // Subtle neon blue and purple colors with white
    const colors = ["255, 255, 255", "100, 200, 255", "180, 100, 255"];

    for (let i = 0; i < numDots; i++) {
      dots.push({
        x: width / 2,
        y: height / 2,
        size: Math.max(1, 3.5 - i * 0.08), // Dots get smaller towards the end of the tail
        color: colors[i % colors.length],
      });
    }

    const handleResize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = { 
        x: e.clientX - rect.left, 
        y: e.clientY - rect.top 
      };
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      let targetX = mouseRef.current.x;
      let targetY = mouseRef.current.y;

      for (let i = 0; i < numDots; i++) {
        const dot = dots[i];

        // Easing towards the target (lerp)
        const dx = targetX - dot.x;
        const dy = targetY - dot.y;
        
        dot.x += dx * 0.15;
        dot.y += dy * 0.15;

        // Calculate opacity based on index for the tail effect
        const opacity = Math.max(0.05, 0.8 - (i / numDots));
        
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        
        ctx.fillStyle = `rgba(${dot.color}, ${opacity})`;
        
        // Glow effect
        ctx.shadowBlur = dot.size * 4;
        ctx.shadowColor = `rgba(${dot.color}, ${opacity})`;
        
        ctx.fill();

        // The target for the next dot is the current dot's position
        targetX = dot.x;
        targetY = dot.y;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none z-[1] overflow-hidden mix-blend-screen">
      <canvas ref={canvasRef} className="block w-full h-full opacity-80" />
    </div>
  );
}
