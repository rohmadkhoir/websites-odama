"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const MAX_RIPPLES = 12;

const VERTEX = /* glsl */ `
  void main() {
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  precision highp float;

  uniform vec2 uRes;
  uniform float uTime;
  uniform float uPixelSize;
  uniform float uEdgeFade;
  uniform float uDensity;
  uniform vec3 uRipples[${MAX_RIPPLES}]; // xy = px position, z = start time (-1 = unused)

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec2 frag = gl_FragCoord.xy;
    vec2 uv = frag / uRes;

    float cellSize = uPixelSize;
    vec2 cell = floor(frag / cellSize);
    vec2 cellCenter = (cell + 0.5) * cellSize;
    float rnd = hash(cell);

    // Slow twinkling base pattern
    float t1 = floor(uTime * 1.6);
    float t2 = t1 + 1.0;
    float f = fract(uTime * 1.6);
    float n = mix(hash(cell + t1 * 0.71), hash(cell + t2 * 0.71), f);
    float base = smoothstep(1.0 - 0.055 * uDensity, 1.0, n) * 0.45;

    // Click shockwaves
    float energy = 0.0;
    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec3 r = uRipples[i];
      if (r.z < 0.0) continue;
      float age = uTime - r.z;
      if (age < 0.0 || age > 2.2) continue;
      float d = distance(cellCenter, r.xy);
      float radius = age * 520.0;
      float band = 70.0 + age * 90.0;
      float wave = exp(-pow((d - radius) / band, 2.0));
      energy += wave * pow(1.0 - age / 2.2, 1.4);
    }

    float intensity = clamp(base + energy * 1.35, 0.0, 1.0);
    float on = step(rnd, intensity);

    // Draw a small square inside each cell
    vec2 local = abs(frag - cellCenter);
    float dot_ = step(max(local.x, local.y), cellSize * 0.32);

    // Edge fade
    float m = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
    float fade = smoothstep(0.0, uEdgeFade, m);

    float alpha = on * dot_ * fade * (0.22 + energy * 0.65);
    gl_FragColor = vec4(vec3(1.0), alpha);
  }
`;

export default function PixelBlast({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const ripples = Array.from(
      { length: MAX_RIPPLES },
      () => new THREE.Vector3(0, 0, -1)
    );

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthTest: false,
      uniforms: {
        uRes: { value: new THREE.Vector2(1, 1) },
        uTime: { value: 0 },
        uPixelSize: { value: 6 },
        uEdgeFade: { value: 0.17 },
        uDensity: { value: 1.4 },
        uRipples: { value: ripples },
      },
    });

    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));

    const dpr = () => Math.min(window.devicePixelRatio, 2);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      renderer.setSize(w, h, false);
      material.uniforms.uRes.value.set(w * dpr(), h * dpr());
      material.uniforms.uPixelSize.value = 6 * dpr();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let rippleIndex = 0;
    const clock = new THREE.Clock();

    const onPointerDown = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      const x = (e.clientX - rect.left) * dpr();
      const y = (rect.height - (e.clientY - rect.top)) * dpr();
      ripples[rippleIndex].set(x, y, clock.getElapsedTime());
      rippleIndex = (rippleIndex + 1) % MAX_RIPPLES;
    };
    // Listen on window so clicks anywhere over the hero spawn a blast
    const onWindowPointer = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        onPointerDown(e);
      }
    };
    window.addEventListener("pointerdown", onWindowPointer);

    let raf = 0;
    const loop = () => {
      material.uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", onWindowPointer);
      ro.disconnect();
      renderer.dispose();
      material.dispose();
      host.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={hostRef} className={className} aria-hidden />;
}
