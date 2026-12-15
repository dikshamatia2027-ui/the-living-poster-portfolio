"use client";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { HoopPose, Loop } from "@/content/media";
import s from "./home.module.css";

/** Fired on every new video frame, so the drawn hoop can follow the real one. */
export const HOOP_EVENT = "hooppose";
export type HoopEvent = CustomEvent<HoopPose>;

const VERTEX = `attribute vec2 p; varying vec2 uv;
void main() { uv = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;
// The video holds the picture in its top half and the transparency in its bottom half.
const FRAGMENT = `precision mediump float; varying vec2 uv; uniform sampler2D t; uniform float px;
void main() {
  float y = clamp(uv.y * .5, px, .5 - px);
  float a = smoothstep(.03, .97, texture2D(t, vec2(uv.x, y + .5)).g);
  gl_FragColor = vec4(texture2D(t, vec2(uv.x, y)).rgb * a, a);
}`;

function painter(canvas: HTMLCanvasElement, height: number) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  gl.uniform1f(gl.getUniformLocation(program, "px"), 0.75 / (height * 2));
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  return (video: HTMLVideoElement) => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

/**
 * A short cut-out video that loops like a GIF. The still picture is what loads first, and it stays
 * if the visitor prefers reduced motion or the browser will not play the video, or if it is `frozen`.
 */
export function HeroLoop({ loop, frozen }: { loop: Loop; frozen?: boolean }) {
  const reduced = useReducedMotion();
  const canvas = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(true);
  const wanted = useRef(true);
  const { still, src, fps, hoop } = loop;

  useEffect(() => {
    const v = video.current!;
    const c = canvas.current!;
    if (reduced || frozen) return;
    const paint = painter(c, still.height);
    if (!paint) return;
    const perFrame: boolean = "requestVideoFrameCallback" in HTMLVideoElement.prototype;
    let handle = 0;
    let shown = -1;

    const draw = (time: number) => {
      const i = Math.round(time * fps) % hoop.length;
      if (i === shown) return;
      paint(v);
      if (shown < 0) setPlaying(true);
      shown = i;
      c.dispatchEvent(new CustomEvent(HOOP_EVENT, { bubbles: true, detail: hoop[i] }));
    };
    const next = () => {
      handle = perFrame
        ? v.requestVideoFrameCallback((_, frame) => (draw(frame.mediaTime), next()))
        : requestAnimationFrame(() => {
            if (v.readyState > 1 && !v.paused) draw(Math.floor(v.currentTime * fps) / fps);
            next();
          });
    };
    next();
    v.muted = true; // the server-rendered tag leaves this off, and browsers only autoplay muted video
    v.src = src;

    // Only play while the figure can be seen.
    let visible = false;
    const start = () => {
      if (visible && wanted.current && v.paused) v.play().catch(() => {});
    };
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else v.pause();
    });
    seen.observe(c);
    // Some browsers refuse the first request, so ask again at the next good moment.
    v.addEventListener("canplay", start);
    document.addEventListener("visibilitychange", start);
    window.addEventListener("pointerup", start, { once: true });
    return () => {
      seen.disconnect();
      v.removeEventListener("canplay", start);
      document.removeEventListener("visibilitychange", start);
      window.removeEventListener("pointerup", start);
      if (perFrame) v.cancelVideoFrameCallback(handle);
      else cancelAnimationFrame(handle);
      v.pause();
      v.removeAttribute("src");
      v.load();
      setPlaying(false);
    };
  }, [reduced, frozen, src, fps, hoop, still.height]);

  const toggle = () => {
    const v = video.current!;
    wanted.current = v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className={s.loop} data-playing={playing || undefined}>
      <Image src={still.src} width={still.width} height={still.height} alt={still.alt} sizes="(max-width: 800px) 95vw, 60vw" preload />
      <canvas ref={canvas} width={still.width} height={still.height} aria-hidden="true" />
      {/* Full size and behind the canvas: Safari stops muted videos that it considers hidden. */}
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      />
      {playing && (
        <button type="button" className={s.pause} onClick={toggle} aria-label={paused ? "Play the hula hoop video" : "Pause the hula hoop video"}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={paused ? "M7 4l13 8-13 8z" : "M6 4h4v16H6zM14 4h4v16h-4z"} fill="currentColor" />
          </svg>
        </button>
      )}
    </div>
  );
}
