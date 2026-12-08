"use client";

import React, { useEffect, useRef } from "react";

interface BgItem {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  phase: number;
  alpha: number;
  kind: "gear" | "logo" | "reticle" | "hex";
}

interface ClickPulse {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

function makeBrandGradient(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number
) {
  const grad = ctx.createLinearGradient(x1, y1, x2, y2);
  grad.addColorStop(0, "#00F0FF");
  grad.addColorStop(0.5, "#A855F7");
  grad.addColorStop(1, "#FF2A85");
  return grad;
}

function drawCadGear(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rot: number,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;

  const grad = makeBrandGradient(ctx, -size, -size, size, size);
  ctx.strokeStyle = grad;
  ctx.lineWidth = 2.0;

  const outerR = size * 0.55;
  const innerR = size * 0.4;
  const teeth = 8;

  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const angle = (Math.PI / teeth) * i;
    const rad = i % 2 === 0 ? outerR : innerR;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();

  // Inner CAD bore ring + crosshairs
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-size * 0.14, 0);
  ctx.lineTo(size * 0.14, 0);
  ctx.moveTo(0, -size * 0.14);
  ctx.lineTo(0, size * 0.14);
  ctx.stroke();

  ctx.restore();
}

function drawTelemetryReticle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rot: number,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;

  const grad = makeBrandGradient(ctx, -size, -size, size, size);
  ctx.strokeStyle = grad;
  ctx.lineWidth = 1.9;

  const r = size * 0.52;
  // Broken outer precision ring
  for (let i = 0; i < 4; i++) {
    const start = (Math.PI / 2) * i + 0.2;
    const end = (Math.PI / 2) * (i + 1) - 0.2;
    ctx.beginPath();
    ctx.arc(0, 0, r, start, end);
    ctx.stroke();
  }

  // Angular brackets
  const arm = size * 0.26;
  ctx.beginPath();
  ctx.moveTo(-arm, -arm * 0.4);
  ctx.lineTo(-arm, -arm);
  ctx.lineTo(-arm * 0.4, -arm);
  ctx.moveTo(arm * 0.4, arm);
  ctx.lineTo(arm, arm);
  ctx.lineTo(arm, arm * 0.4);
  ctx.stroke();

  // Center node
  ctx.fillStyle = "#168CFF";
  ctx.beginPath();
  ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawLogoMedallion(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  x: number,
  y: number,
  size: number,
  rot: number,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;

  const r = size * 0.52;
  const grad = makeBrandGradient(ctx, -r, -r, r, r);

  // Rotating gradient arc
  ctx.save();
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.arc(0, 0, r + 3.5, 0, Math.PI * 1.35);
  ctx.strokeStyle = grad;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = "#0B1220";
  ctx.fill();
  ctx.strokeStyle = grad;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  if (img && img.complete && img.naturalWidth > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r - 1.5, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(img, -r, -r, r * 2, r * 2);
    ctx.restore();
  }

  ctx.restore();
}

function drawHexNode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rot: number,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;

  const r = size * 0.54;
  const grad = makeBrandGradient(ctx, -r, -r, r, r);
  ctx.strokeStyle = grad;
  ctx.lineWidth = 1.35;

  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();

  // Inner hex
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    const px = Math.cos(angle) * (r * 0.48);
    const py = Math.sin(angle) * (r * 0.48);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();

  ctx.restore();
}

/**
 * Sleek, 30fps-capped engineering CAD & robotics background:
 * Gradient-stroked CAD gears, telemetry reticles, isometric hex nodes,
 * Team 11 logo medallions, circuit mesh, and click-to-scan radar rings.
 */
