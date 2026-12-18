"use client";

import { useEffect, useRef } from "react";
import type { ThemeId } from "./data";

type Pointer = { x: number; y: number; active: boolean };

// Each theme gets one quiet, pointer-aware background. All of them cap the frame rate,
// pause in hidden tabs and draw a single still frame when the visitor prefers reduced motion.
export default function Backdrop({ theme }: { theme: ThemeId }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer: Pointer = { x: -9999, y: -9999, active: false };
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => (pointer.active = false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    const stop =
      theme === "cerneala" ? inkShader(canvas, pointer, reduced) : canvas2d(canvas, pointer, reduced, theme);

    return () => {
      stop();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [theme]);

  return <canvas key={theme} ref={ref} className="backdrop" aria-hidden="true" />;
}

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function loop(draw: (t: number) => void, reduced: boolean, fps = 40) {
  let raf = 0;
  let last = 0;
  const t0 = performance.now();
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    if (document.hidden || now - last < 1000 / fps) return;
    last = now;
    draw((now - t0) / 1000);
  };
  if (reduced) draw(8);
  else raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

function canvas2d(canvas: HTMLCanvasElement, p: Pointer, reduced: boolean, theme: ThemeId) {
  const ctx = canvas.getContext("2d")!;
  let w = 0;
  let h = 0;
  let dpr = 1;
  const size = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    w = innerWidth;
    h = innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  };
  const ink = cssVar("--bg-ink");
  const accent = cssVar("--accent");

  // Mesh theme: drifting nodes linked when close.
  let nodes: { x: number; y: number; vx: number; vy: number }[] = [];
  const seed = () => {
    if (theme !== "retea") return;
    const count = Math.round(Math.min(90, (w * h) / 16000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));
  };
  size();
  addEventListener("resize", size);

  // Smoothed pointer so nothing snaps.
  const sp = { x: w / 2, y: h / 2, k: 0 };

  const drawDots = () => {
    const gap = 26;
    const R = 160;
    for (let y = gap / 2; y < h; y += gap) {
      for (let x = gap / 2; x < w; x += gap) {
        const dx = x - sp.x;
        const dy = y - sp.y;
        const d = Math.hypot(dx, dy);
        const f = sp.k * Math.max(0, 1 - d / R);
        const push = f * 10;
        const px = x + (d ? (dx / d) * push : 0);
        const py = y + (d ? (dy / d) * push : 0);
        ctx.globalAlpha = 0.16 + f * 0.6;
        ctx.fillStyle = f > 0.35 ? accent : ink;
        ctx.beginPath();
        ctx.arc(px, py, 1.1 + f * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  const drawContours = (t: number) => {
    const lines = 22;
    const step = 14;
    ctx.lineWidth = 1;
    for (let i = 0; i < lines; i++) {
      const base = (h / (lines - 1)) * i;
      ctx.beginPath();
      for (let x = -step; x <= w + step; x += step) {
        const wave =
          Math.sin(x * 0.004 + t * 0.25 + i * 0.45) * 18 + Math.sin(x * 0.011 - t * 0.18 + i * 0.9) * 7;
        const dx = x - sp.x;
        const dy = base + wave - sp.y;
        const bump = sp.k * 34 * Math.exp(-(dx * dx + dy * dy) / (2 * 120 * 120));
        const y = base + wave - Math.sign(dy || 1) * bump;
        if (x === -step) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.globalAlpha = i % 5 === 0 ? 0.28 : 0.12;
      ctx.strokeStyle = i % 5 === 0 ? accent : ink;
      ctx.stroke();
    }
  };

  const drawMesh = () => {
    const link = 140;
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > link) continue;
        const mx = (a.x + b.x) / 2 - sp.x;
        const my = (a.y + b.y) / 2 - sp.y;
        const near = sp.k * Math.max(0, 1 - Math.hypot(mx, my) / 200);
        ctx.globalAlpha = (1 - d / link) * (0.14 + near * 0.5);
        ctx.strokeStyle = near > 0.3 ? accent : ink;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
    ctx.fillStyle = ink;
    for (const n of nodes) {
      ctx.globalAlpha = 0.3;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const stop = loop((t) => {
    sp.x += (p.x - sp.x) * 0.12;
    sp.y += (p.y - sp.y) * 0.12;
    sp.k += ((p.active ? 1 : 0) - sp.k) * 0.06;
    ctx.clearRect(0, 0, w, h);
    if (theme === "grafit") drawDots();
    else if (theme === "hartie") drawContours(t);
    else drawMesh();
    ctx.globalAlpha = 1;
  }, reduced);

  return () => {
    stop();
    removeEventListener("resize", size);
  };
}

function inkShader(canvas: HTMLCanvasElement, p: Pointer, reduced: boolean) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return () => {};
  const vert = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  const frag = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float k;uniform vec3 c0,c1,c2;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.02;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 asp=vec2(r.x/r.y,1.);vec2 p=uv*asp*1.8;
vec2 mm=m*asp*1.8;float d=length(p-mm);float pull=k*exp(-d*d*1.6);
vec2 q=vec2(fbm(p+t*.025),fbm(p+vec2(5.2,1.3)-t*.02));
float f=fbm(p+2.2*q+pull*.9);
vec3 col=mix(c0,c1,smoothstep(.3,.8,f));col=mix(col,c2,smoothstep(.66,.95,f)*(.45+pull*.6));
gl_FragColor=vec4(col,1.);}`;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vert));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => {};
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  gl.uniform3fv(u("c0"), rgb(cssVar("--bg")));
  gl.uniform3fv(u("c1"), rgb(cssVar("--bg-2")));
  gl.uniform3fv(u("c2"), rgb(cssVar("--accent")));
  const sp = { x: 0.5, y: 0.5, k: 0 };
  const size = () => {
    const dpr = Math.min(1.25, devicePixelRatio || 1);
    canvas.width = Math.round(innerWidth * dpr * 0.6);
    canvas.height = Math.round(innerHeight * dpr * 0.6);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  size();
  addEventListener("resize", size);
  const stop = loop(
    (t) => {
      sp.x += (p.x / innerWidth - sp.x) * 0.06;
      sp.y += (1 - p.y / innerHeight - sp.y) * 0.06;
      sp.k += ((p.active ? 1 : 0) - sp.k) * 0.04;
      gl.uniform2f(u("r"), canvas.width, canvas.height);
      gl.uniform1f(u("t"), t);
      gl.uniform2f(u("m"), sp.x, sp.y);
      gl.uniform1f(u("k"), sp.k);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    reduced,
    30,
  );
  return () => {
    stop();
    removeEventListener("resize", size);
  };
}
