"use client";

/**
 * NameParticles (V1, approved by Faisal for live) — hero name visibly
 * formed by particles, Zaiqa-style.
 *
 * "M. Faisal" Playfair Display italic 800 teal particles, "Fiaz"
 * Great Vibes maroon particles, gold accents + gold line.
 * Assemble from a cloud on load; pointer/finger moving through the
 * name scatters particles, they drift back and reform; idle shimmer.
 * prefers-reduced-motion: static particles. Pauses off-screen.
 * Real h1 text stays in the DOM (sr-only) for SEO / screen readers;
 * solid fallback name holds layout until particles are ready.
 */
import { useEffect, useRef } from "react";

const TEAL = ["#0f4c48", "#14665f", "#c9a35c", "#0f4c48"];
const MAROON = ["#7a1f2b", "#93283a", "#c9a35c", "#7a1f2b"];

export default function NameParticles() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const fallbackRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const fallback = fallbackRef.current;
    if (!stage || !canvas || !fallback) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, parts = [], raf = null, running = false, built = false, visible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    function buildParticles(assemble) {
      const sr = stage.getBoundingClientRect();
      if (sr.width < 10) return;
      W = Math.round(sr.width);
      H = Math.round(sr.height);
      const DPR = Math.min(1.75, window.devicePixelRatio || 1);
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      const fs = parseFloat(getComputedStyle(fallback).fontSize);
      const off = document.createElement("canvas");
      off.width = W; off.height = H;
      const o = off.getContext("2d");
      o.textAlign = "left";
      o.textBaseline = "alphabetic";
      o.fillStyle = "#fff";

      let size = fs;
      o.font = `italic 800 ${size}px 'Playfair Display', Georgia, serif`;
      const w1 = o.measureText("M. Faisal").width;
      if (w1 > W - 8) {
        size *= (W - 8) / w1;
        o.font = `italic 800 ${size}px 'Playfair Display', Georgia, serif`;
      }
      const y1 = size * 0.94;
      o.fillText("M. Faisal", 2, y1);

      const size2 = size * 1.08;
      const x2 = size * (window.innerWidth <= 640 ? 0.35 : 0.55);
      const y2 = size * 1.92;
      o.font = `400 ${size2}px 'Great Vibes', cursive`;
      o.fillText("Fiaz", x2, y2);

      const splitY = y1 + size * 0.14;
      const data = o.getImageData(0, 0, W, H).data;
      const gap = W < 480 ? 2 : 3; // V1 density: visibly particles
      const next = [];
      for (let y = 0; y < H; y += gap) {
        for (let x = 0; x < W; x += gap) {
          if (data[(y * W + x) * 4 + 3] > 140) {
            const palette = y < splitY ? TEAL : MAROON;
            next.push({
              hx: x, hy: y,
              x: assemble ? W / 2 + (Math.random() - 0.5) * W * 1.15 : x,
              y: assemble ? H * 0.46 + (Math.random() - 0.5) * H * 1.1 : y,
              vx: 0, vy: 0,
              r: gap * 0.52 + Math.random() * 0.9,
              c: palette[Math.floor(Math.random() * palette.length)],
              ph: Math.random() * 6.283,
            });
          }
        }
      }
      parts = next;
      built = true;
      stage.classList.add("particles-ready");
      if (reduced) drawStatic(); else start();
    }

    function drawStatic() {
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        ctx.beginPath(); ctx.arc(p.hx, p.hy, p.r, 0, 6.283);
        ctx.fillStyle = p.c; ctx.fill();
      }
    }

    function start() {
      if (reduced || running || !visible) return;
      running = true;
      raf = requestAnimationFrame(step);
    }

    function step(now) {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      const R = Math.min(150, Math.max(90, W * 0.16));
      for (const p of parts) {
        if (pointer.active) {
          const dx = p.x - pointer.x, dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R && d2 > 0.01) {
            const d = Math.sqrt(d2), f = (R - d) / R;
            p.vx += (dx / d) * f * f * 4.6;
            p.vy += (dy / d) * f * f * 4.6 - 0.05;
          }
        }
        const sx = Math.sin(now * 0.0011 + p.ph) * 0.55;
        const sy = Math.cos(now * 0.0009 + p.ph) * 0.55;
        p.vx += (p.hx + sx - p.x) * 0.032;
        p.vy += (p.hy + sy - p.y) * 0.032;
        p.vx *= 0.875; p.vy *= 0.875;
        p.x += p.vx; p.y += p.vy;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = p.c;
        ctx.fill();
      }
      raf = requestAnimationFrame(step);
    }

    function setPointer(e) {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    }
    const onMove = (e) => setPointer(e);
    const onDown = (e) => setPointer(e);
    const onLeave = () => { pointer.active = false; };
    const onUp = () => { setTimeout(() => { pointer.active = false; }, 300); };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onLeave);

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!visible) { built = false; return; }
        buildParticles(false);
      }, 180);
    };
    window.addEventListener("resize", onResize);

    let observer = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((en) => {
        visible = en[0].isIntersecting;
        if (visible) { if (!built) buildParticles(!reduced); else start(); }
        else { running = false; if (raf) cancelAnimationFrame(raf); }
      });
      observer.observe(stage);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => buildParticles(!reduced));
    } else {
      buildParticles(!reduced);
    }

    return () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onLeave);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <div className="name-particles" ref={stageRef}>
      <h1 className="sr-only">M. Faisal Fiaz</h1>
      <div className="name-particles-fallback" ref={fallbackRef} aria-hidden="true">
        M. Faisal<em>Fiaz</em>
      </div>
      <canvas
        ref={canvasRef}
        className="name-particles-canvas"
        aria-label="The name M. Faisal Fiaz formed by teal and maroon particles. Move your finger or mouse through it to scatter the letters; they reform."
      />
      <div className="name-particles-gold-line" aria-hidden="true" />
    </div>
  );
}
