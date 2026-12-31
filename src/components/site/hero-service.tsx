"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export interface HeroServiceProps {
  trustBadge?: {
    text: string;
    icons?: string[];
  };
  headline: {
    line1: string;
    line2: string;
  };
  subtitle: string;
  buttons?: {
    primary?: {
      text: string;
      onClick?: () => void;
      href?: string;
    };
    secondary?: {
      text: string;
      onClick?: () => void;
      href?: string;
    };
  };
  className?: string;
}

// Shader WebGL2 d'arrière-plan ambre/doré identique au design validé
const defaultShaderSource = `#version 300 es
precision highp float;
out vec4 O;
uniform vec2 resolution;
uniform float time;
#define FC gl_FragCoord.xy
#define T time
#define R resolution
#define MN min(R.x,R.y)

float rnd(vec2 p) {
  p = fract(p * vec2(12.9898, 78.233));
  p += dot(p, p + 34.56);
  return fract(p.x * p.y);
}

float noise(in vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  float a = rnd(i),
        b = rnd(i + vec2(1, 0)),
        c = rnd(i + vec2(0, 1)),
        d = rnd(i + 1.);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float t = .0, a = 1.;
  mat2 m = mat2(1., -.5, .2, 1.2);
  for (int i = 0; i < 5; i++) {
    t += a * noise(p);
    p *= 2. * m;
    a *= .5;
  }
  return t;
}

float clouds(vec2 p) {
  float d = 1., t = .0;
  for (float i = .0; i < 3.; i++) {
    float a = d * fbm(i * 10. + p.x * .2 + .2 * (1. + i) * p.y + d + i * i + p);
    t = mix(t, d, a);
    d = a;
    p *= 2. / (i + 1.);
  }
  return t;
}

void main(void) {
  vec2 uv = (FC - .5 * R) / MN, st = uv * vec2(2, 1);
  vec3 col = vec3(0);
  float bg = clouds(vec2(st.x + T * .5, -st.y));
  uv *= 1. - .3 * (sin(T * .2) * .5 + .5);
  for (float i = 1.; i < 12.; i++) {
    uv += .1 * cos(i * vec2(.1 + .01 * i, .8) + i * i + T * .5 + .1 * uv.x);
    vec2 p = uv;
    float d = length(p);
    col += .00125 / d * (cos(sin(i) * vec3(1, 2, 3)) + 1.);
    float b = noise(i + p + bg * 1.731);
    col += .002 * b / length(max(p, vec2(b * p.x * .02, p.y)));
    col = mix(col, vec3(bg * .25, bg * .137, bg * .05), d);
  }
  O = vec4(col, 1);
}
`;

class WebGLRenderer {
  private canvas: HTMLCanvasElement;
  private gl: WebGL2RenderingContext | null;
  private program: WebGLProgram | null = null;
  private vs: WebGLShader | null = null;
  private fs: WebGLShader | null = null;
  private buffer: WebGLBuffer | null = null;
  private scale: number;
  private shaderSource: string;
  private mouseMove = [0, 0];
  private mouseCoords = [0, 0];
  private pointerCoords = [0, 0];
  private nbrOfPointers = 0;

  private vertexSrc = `#version 300 es
precision highp float;
in vec4 position;
void main() { gl_Position = position; }`;

  private vertices = [-1, 1, -1, -1, 1, 1, 1, -1];

  constructor(canvas: HTMLCanvasElement, scale: number) {
    this.canvas = canvas;
    this.scale = scale;
    // Fallback silencieux si WebGL2 n'est pas disponible sur l'appareil
    this.gl = canvas.getContext("webgl2");
    this.shaderSource = defaultShaderSource;
    if (this.gl) {
      this.gl.viewport(0, 0, canvas.width * scale, canvas.height * scale);
    }
  }

  get isSupported() {
    return this.gl !== null;
  }

  updateShader(source: string) {
    this.reset();
    this.shaderSource = source;
    this.setup();
    this.init();
  }

  updateMove(deltas: number[]) {
    this.mouseMove = deltas;
  }

  updateMouse(coords: number[]) {
    this.mouseCoords = coords;
  }

  updatePointerCoords(coords: number[]) {
    this.pointerCoords = coords;
  }

  updatePointerCount(nbr: number) {
    this.nbrOfPointers = nbr;
  }

  updateScale(scale: number) {
    this.scale = scale;
    if (this.gl) {
      this.gl.viewport(0, 0, this.canvas.width * scale, this.canvas.height * scale);
    }
  }

  private compile(shader: WebGLShader, source: string) {
    const gl = this.gl;
    if (!gl) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
  }

