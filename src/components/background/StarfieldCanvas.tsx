"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  alpha: number;
  isCyan: boolean;
  twinklePhase: number;
}

interface PulseWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export default function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const STAR_COUNT = width < 768 ? 95 : 165;
    const stars: Star[] = [];
    const pulses: PulseWave[] = [];

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let clickBoost = 0;
    let rafId = 0;
    let isHeroCoveringViewport = false;

    const initStars = () => {
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z: 0.25 + Math.random() * 1.35,
          size: 0.6 + Math.random() * 1.45,
          alpha: 0.22 + Math.random() * 0.65,
          isCyan: Math.random() < 0.24,
          twinklePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    const onMouseMove = (e: MouseEvent) => {
      if (isHeroCoveringViewport) return;
      targetMouseX = (e.clientX / width - 0.5) * 2;
      targetMouseY = (e.clientY / height - 0.5) * 2;
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollVelocity = Math.max(-24, Math.min(24, scrollVelocity + delta * 0.14));
    };

    const onClick = (e: MouseEvent) => {
      if (prefersReducedMotion || isHeroCoveringViewport) return;
      pulses.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: Math.min(width, height) * 0.28,
        alpha: 0.42,
      });
      clickBoost = Math.min(5, clickBoost + 2);
    };

    resize();

    const drawStatic = () => {
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.isCyan
          ? `rgba(0, 242, 255, ${s.alpha * 0.85})`
          : `rgba(255, 255, 255, ${s.alpha * 0.7})`;
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawStatic();
      const onResizeReduced = () => {
        resize();
        drawStatic();
      };
      window.addEventListener("resize", onResizeReduced);
      return () => {
        window.removeEventListener("resize", onResizeReduced);
      };
    }

    let time = 0;
    const render = () => {
      if (isHeroCoveringViewport) {
        rafId = 0;
        return;
      }

      time += 0.016;
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;
      scrollVelocity *= 0.9;
      clickBoost *= 0.93;

      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      const grad = ctx.createRadialGradient(
        width * 0.5 + mouseX * 36,
        height * 0.25 + mouseY * 26,
        20,
        width * 0.5,
        height * 0.35,
        Math.max(width, height) * 0.75
      );
      grad.addColorStop(0, "rgba(0, 139, 153, 0.06)");
      grad.addColorStop(0.45, "rgba(5, 8, 10, 0.25)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const speedFactor = 0.14 + Math.abs(scrollVelocity) * 0.42 + clickBoost * 0.6;

      for (const s of stars) {
        s.y -= (0.12 + scrollVelocity * 0.32) * s.z;
        s.x += 0.04 * s.z + clickBoost * (s.x > width / 2 ? 0.22 : -0.22) * s.z;

        if (s.y < -12) {
          s.y = height + 12;
          s.x = Math.random() * width;
        } else if (s.y > height + 12) {
          s.y = -12;
          s.x = Math.random() * width;
        }
        if (s.x < -12) s.x = width + 12;
        if (s.x > width + 12) s.x = -12;

        const px = s.x - mouseX * 12 * s.z;
        const py = s.y - mouseY * 12 * s.z;
        const twinkle = 0.72 + 0.28 * Math.sin(time * 1.7 + s.twinklePhase);
        const alpha = Math.min(1, s.alpha * twinkle);

        const streak = Math.min(22, Math.abs(scrollVelocity) * s.z * 0.85);
        if (streak > 2.5) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px, py + (scrollVelocity >= 0 ? streak : -streak));
          ctx.strokeStyle = s.isCyan
            ? `rgba(0, 242, 255, ${alpha * 0.75})`
            : `rgba(255, 255, 255, ${alpha * 0.55})`;
          ctx.lineWidth = Math.max(0.8, s.size * 0.85);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(px, py, s.size * (1 + Math.min(0.35, speedFactor * 0.035)), 0, Math.PI * 2);
          ctx.fillStyle = s.isCyan
            ? `rgba(0, 242, 255, ${alpha * 0.9})`
            : `rgba(255, 255, 255, ${alpha * 0.72})`;
          ctx.fill();
        }
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.radius += 6.5;
        p.alpha *= 0.93;
        if (p.alpha < 0.015 || p.radius > p.maxRadius) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 242, 255, ${p.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (!rafId && !isHeroCoveringViewport) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    // Pause starfield GPU loop while Home Hero video fills the viewport
    let heroObserver: IntersectionObserver | null = null;
    const heroEl = document.getElementById("hero-section");
    if (heroEl) {
      heroObserver = new IntersectionObserver(
        ([entry]) => {
          const heroDominant = entry.isIntersecting && entry.intersectionRatio >= 0.55;
          isHeroCoveringViewport = heroDominant;
          if (!heroDominant) {
            startLoop();
          }
        },
        { threshold: [0, 0.25, 0.55, 0.85] }
      );
      heroObserver.observe(heroEl);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("click", onClick, { passive: true });

    startLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      heroObserver?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("click", onClick);
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-black"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div className="absolute inset-0 tech-grid-bg opacity-65" />
    </div>
  );
}
