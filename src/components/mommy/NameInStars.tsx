
"use client";

import { useEffect, useRef } from 'react';
import { Card, CardContent } from '../ui/card';

export function NameInStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationFrameId: number;
    const stars: {x: number, y: number, radius: number, alpha: number, twinkling: boolean, twinkleSpeed: number}[] = [];
    const numStars = 200;

    // Get CSS variables for colors
    const style = getComputedStyle(document.documentElement);
    const primaryColor = `hsl(${style.getPropertyValue('--primary')})`;
    const accentColor = `hsl(${style.getPropertyValue('--accent')})`;


    const setup = () => {
      if (!canvas.parentElement) return;
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = 200;

      stars.length = 0; // Clear existing stars on resize
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5,
          alpha: Math.random(),
          twinkling: Math.random() > 0.5,
          twinkleSpeed: Math.random() * 0.05
        });
      }
    };
    
    const draw = () => {
        if(!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    
        // Draw stars
        stars.forEach(star => {
            if (star.twinkling) {
                star.alpha += star.twinkleSpeed;
                if (star.alpha > 1) {
                    star.alpha = 1;
                    star.twinkleSpeed *= -1;
                } else if (star.alpha < 0) {
                    star.alpha = 0;
                    star.twinkleSpeed *= -1;
                }
            }
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, 2 * Math.PI);
            ctx.fillStyle = `hsla(${style.getPropertyValue('--primary')}, ${star.alpha * 0.7})`;
            ctx.fill();
        });

        // Draw text
        const text = "Mommy";
        ctx.font = `bold ${canvas.width > 600 ? '90px' : '60px'} 'Dancing Script', cursive`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Create a gradient for the text fill
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
        gradient.addColorStop(0.3, accentColor);
        gradient.addColorStop(0.5, primaryColor);
        gradient.addColorStop(0.7, accentColor);
        
        ctx.fillStyle = gradient;
        
        // Add a subtle shadow
        ctx.shadowColor = primaryColor;
        ctx.shadowBlur = 15;

        ctx.fillText(text, canvas.width / 2, canvas.height / 2);

        // Reset shadow for stars in next frame
        ctx.shadowBlur = 0;

        animationFrameId = requestAnimationFrame(draw);
    };

    setup();
    draw();

    const handleResize = () => {
        cancelAnimationFrame(animationFrameId);
        setup();
        draw();
    }
    
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <Card className="bg-transparent border-none shadow-none overflow-hidden">
        <CardContent className="p-0">
            <canvas ref={canvasRef} className="w-full h-[200px]"></canvas>
        </CardContent>
    </Card>
  );
}