export default function InteractiveSpatialBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const logoImg = new Image();
    logoImg.src = "/images/logo/team-11-logo.png";

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let isMobile = width < 768;
    let cachedGrad = makeBrandGradient(ctx, 0, 0, width, height);

    const count = isMobile ? 12 : Math.min(28, Math.max(18, Math.floor((width * height) / 48000)));
    const items: BgItem[] = Array.from({ length: count }, (_, i) => {
      const mod = i % 5;
      const kind: BgItem["kind"] =
        mod === 0 ? "logo" : mod === 1 || mod === 3 ? "gear" : mod === 2 ? "reticle" : "hex";
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        size: isMobile
          ? (kind === "logo" ? 24 : 20 + (i % 3) * 4)
          : (kind === "logo" ? 30 + (i % 3) * 5 : 24 + (i % 4) * 5),
        rot: (Math.random() - 0.5) * 0.6,
        vRot: (Math.random() - 0.5) * 0.008,
        phase: i,
        alpha: (isMobile ? 0.42 : 0.54) + (i % 3) * 0.08,
        kind,
      };
    });

    const pulses: ClickPulse[] = [];
    const mouse = { x: -9999, y: -9999 };
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onClick = (e: MouseEvent) => {
      pulses.push({ x: e.clientX, y: e.clientY, r: 10, alpha: 0.7 });
      if (pulses.length > 4) pulses.shift();
    };
    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      isMobile = width < 768;
      cachedGrad = makeBrandGradient(ctx, 0, 0, width, height);
    };

    if (isFinePointer) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("mouseleave", onMouseLeave, { passive: true });
    }
    window.addEventListener("click", onClick, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    let lastTime = 0;
    const frameInterval = isMobile ? 1000 / 22 : 1000 / 30;

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (document.hidden || now - lastTime < frameInterval) return;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Subtle interactive CAD cursor ring
      if (mouse.x > 0 && mouse.y > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 44, 0, Math.PI * 2);
        ctx.strokeStyle = makeBrandGradient(
          ctx,
          mouse.x - 44,
          mouse.y - 44,
          mouse.x + 44,
          mouse.y + 44
        );
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      }

      for (let i = 0; i < items.length; i++) {
        const n = items[i];
        n.x += n.vx;
        n.y += n.vy;
        n.rot += n.vRot;

        if (n.x < -36) n.x = width + 36;
        if (n.x > width + 36) n.x = -36;
        if (n.y < -36) n.y = height + 36;
        if (n.y > height + 36) n.y = -36;

        // Gradient circuit mesh between nearby nodes (uses cached gradient)
        const maxDist = isMobile ? 120 : 155;
        for (let j = i + 1; j < items.length; j++) {
          const m = items[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < maxDist) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = cachedGrad;
            ctx.globalAlpha = (1 - dist / maxDist) * 0.4;
            ctx.lineWidth = 1.1;
            ctx.stroke();
            ctx.restore();
          }
        }

        // Cursor proximity boost & gradient telemetry ray
        const dxM = mouse.x - n.x;
        const dyM = mouse.y - n.y;
        const distM = Math.hypot(dxM, dyM);
        let drawAlpha = n.alpha;
        let drawSize = n.size;

        if (distM < 250) {
          const factor = 1 - distM / 250;
          drawAlpha = Math.min(0.95, n.alpha + factor * 0.35);
          drawSize = n.size + factor * 7;

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = makeBrandGradient(ctx, n.x, n.y, mouse.x, mouse.y);
          ctx.globalAlpha = factor * 0.72;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();

          n.x += dxM * 0.003;
          n.y += dyM * 0.003;
        }

        if (n.kind === "logo") {
          drawLogoMedallion(ctx, logoImg, n.x, n.y, drawSize, n.rot, drawAlpha);
        } else if (n.kind === "gear") {
          drawCadGear(ctx, n.x, n.y, drawSize, n.rot, drawAlpha);
        } else if (n.kind === "reticle") {
          drawTelemetryReticle(ctx, n.x, n.y, drawSize, n.rot, drawAlpha);
        } else {
          drawHexNode(ctx, n.x, n.y, drawSize, n.rot, drawAlpha);
        }
      }

      // Click radar scan pulses
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p];
        pulse.r += 4;
        pulse.alpha -= 0.024;
        if (pulse.alpha <= 0) {
          pulses.splice(p, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = pulse.alpha;
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, pulse.r, 0, Math.PI * 2);
        ctx.strokeStyle = makeBrandGradient(
          ctx,
          pulse.x - pulse.r,
          pulse.y - pulse.r,
          pulse.x + pulse.r,
          pulse.y + pulse.r
        );
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[2]"
      aria-hidden="true"
    />
  );
}
