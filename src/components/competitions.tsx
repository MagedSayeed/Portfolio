"use client";

import Image from "next/image";
import { useRef } from "react";
import { competitions } from "@/data/competitions";
import { createJourney } from "@/lib/journey";
import { gsap, media, smooth, useGSAP } from "@/lib/motion";
import { scrollScene, screensFrom } from "@/lib/scroll-scene";
import styles from "./competitions.module.css";

export function Competitions() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = section.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add(media.wide, () => {
        const journey = createJourney(root);
        let enter = 0;
        let travel = 0;

        const cleanups = [
          scrollScene(
            () => {
              // Also runs when the window changes size, so the line follows the new layout.
              journey.measure();
              return screensFrom(root, -0.85, 0)();
            },
            (progress) => {
              enter = progress;
              journey.draw(enter, travel);
            },
          ),
          scrollScene(
            () => ({ start: root.offsetTop, end: root.offsetTop + root.offsetHeight - window.innerHeight }),
            (progress) => {
              travel = progress;
              journey.draw(enter, travel);
            },
          ),
        ];

        return () => {
          cleanups.forEach((cleanup) => cleanup());
          journey.reset();
        };
      });

      mm.add(media.phone, () => {
        gsap.fromTo(
          "[data-road]",
          { "--done": 0 },
          { "--done": 1, ease: "none", scrollTrigger: { trigger: "[data-road]", start: "top 72%", end: "bottom 72%", scrub: true } },
        );

        gsap.utils.toArray<HTMLElement>("[data-stop]").forEach((stop) => {
          const find = gsap.utils.selector(stop);
          const story = find("[data-story]")[0];
          const dot = find("[data-dot]")[0];

          gsap.from(find("[data-shot]"), {
            y: 50,
            scale: 0.9,
            opacity: 0.15,
            ease: smooth,
            scrollTrigger: { trigger: stop, start: "top 95%", end: "top 50%", scrub: true },
          });
          gsap.from(find("[data-text]"), {
            opacity: 0,
            ease: smooth,
            scrollTrigger: { trigger: story, start: "top 96%", end: "top 70%", scrub: true },
          });
          gsap.to(dot!, {
            borderColor: "#ffb994",
            duration: 0.2,
            scrollTrigger: { trigger: dot, start: "top 72%", toggleActions: "play none none reverse" },
          });
        });
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} id="competitions" aria-labelledby="competitions-title" className={styles.section}>
      <div className={styles.stage}>
        <div className={styles.top}>
          <h2 id="competitions-title" className="section-title">
            My competitive programming journey
          </h2>
          <p>
            It started with one qualification in 2023. Two years later, I was competing at the Africa and Arab
            championship.
          </p>
        </div>

        <div data-road className={styles.road}>
          <ol className="contents">
            {competitions.map(({ id, year, title, event, story, image, alt, focus }) => (
              <li key={id} data-stop className={styles.stop}>
                <div data-shot className={styles.shot}>
                  <Image
                    data-image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 820px) 100vw, 72vh"
                    // Loads early, after the more urgent files, so it never pops in while scrolling.
                    loading="eager"
                    fetchPriority="low"
                    style={{ objectPosition: focus }}
                  />
                </div>
                <div data-story className={styles.story}>
                  <span data-dot className={styles.dot} />
                  <div data-text>
                    <p className={styles.year}>{year}</p>
                    <h3>{title}</h3>
                    <p className={styles.event}>{event}</p>
                    <p className={styles.text}>{story}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <svg data-line aria-hidden="true" className={styles.line}>
            <path />
            <path />
          </svg>
          <span data-traveller aria-hidden="true" className={styles.traveller} />
        </div>

        <p className={styles.note}>I also volunteer as a coach at SHAC ICPC</p>
      </div>
    </section>
  );
}
