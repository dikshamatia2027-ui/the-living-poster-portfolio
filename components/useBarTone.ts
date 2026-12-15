import { useLayoutEffect, type RefObject } from "react";

type Tone = "cream" | "dark" | "light";
type Ground = { el: HTMLElement; tone: Tone | null; clipped: HTMLElement | null };

const channels = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number);

const brightness = (r: number, g: number, b: number) => (r * 0.299 + g * 0.587 + b * 0.114) / 255;

/** Photos are shrunk to a few blocks, so the part behind a link can be read. */
const BLOCKS = 12;
const photos = new Map<string, Uint8ClampedArray>();
function photoTone(img: HTMLImageElement, box: DOMRect, x: number, y: number): Tone | null {
  if (!img.complete || !img.naturalWidth) return null;
  let blocks = photos.get(img.currentSrc);
  if (!blocks) {
    const small = document.createElement("canvas");
    small.width = small.height = BLOCKS;
    const pen = small.getContext("2d")!;
    pen.drawImage(img, 0, 0, BLOCKS, BLOCKS);
    blocks = pen.getImageData(0, 0, BLOCKS, BLOCKS).data;
    photos.set(img.currentSrc, blocks);
  }
  const at = (n: number) => Math.min(BLOCKS - 1, Math.max(0, Math.floor(n * BLOCKS)));
  const i = (at((y - box.top) / box.height) * BLOCKS + at((x - box.left) / box.width)) * 4;
  if (blocks[i + 3] < 250) return null; // a cut-out: whatever is behind it counts instead
  return brightness(blocks[i], blocks[i + 1], blocks[i + 2]) > 0.5 ? "light" : "dark";
}

/** Every large painted area on the page, back to front, and whether ink or cream reads better on it. */
function findGrounds(): Ground[] {
  const grounds: Ground[] = [];
  const cream = getComputedStyle(document.body).backgroundColor;
  document.querySelectorAll<HTMLElement>("[data-page], [data-page] *, [data-clip], [data-clip] *").forEach((el) => {
    if (!(el instanceof HTMLElement) || el.offsetWidth < window.innerWidth * 0.2 || el.offsetHeight < 40) return;
    const clipped = el.closest<HTMLElement>("[data-clip]");
    if (el instanceof HTMLImageElement) return void grounds.push({ el, tone: null, clipped });
    const color = getComputedStyle(el).backgroundColor;
    const [r, g, b, a = 1] = channels(color);
    if (a < 1) return;
    grounds.push({ el, tone: color === cream ? "cream" : brightness(r, g, b) > 0.55 ? "light" : "dark", clipped });
  });
  return grounds;
}

/** Whether a point shows through the hoop that a layer is clipped to. */
function shows(layer: HTMLElement, x: number, y: number, pen: CanvasRenderingContext2D) {
  const clip = layer.style.clipPath;
  if (getComputedStyle(layer).visibility === "hidden" || clip.startsWith("circle")) return false;
  const path = clip.match(/path\("(.+)"\)/)?.[1];
  if (!path) return true;
  const box = layer.getBoundingClientRect();
  return pen.isPointInPath(new Path2D(path), x - box.left, y - box.top);
}

/**
 * The nav bar is bare text on a clear bar. This keeps each link readable by setting data-tone to match
 * whatever is behind it right now, including the next page while a hoop opens on to it.
 */
export function useBarTone(bar: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const links = [...bar.current!.querySelectorAll("a")];
    const pen = document.createElement("canvas").getContext("2d")!;
    let grounds = findGrounds();
    let stale = false, raf = 0, frames = 0;

    const paint = () => {
      if (stale) grounds = findGrounds();
      stale = false;
      const boxes = grounds.map((g) => g.el.getBoundingClientRect());
      const tones = links.map((link) => {
        const l = link.getBoundingClientRect();
        const x = l.left + l.width / 2, y = l.top + l.height / 2;
        for (let i = grounds.length - 1; i >= 0; i--) {
          const { el, clipped } = grounds[i], b = boxes[i];
          if (b.left > x || b.right < x || b.top > y || b.bottom < y || (clipped && !shows(clipped, x, y, pen))) continue;
          const tone = grounds[i].tone ?? photoTone(el as HTMLImageElement, b, x, y);
          if (tone) return tone;
        }
        return "cream";
      });
      links.forEach((link, i) => (link.dataset.tone = tones[i]));
    };
    // Two frames, so the scroll scenes have drawn their final position by the second one.
    const tick = () => {
      paint();
      raf = --frames > 0 ? requestAnimationFrame(tick) : 0;
    };
    const queue = () => {
      frames = 2;
      raf ||= requestAnimationFrame(tick);
    };
    const refresh = () => {
      stale = true;
      queue();
    };

    paint();
    const pages = new MutationObserver(refresh);
    pages.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", refresh);
    return () => {
      cancelAnimationFrame(raf);
      pages.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", refresh);
    };
  }, [bar]);
}
