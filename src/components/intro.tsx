"use client";

import { Download } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { about, site } from "@/data/site";
import { clamp, gsap, media, smooth, useGSAP } from "@/lib/motion";
import { scrollScene, screensFrom } from "@/lib/scroll-scene";
import styles from "./intro.module.css";

const restingLight = { x: 50, y: 36 };
/** How much of the remaining distance the light covers in each 1/60 of a second. */
const lightGlide = 0.09;

/** The hero and "About me": one portrait, one scroll timeline. Scrolling back reverses it. */
export function Intro() {
  const section = useRef<HTMLElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const lit = useRef<HTMLImageElement>(null);
  const target = useRef(restingLight);

  useGSAP(
    () => {
      gsap.matchMedia().add(media.wide, () => {
        const root = section.current;
        if (!root) return;
        const find = gsap.utils.selector(root);

        const timeline = gsap
          .timeline({ paused: true, defaults: { ease: smooth } })
          .fromTo(find("[data-first]"), { x: "0vw" }, { x: "-60vw", duration: 0.48 }, 0.04)
          .fromTo(find("[data-last]"), { x: "0vw" }, { x: "60vw", duration: 0.48 }, 0.04)
          .fromTo(photo.current, { x: "0vw", scale: 1 }, { x: "-27vw", scale: 0.86, duration: 0.48 }, 0.04)
          .fromTo(find("[data-action]"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.17 }, 0.03)
          .fromTo(find("[data-about]"), { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0.36)
          .fromTo(find("[data-about]"), { yPercent: -50, y: 60 }, { yPercent: -50, y: 0, duration: 0.24 }, 0.36)
          .fromTo(find("[data-word]"), { opacity: 0.2 }, { opacity: 1, duration: 0.1, stagger: 0.035 }, 0.46)
          .set({}, {}, 1);
        // The scene fades while Skills slides over it.
        const fade = gsap.fromTo(find("[data-scene]"), { opacity: 1 }, { opacity: 0, ease: smooth, paused: true });

        const cleanups = [
          scrollScene(screensFrom(root, 0, 1.8), (progress) => timeline.progress(progress)),
          scrollScene(screensFrom(root, 2, 2.8), (progress) => fade.progress(progress)),
        ];
        return () => cleanups.forEach((cleanup) => cleanup());
      });
    },
    { scope: section },
  );

  // The light glides after the mouse.
  useEffect(() => {
    const light = { ...restingLight };
    const glide = (_time: number, elapsed: number) => {
      const x = target.current.x - light.x;
      const y = target.current.y - light.y;
      if (Math.abs(x) + Math.abs(y) < 0.1) return;

      const amount = 1 - Math.pow(1 - lightGlide, elapsed / (1000 / 60));
      light.x += x * amount;
      light.y += y * amount;
      lit.current?.style.setProperty("--mx", `${light.x}%`);
      lit.current?.style.setProperty("--my", `${light.y}%`);
    };

    gsap.ticker.add(glide);
    return () => gsap.ticker.remove(glide);
  }, []);

  // Listens on the window: the menu and the hidden About text lie over parts of the portrait.
  useEffect(() => {
    const wide = window.matchMedia(media.wide);

    const rest = () => {
      target.current = restingLight;
    };
    const followPointer = (event: PointerEvent) => {
      if (!section.current || !photo.current || event.pointerType === "touch" || !wide.matches) return;
      if (event.clientY > section.current.getBoundingClientRect().bottom) return rest();

      const box = photo.current.getBoundingClientRect();
      target.current = {
        x: clamp(18, 82, ((event.clientX - box.left) / box.width) * 100),
        y: clamp(12, 78, ((event.clientY - box.top) / box.height) * 100),
      };
    };

    window.addEventListener("pointermove", followPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", rest);
    return () => {
      window.removeEventListener("pointermove", followPointer);
      document.documentElement.removeEventListener("pointerleave", rest);
    };
  }, []);

  return (
    <section ref={section} className={styles.intro}>
      <span id="about" className={styles.anchor} />
      <div className={styles.stage}>
        <div data-scene className={styles.scene}>
          <div className={styles.hero}>
            <div ref={photo} className={styles.photo}>
              <div className={styles.fade}>
                <Image src="/images/maged.webp" alt="" fill preload quality={85} sizes="(max-width: 820px) 128vw, 112vh" className={styles.dim} />
                <Image
                  ref={lit}
                  src="/images/maged.webp"
                  alt="Portrait of Maged Sayed"
                  fill
                  preload
                  quality={85}
                  sizes="(max-width: 820px) 128vw, 112vh"
                  className={styles.lit}
                />
              </div>
            </div>
            <h1 className={styles.name}>
              <span data-first>Maged</span> <span data-last>Sayed</span>
            </h1>
            <div data-action className={styles.action}>
              <a href={site.resume} download className="btn btn-light gap-2.5">
                <Download size={19} aria-hidden="true" />
                Download resume
              </a>
            </div>
          </div>

          <div data-about className={styles.about}>
            <h2 aria-label={about.title}>
              {about.title.split(" ").map((word, index) => (
                <span key={index} data-word aria-hidden="true">
                  {word}{" "}
                </span>
              ))}
            </h2>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
