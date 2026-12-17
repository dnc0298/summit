"use client";

import { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

const VERTEX_SHADER = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec4 uColor;
uniform vec4 uSecondary;
uniform vec4 uSheenColor;
uniform float uSheen;
uniform float uScale;
uniform float uDepth;
uniform float uSoftness;
uniform float uAngle;
uniform float uSpeed;
out vec4 fragColor;

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy) * 2.0 - 1.0;
}
float gnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash22(i), f);
  float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}
vec3 toLinear(vec3 c) { return pow(max(c, 0.0), vec3(2.2)); }
vec3 toGamma(vec3 c) { return pow(max(c, 0.0), vec3(1.0 / 2.2)); }

float cloth(vec2 p, float t) {
  float bend = gnoise(p * vec2(0.28, 0.4) + vec2(t * 0.04, -t * 0.03)) * 4.0;
  bend += gnoise(p * vec2(0.6, 0.7) + vec2(-t * 0.05, t * 0.04) + 7.3) * 1.2;
  float h = sin(p.y * 2.4 + bend + t * 0.2) * 0.5;
  h += sin(p.y * 1.3 - p.x * 0.35 + bend * 0.7 - t * 0.13) * 0.5;
  return h;
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * max(uScale, 0.05) * 3.0;
  p = rot2(radians(uAngle)) * p;
  float t = uTime * uSpeed;

  float e = 0.004 * max(uScale, 0.05);
  float h = cloth(p, t);
  float hx = cloth(p + vec2(e, 0.0), t);
  float hy = cloth(p + vec2(0.0, e), t);
  float depth = mix(0.08, 0.7, clamp(uDepth, 0.0, 1.0));
  vec3 n = normalize(vec3(-(hx - h) / e * depth, -(hy - h) / e * depth, 1.0));

  vec3 light = normalize(vec3(-0.35, 0.55, 0.75));
  float diffuse = clamp(dot(n, light), 0.0, 1.0);
  vec3 halfVector = normalize(light + vec3(0.0, 0.0, 1.0));
  float soft = clamp(uSoftness, 0.0, 1.0);
  float spec = pow(clamp(dot(n, halfVector), 0.0, 1.0), mix(90.0, 10.0, soft));
  float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 1.5);

  vec2 dir = rot2(radians(uAngle)) * vec2(0.0, 1.0);
  float blend = smoothstep(-0.7, 0.7, dot((uv - 0.5) * vec2(aspect, 1.0), dir) + h * 0.15);
  vec3 base = mix(toLinear(uColor.rgb), toLinear(uSecondary.rgb), blend);
  float alpha = mix(uColor.a, uSecondary.a, blend);
  vec3 shade = base * mix(0.35, 1.25, diffuse * diffuse);
  shade += toLinear(uSheenColor.rgb) * (spec * 0.8 + rim * 0.12) * clamp(uSheen, 0.0, 1.0);
  fragColor = vec4(clamp(toGamma(shade), 0.0, 1.0), alpha);
}
`;

function colorUniform(hex) {
  const value = hex.replace(/^#/, "");
  const full = value.length === 3 ? value.split("").map((part) => part + part).join("") : value;
  if (!/^[\da-f]{6}$/i.test(full)) return [0, 0, 0, 1];
  return [
    parseInt(full.slice(0, 2), 16) / 255,
    parseInt(full.slice(2, 4), 16) / 255,
    parseInt(full.slice(4, 6), 16) / 255,
    1,
  ];
}

export function Silk({
  color = "#000000",
  secondaryColor = "#171717",
  sheenColor = "#787878",
  sheen = 0.24,
  scale = 1,
  depth = 0.5,
  softness = 0.65,
  angle = -18,
  speed = 0.45,
  paused = false,
  className = "",
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    const compact = window.matchMedia("(pointer: coarse), (max-width: 767px)").matches;
    try {
      renderer = new Renderer({
        webgl: 2,
        alpha: true,
        antialias: false,
        premultipliedAlpha: false,
        dpr: Math.min(window.devicePixelRatio || 1, compact ? 1 : 2),
      });
    } catch (error) {
      console.error("Silk background could not initialize:", error);
      return undefined;
    }

    if (!renderer.isWebgl2) {
      renderer.gl.getExtension("WEBGL_lose_context")?.loseContext();
      return undefined;
    }

    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    const canvas = gl.canvas;
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.position = "absolute";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const uniforms = {
      uResolution: { value: [1, 1] },
      uTime: { value: 0 },
      uColor: { value: colorUniform(color) },
      uSecondary: { value: colorUniform(secondaryColor) },
      uSheenColor: { value: colorUniform(sheenColor) },
      uSheen: { value: sheen },
      uScale: { value: scale },
      uDepth: { value: depth },
      uSoftness: { value: softness },
      uAngle: { value: angle },
      uSpeed: { value: speed },
    };

    let program;
    try {
      program = new Program(gl, {
        vertex: VERTEX_SHADER,
        fragment: FRAGMENT_SHADER,
        uniforms,
        transparent: false,
        depthTest: false,
        depthWrite: false,
      });
    } catch (error) {
      console.error("Silk shader could not compile:", error);
      container.removeChild(canvas);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      return undefined;
    }

    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let time = 0;
    let lastFrame = 0;
    let pageVisible = !document.hidden;

    const draw = () => {
      program.uniforms.uTime.value = time;
      renderer.render({ scene: mesh });
    };
    const shouldAnimate = () => speed > 0 && !paused && !motionQuery.matches && pageVisible;
    const frame = (now) => {
      raf = 0;
      if (!shouldAnimate()) return;
      if (compact && lastFrame && now - lastFrame < 1000 / 30 - 1) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const delta = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 0;
      lastFrame = now;
      time += delta;
      draw();
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (!shouldAnimate() || raf !== 0) return;
      lastFrame = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf !== 0) cancelAnimationFrame(raf);
      raf = 0;
      lastFrame = 0;
    };
    const onContextLost = (event) => {
      event.preventDefault();
      stop();
      canvas.style.visibility = "hidden";
    };
    canvas.addEventListener("webglcontextlost", onContextLost);
    const resize = () => {
      const rect = container.getBoundingClientRect();
      renderer.setSize(Math.max(1, Math.floor(rect.width)), Math.max(1, Math.floor(rect.height)));
      program.uniforms.uResolution.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
      draw();
    };
    const onVisibilityChange = () => {
      pageVisible = !document.hidden;
      if (pageVisible) start();
      else stop();
    };
    const onMotionChange = () => {
      if (motionQuery.matches) {
        stop();
        draw();
      } else {
        start();
      }
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    motionQuery.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      motionQuery.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      program.remove();
      if (canvas.parentNode === container) container.removeChild(canvas);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [angle, color, depth, paused, scale, secondaryColor, sheen, sheenColor, softness, speed]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}

export default Silk;
