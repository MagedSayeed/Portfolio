"use client";

import { Download } from "lucide-react";
import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { about, site } from "@/data/site";
import { clamp, gsap, media, scrub, smooth, useGSAP } from "@/lib/motion";
import styles from "./intro.module.css";

const restingLight = { x: 50, y: 36 };

/** The hero and "About me": one portrait, one scroll timeline. Scrolling back reverses it. */
export function Intro() {
  const section = useRef<HTMLElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const lit = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(media.wide, () => {
        const find = gsap.utils.selector(section);

        gsap
          .timeline({
            defaults: { ease: smooth },
            scrollTrigger: {
              trigger: section.current,
              start: "top top",
              end: () => `+=${window.innerHeight * 1.8}`,
              scrub,
              invalidateOnRefresh: true,
            },
          })
          .to(find("[data-first]"), { x: "-60vw", duration: 0.48 }, 0.04)
          .to(find("[data-last]"), { x: "60vw", duration: 0.48 }, 0.04)
          .to(photo.current, { x: "-27vw", scale: 0.86, duration: 0.48 }, 0.04)
          .to(find("[data-action]"), { autoAlpha: 0, duration: 0.17 }, 0.03)
          .fromTo(find("[data-about]"), { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0.36)
          .fromTo(find("[data-about]"), { yPercent: -50, y: 60 }, { yPercent: -50, y: 0, duration: 0.24 }, 0.36)
          .fromTo(find("[data-word]"), { opacity: 0.2 }, { opacity: 1, duration: 0.1, stagger: 0.035 }, 0.46)
          .set({}, {}, 1);

        // The scene fades while Skills slides over it.
        gsap.to(find("[data-scene]"), {
          opacity: 0,
          ease: smooth,
          scrollTrigger: {
            trigger: section.current,
            start: () => `top+=${window.innerHeight * 2} top`,
            end: () => `top+=${window.innerHeight * 2.8} top`,
            scrub,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: section },
  );

  const aimLight = (x: number, y: number) => {
    gsap.to(lit.current, { "--mx": `${x}%`, "--my": `${y}%`, duration: 0.9, ease: "power3.out", overwrite: "auto" });
  };

  const followPointer = (event: PointerEvent) => {
    if (!photo.current || event.pointerType === "touch" || !window.matchMedia(media.wide).matches) return;

    const box = photo.current.getBoundingClientRect();
    aimLight(
      clamp(18, 82, ((event.clientX - box.left) / box.width) * 100),
      clamp(12, 78, ((event.clientY - box.top) / box.height) * 100),
    );
  };

  return (
    <section ref={section} className={styles.intro}>
      <span id="about" className={styles.anchor} />
      <div className={styles.stage}>
        <div data-scene className={styles.scene}>
          <div
            className={styles.hero}
            onPointerMove={followPointer}
            onPointerLeave={() => aimLight(restingLight.x, restingLight.y)}
          >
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
