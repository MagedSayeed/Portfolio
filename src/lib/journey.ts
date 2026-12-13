import { clamp, mix, progress, smooth } from "./motion";

type Stop = {
  element: HTMLElement;
  shot: HTMLElement;
  image: HTMLElement;
  text: HTMLElement;
  dot: HTMLElement;
  /** Where the line passes through this stop. */
  x: number;
  y: number;
  /** How far the road moves for this stop to sit in the middle of the screen. */
  camera: number;
};

type Point = { x: number; y: number; length: number };

const samples = 400;

const pick = (root: Element, name: string) => {
  const element = root.querySelector<HTMLElement>(`[data-${name}]`);
  if (!element) throw new Error(`The journey needs a [data-${name}] element.`);
  return element;
};

/** The sideways journey on wide screens: a line that draws itself from one stop to the next. */
export function createJourney(section: HTMLElement) {
  const road = pick(section, "road");
  const traveller = pick(section, "traveller");
  const [ahead, done] = section.querySelectorAll<SVGPathElement>("[data-line] path");
  if (!ahead || !done) throw new Error("The journey needs two line paths.");

  const stops = [...section.querySelectorAll<HTMLElement>("[data-stop]")].map<Stop>((element) => ({
    element,
    shot: pick(element, "shot"),
    image: pick(element, "image"),
    text: pick(element, "text"),
    dot: pick(element, "dot"),
    x: 0,
    y: 0,
    camera: 0,
  }));
  const lastIndex = stops.length - 1;
  const stopAt = (index: number) => stops[index] as Stop;

  let points: Point[] = [];
  let lineLength = 0;

  /** Finds the stops on the page and draws a curve through them. */
  function measure() {
    const width = window.innerWidth;
    const origin = road.getBoundingClientRect();

    for (const stop of stops) {
      const dot = stop.dot.getBoundingClientRect();
      stop.x = dot.left - origin.left + dot.width / 2;
      stop.y = dot.top - origin.top + dot.height / 2;
      stop.camera = stop.element.offsetLeft + stop.element.offsetWidth / 2 - width / 2;
    }

    const start = { x: stopAt(0).x - width, y: stopAt(0).y + 90 };
    const end = { x: stopAt(lastIndex).x + width, y: stopAt(lastIndex).y - 120 };
    let path = `M${start.x} ${start.y}`;
    let previous = start;

    for (const next of [...stops, end]) {
      const middle = (previous.x + next.x) / 2;
      path += ` C${middle} ${previous.y} ${middle} ${next.y} ${next.x} ${next.y}`;
      previous = next;
    }

    ahead!.setAttribute("d", path);
    done!.setAttribute("d", path);
    lineLength = done!.getTotalLength();
    done!.style.strokeDasharray = `${lineLength}`;
    points = Array.from({ length: samples + 1 }, (_, index) => {
      const length = (lineLength * index) / samples;
      const { x, y } = done!.getPointAtLength(length);
      return { x, y, length };
    });
  }

  /** Where the line is at a horizontal position. */
  function pointAt(x: number): Point {
    const index = Math.max(1, points.findIndex((point) => point.x >= x));
    const from = points[index - 1] as Point;
    const to = points[index] as Point;
    const amount = clamp(0, 1, (x - from.x) / (to.x - from.x || 1));

    return { x, y: mix(from.y, to.y, amount), length: mix(from.length, to.length, amount) };
  }

  /** `enter` is how far the section has arrived, `travel` how far along the road we are. Both go from 0 to 1. */
  function draw(enter: number, travel: number) {
    if (!points.length) return;

    const width = window.innerWidth;
    // The last stop stays in place for a moment before the section ends.
    const place = Math.min(travel * (lastIndex + 0.35), lastIndex);
    const index = Math.min(Math.floor(place), lastIndex - 1);
    const from = stopAt(index);
    const to = stopAt(index + 1);
    const part = place - index;
    const amount = mix(part, smooth(part), 0.75);

    const camera = mix(from.camera, to.camera, amount);
    const x = enter < 1 ? mix(from.x - width * 0.75, from.x, smooth(enter)) : mix(from.x, to.x, amount);
    const point = pointAt(x);

    road.style.transform = `translate3d(${-camera}px, 0, 0)`;
    traveller.style.transform = `translate(${x}px, ${point.y}px)`;
    done!.style.strokeDashoffset = `${lineLength - point.length}`;

    for (const stop of stops) {
      const photo = progress(x, stop.x - width * 0.62, stop.x - width * 0.14);
      const text = progress(x, stop.x - width * 0.16, stop.x - 4);
      const offset = (stop.element.offsetLeft + stop.shot.offsetWidth / 2 - camera - width / 2) / width;

      stop.shot.style.opacity = `${mix(0.12, 1, photo)}`;
      stop.shot.style.transform = `scale(${mix(0.82, 1, photo)}) rotate(${mix(5, 0, photo)}deg)`;
      stop.image.style.transform = `scale(1.12) translateX(${clamp(-5, 5, offset * -7)}%)`;
      stop.text.style.opacity = `${text}`;
      stop.text.style.transform = `translateY(${(1 - text) * 34}px)`;
      stop.dot.toggleAttribute("data-reached", text > 0.95);
    }
  }

  function reset() {
    for (const element of [road, traveller, ...stops.flatMap((stop) => [stop.shot, stop.image, stop.text])]) {
      element.style.transform = "";
      element.style.opacity = "";
    }
    stops.forEach((stop) => stop.dot.removeAttribute("data-reached"));
  }

  return { measure, draw, reset };
}
