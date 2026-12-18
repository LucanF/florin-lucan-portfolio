"use client";

import { useEffect, useRef } from "react";

const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

const FRAGMENT = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float k;uniform vec3 c0,c1,c2;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.02;a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/r;vec2 asp=vec2(r.x/r.y,1.);vec2 p=uv*asp*1.8;
  float d=length(p-m*asp*1.8);float pull=k*exp(-d*d*1.6);
  vec2 q=vec2(fbm(p+t*.025),fbm(p+vec2(5.2,1.3)-t*.02));
  float f=fbm(vec2(p.x*.7,p.y*1.6)+2.6*q+vec2(0.,t*.03)+pull);
  vec3 col=mix(c0,c1,smoothstep(.4,.85,f));
  col=mix(col,c2,smoothstep(.72,.95,f)*(.25+pull*.8));
  gl_FragColor=vec4(col,1.);
}`;

const COLORS = ["#131517", "#323940", "#c9d6e3"];

const hexToRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

export default function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    COLORS.forEach((hex, i) => gl.uniform3fv(uniform(`c${i}`), hexToRgb(hex)));

    const pointer = { x: 0.5, y: 0.5, active: false };
    const smooth = { x: 0.5, y: 0.5, k: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX / innerWidth;
      pointer.y = 1 - e.clientY / innerHeight;
      pointer.active = true;
    };
    const onLeave = () => (pointer.active = false);

    const resize = () => {
      const scale = Math.min(1.25, devicePixelRatio || 1) * 0.6;
      canvas.width = Math.round(innerWidth * scale);
      canvas.height = Math.round(innerHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (seconds: number) => {
      smooth.x += (pointer.x - smooth.x) * 0.06;
      smooth.y += (pointer.y - smooth.y) * 0.06;
      smooth.k += ((pointer.active ? 1 : 0) - smooth.k) * 0.04;
      gl.uniform2f(uniform("r"), canvas.width, canvas.height);
      gl.uniform1f(uniform("t"), seconds);
      gl.uniform2f(uniform("m"), smooth.x, smooth.y);
      gl.uniform1f(uniform("k"), smooth.k);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    resize();
    addEventListener("resize", resize);
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let frame = 0;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(8);
    } else {
      const start = performance.now();
      let last = 0;
      const tick = (now: number) => {
        frame = requestAnimationFrame(tick);
        if (document.hidden || now - last < 1000 / 30) return;
        last = now;
        draw((now - start) / 1000);
      };
      frame = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={ref} className="backdrop" aria-hidden="true" />;
}
