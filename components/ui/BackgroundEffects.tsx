"use client";

import { useEffect, useRef } from "react";

const gradients = [
  "radial-gradient(circle at 20% 20%, rgba(91,75,255,0.35), transparent 55%)",
  "radial-gradient(circle at 80% 0%, rgba(0,209,255,0.35), transparent 60%)",
  "radial-gradient(circle at 50% 80%, rgba(255,138,91,0.28), transparent 65%)"
];

export default function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    const resize = () => {
      canvas.width = window.innerWidth * 2;
      canvas.height = window.innerHeight * 2;
    };

    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      frame += 0.005;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = 0.15;
      const layers = 24;

      for (let i = 0; i < layers; i++) {
        const progress = (frame + i / layers) % 1;
        const radius = Math.sin(progress * Math.PI) * canvas.width * 0.4;
        const x = canvas.width * (0.3 + 0.4 * Math.sin(frame + i));
        const y = canvas.height * (0.3 + 0.4 * Math.cos(frame * 0.8 + i));
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, Math.max(radius, 0));
        gradient.addColorStop(0, "rgba(91,75,255,0.2)");
        gradient.addColorStop(0.5, "rgba(0,209,255,0.12)");
        gradient.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(radius, 0), 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#050510]" />
      <div className="absolute inset-0 opacity-70" style={{ backgroundImage: gradients.join(",") }} />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="noise-overlay absolute inset-0" />
      <div className="smoke-layer" />
    </div>
  );
}
