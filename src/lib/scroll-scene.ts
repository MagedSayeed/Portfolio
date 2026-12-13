import { clamp, gsap } from "./motion";

type Range = { start: number; end: number };
type Scene = { measure: () => Range; draw: (progress: number) => void; range: Range; drawn: number };

/** How much of the remaining distance is covered in each 1/60 of a second. */
const glide = 0.16;
/** Longer jumps, such as menu links, go straight to their place. Measured in screens. */
const longestGlide = 1.2;

// One position for the whole page. It glides after the real scroll position, so every scene moves
// evenly and together, however uneven the steps of the mouse wheel are.
const scenes = new Set<Scene>();
let position = 0;
let gliding = false;
let resizes: ResizeObserver | undefined;

function draw(scene: Scene) {
  const { start, end } = scene.range;
  const progress = clamp(0, 1, (position - start) / (end - start || 1));
  if (progress === scene.drawn) return;

  scene.drawn = progress;
  scene.draw(progress);
}

function step(_time: number, elapsed: number) {
  const distance = window.scrollY - position;
  const arrived = Math.abs(distance) < 0.4 || Math.abs(distance) > window.innerHeight * longestGlide;

  // The same speed on 60 Hz and 144 Hz screens.
  position = arrived ? window.scrollY : position + distance * (1 - Math.pow(1 - glide, elapsed / (1000 / 60)));
  scenes.forEach(draw);
  if (arrived) stop();
}

function start() {
  if (gliding) return;
  gliding = true;
  gsap.ticker.add(step);
}

function stop() {
  gliding = false;
  gsap.ticker.remove(step);
}

/** Runs when the page changes size: scenes find their place again and are drawn at once. */
function refresh() {
  position = window.scrollY;
  scenes.forEach((scene) => {
    scene.range = scene.measure();
    scene.drawn = -1;
    draw(scene);
  });
}

/** Calls `draw` with a progress from 0 to 1 while the page scrolls through a range. Returns a cleanup. */
export function scrollScene(measure: Scene["measure"], drawScene: Scene["draw"]) {
  if (!scenes.size) {
    position = window.scrollY;
    window.addEventListener("scroll", start, { passive: true });
    window.addEventListener("resize", refresh);
    resizes = new ResizeObserver(refresh);
    resizes.observe(document.body);
  }

  const scene: Scene = { measure, draw: drawScene, range: measure(), drawn: -1 };
  scenes.add(scene);
  draw(scene);

  return () => {
    scenes.delete(scene);
    if (scenes.size) return;
    stop();
    resizes?.disconnect();
    window.removeEventListener("scroll", start);
    window.removeEventListener("resize", refresh);
  };
}

/** A range around an element, in screens: 0 is when its top reaches the top of the window. */
export const screensFrom = (element: HTMLElement, from: number, to: number) => () => ({
  start: element.offsetTop + from * window.innerHeight,
  end: element.offsetTop + to * window.innerHeight,
});