  test(source: string): string | null {
    const gl = this.gl;
    if (!gl) return "WebGL2 unsupported";
    const shader = gl.createShader(gl.FRAGMENT_SHADER);
    if (!shader) return "Shader creation failed";
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    const error = gl.getShaderParameter(shader, gl.COMPILE_STATUS)
      ? null
      : gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    return error;
  }

  reset() {
    const gl = this.gl;
    if (!gl || !this.program) return;
    if (!gl.getProgramParameter(this.program, gl.DELETE_STATUS)) {
      if (this.vs) gl.detachShader(this.program, this.vs);
      if (this.fs) gl.detachShader(this.program, this.fs);
      gl.deleteProgram(this.program);
    }
    if (this.vs) gl.deleteShader(this.vs);
    if (this.fs) gl.deleteShader(this.fs);
    this.program = null;
  }

  setup() {
    const gl = this.gl;
    if (!gl) return;
    this.vs = gl.createShader(gl.VERTEX_SHADER);
    this.fs = gl.createShader(gl.FRAGMENT_SHADER);
    if (!this.vs || !this.fs) return;
    this.compile(this.vs, this.vertexSrc);
    this.compile(this.fs, this.shaderSource);
    this.program = gl.createProgram();
    if (!this.program) return;
    gl.attachShader(this.program, this.vs);
    gl.attachShader(this.program, this.fs);
    gl.linkProgram(this.program);
  }

  init() {
    const gl = this.gl;
    const program = this.program;
    if (!gl || !program) return;

    this.buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);

    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  }

  render(now = 0) {
    const gl = this.gl;
    const program = this.program;
    if (!gl || !program || gl.getProgramParameter(program, gl.DELETE_STATUS)) return;

    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);

    gl.uniform2f(gl.getUniformLocation(program, "resolution"), this.canvas.width, this.canvas.height);
    gl.uniform1f(gl.getUniformLocation(program, "time"), now * 1e-3);
    gl.uniform2f(gl.getUniformLocation(program, "move"), this.mouseMove[0] ?? 0, this.mouseMove[1] ?? 0);
    gl.uniform2f(gl.getUniformLocation(program, "touch"), this.mouseCoords[0] ?? 0, this.mouseCoords[1] ?? 0);
    gl.uniform1i(gl.getUniformLocation(program, "pointerCount"), this.nbrOfPointers);
    if (this.pointerCoords.length >= 2) {
      gl.uniform2fv(gl.getUniformLocation(program, "pointers"), this.pointerCoords);
    }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}

class PointerHandler {
  private scale: number;
  private active = false;
  private pointers = new Map<number, number[]>();
  private lastCoords = [0, 0];
  private moves = [0, 0];

  constructor(element: HTMLCanvasElement, scale: number) {
    this.scale = scale;
    const map = (x: number, y: number) => [x * this.scale, element.height - y * this.scale];

    element.addEventListener("pointerdown", (e) => {
      this.active = true;
      this.pointers.set(e.pointerId, map(e.clientX, e.clientY));
    });

    const release = (e: PointerEvent) => {
      if (this.pointers.size === 1) this.lastCoords = this.first;
      this.pointers.delete(e.pointerId);
      this.active = this.pointers.size > 0;
    };

    element.addEventListener("pointerup", release);
    element.addEventListener("pointerleave", release);

    element.addEventListener("pointermove", (e) => {
      if (!this.active) return;
      this.lastCoords = [e.clientX, e.clientY];
      this.pointers.set(e.pointerId, map(e.clientX, e.clientY));
      this.moves = [this.moves[0] + e.movementX, this.moves[1] + e.movementY];
    });
  }

  updateScale(scale: number) {
    this.scale = scale;
  }

  get count() {
    return this.pointers.size;
  }

  get move() {
    return this.moves;
  }

  get coords() {
    return this.pointers.size > 0 ? Array.from(this.pointers.values()).flat() : [0, 0];
  }

  get first() {
    return this.pointers.values().next().value ?? this.lastCoords;
  }
}

// Hook gérant le cycle de vie WebGL, le redimensionnement et le nettoyage mémoire
const useShaderBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const rendererRef = useRef<WebGLRenderer | null>(null);
  const pointersRef = useRef<PointerHandler | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.max(1, 0.5 * window.devicePixelRatio);
    const renderer = new WebGLRenderer(canvas, dpr);
    if (!renderer.isSupported) return;

    const pointers = new PointerHandler(canvas, dpr);
    rendererRef.current = renderer;
    pointersRef.current = pointers;

    const resize = () => {
      const nextDpr = Math.max(1, 0.5 * window.devicePixelRatio);
      canvas.width = Math.floor(canvas.clientWidth * nextDpr || window.innerWidth * nextDpr);
      canvas.height = Math.floor(canvas.clientHeight * nextDpr || window.innerHeight * nextDpr);
      renderer.updateScale(nextDpr);
      pointers.updateScale(nextDpr);
    };

    renderer.setup();
    renderer.init();
    resize();
    if (renderer.test(defaultShaderSource) === null) {
      renderer.updateShader(defaultShaderSource);
    }

    const loop = (now: number) => {
      renderer.updateMouse(pointers.first);
      renderer.updatePointerCount(pointers.count);
      renderer.updatePointerCoords(pointers.coords);
      renderer.updateMove(pointers.move);
      renderer.render(now);
      animationFrameRef.current = requestAnimationFrame(loop);
    };

    animationFrameRef.current = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrameRef.current !== undefined) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      renderer.reset();
    };
  }, []);

  return canvasRef;
};

export function HeroService({
  trustBadge,
  headline,
  subtitle,
  buttons,
  className = "",
}: HeroServiceProps) {
  const canvasRef = useShaderBackground();

  return (
    <section
      className={`relative flex min-h-[75dvh] w-full items-center justify-center overflow-x-clip bg-background text-foreground ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-85 dark:opacity-100"
      />
      {/* Overlay adaptatif : bleu en light, sombre en dark */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-blue-50/90 via-white/85 to-background dark:from-slate-950/80 dark:via-slate-950/50 dark:to-slate-950"
        aria-hidden="true"
      />

      {/* Entrée Framer Motion au montage pour ne pas bloquer le premier rendu SEO */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 py-20 text-center"
      >
        {trustBadge && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-900/25 bg-blue-950/5 px-5 py-2.5 text-sm text-blue-950 shadow-sm backdrop-blur-md dark:border-amber-300/30 dark:bg-amber-500/15 dark:text-amber-100"
          >
            {trustBadge.icons && trustBadge.icons.length > 0 && (
              <span className="flex items-center gap-1" aria-hidden="true">
                {trustBadge.icons.map((icon, index) => (
                  <span key={index}>{icon}</span>
                ))}
              </span>
            )}
            <span className="font-medium">{trustBadge.text}</span>
          </motion.div>
        )}

        {/* Un seul H1 pour la hiérarchie SEO et l'accessibilité */}
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          <span className="block bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 bg-clip-text text-transparent dark:from-amber-200 dark:via-yellow-300 dark:to-orange-300">
            {headline.line1}
          </span>
          <span className="mt-2 block bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 bg-clip-text text-transparent dark:from-yellow-300 dark:via-orange-400 dark:to-amber-200">
            {headline.line2}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-base font-normal leading-relaxed text-blue-900/80 sm:text-xl dark:text-amber-50/90">
          {subtitle}
        </p>

        {buttons && (
          <div className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            {buttons.primary &&
              (buttons.primary.href ? (
                <a
                  href={buttons.primary.href}
                  onClick={buttons.primary.onClick}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#0f172a] px-8 py-4 text-base font-semibold text-white shadow-md transition hover:bg-blue-950 hover:scale-105 sm:w-auto dark:bg-gradient-to-r dark:from-amber-400 dark:to-orange-500 dark:text-slate-950 dark:hover:shadow-lg dark:hover:shadow-amber-500/25"
                >
                  {buttons.primary.text}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={buttons.primary.onClick}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#0f172a] px-8 py-4 text-base font-semibold text-white shadow-md transition hover:bg-blue-950 hover:scale-105 sm:w-auto dark:bg-gradient-to-r dark:from-amber-400 dark:to-orange-500 dark:text-slate-950 dark:hover:shadow-lg dark:hover:shadow-amber-500/25"
                >
                  {buttons.primary.text}
                </button>
              ))}

            {buttons.secondary &&
              (buttons.secondary.href ? (
                <a
                  href={buttons.secondary.href}
                  onClick={buttons.secondary.onClick}
                  className="inline-flex w-full items-center justify-center rounded-full border border-blue-900/25 bg-white/90 px-8 py-4 text-base font-semibold text-blue-950 shadow-sm backdrop-blur-sm transition hover:bg-blue-50 hover:scale-105 sm:w-auto dark:border-amber-200/35 dark:bg-slate-950/50 dark:text-amber-50 dark:hover:bg-slate-900/70"
                >
                  {buttons.secondary.text}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={buttons.secondary.onClick}
                  className="inline-flex w-full items-center justify-center rounded-full border border-blue-900/25 bg-white/90 px-8 py-4 text-base font-semibold text-blue-950 shadow-sm backdrop-blur-sm transition hover:bg-blue-50 hover:scale-105 sm:w-auto dark:border-amber-200/35 dark:bg-slate-950/50 dark:text-amber-50 dark:hover:bg-slate-900/70"
                >
                  {buttons.secondary.text}
                </button>
              ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}

export default HeroService;