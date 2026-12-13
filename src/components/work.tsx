"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { projects } from "@/data/projects";
import { technologies } from "@/data/technologies";
import { gsap, media, smooth, useGSAP } from "@/lib/motion";
import { scrollScene, screensFrom } from "@/lib/scroll-scene";
import { ProjectLogo } from "./project-logo";
import { ProjectScreens } from "./project-screens";
import { TechnologyIcon } from "./technology-icon";
import styles from "./work.module.css";

/** Work experience: a sideways carousel, moved by the names, the arrow keys or a swipe. */
export function Work() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useGSAP(
    () => {
      gsap.matchMedia().add(media.wide, () => {
        if (!section.current) return;
        const entrance = gsap
          .timeline({ paused: true, defaults: { ease: smooth, duration: 1 } })
          .fromTo("[data-screen]", { y: 70, scale: 0.88 }, { y: 0, scale: 1 }, 0)
          .fromTo("[data-phone]", { y: 190 }, { y: 0 }, 0);

        return scrollScene(screensFrom(section.current, -0.8, 0), (progress) => entrance.progress(progress));
      });
    },
    { scope: section },
  );

  const scrollToProject = useCallback((index: number, behavior: ScrollBehavior) => {
    const element = track.current;
    element?.scrollTo({ left: index * element.clientWidth, behavior });
  }, []);

  const show = (index: number) => {
    const next = (index + projects.length) % projects.length;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setCurrent(next);
    scrollToProject(next, calm ? "auto" : "smooth");
  };

  const handleKeys = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    show(current + (event.key === "ArrowRight" ? 1 : -1));
  };

  // After a swipe, mark the project that came to rest.
  useEffect(() => {
    const element = track.current;
    if (!element) return;

    let timer = 0;
    const settle = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setCurrent(Math.round(element.scrollLeft / element.clientWidth)), 120);
    };

    element.addEventListener("scroll", settle, { passive: true });
    return () => {
      window.clearTimeout(timer);
      element.removeEventListener("scroll", settle);
    };
  }, []);

  // Keep the same project in view when the window changes size.
  useEffect(() => {
    const keepPlace = () => scrollToProject(current, "instant");

    window.addEventListener("resize", keepPlace);
    return () => window.removeEventListener("resize", keepPlace);
  }, [current, scrollToProject]);

  return (
    <section
      ref={section}
      id="work"
      aria-labelledby="work-title"
      className="px-page relative z-2 flex min-h-[max(100svh,660px)] flex-col bg-night pt-[clamp(88px,12.5vh,130px)] pb-[clamp(24px,4vh,44px)] max-[820px]:min-h-0 max-[820px]:pt-[30px] max-[820px]:pb-[60px] min-[821px]:[@media(max-height:779px)]:pt-[78px] min-[821px]:[@media(max-height:779px)]:pb-5"
    >
      <h2 id="work-title" className="section-title">
        Work experience
      </h2>

      <div role="group" aria-label="Choose a project" onKeyDown={handleKeys} className="mt-2.5 flex items-center gap-[26px]">
        {projects.map(({ id, name }, index) => (
          <button
            key={id}
            type="button"
            aria-current={index === current}
            onClick={() => show(index)}
            className="inline-flex min-h-11 items-center gap-[9px] text-[17px] leading-none font-medium opacity-50 transition-opacity duration-300 hover:opacity-80 aria-[current=true]:opacity-100"
          >
            <ProjectLogo id={id} />
            {name}
          </button>
        ))}
      </div>

      <div ref={track} className={styles.track}>
        {projects.map((project, index) => (
          <article key={project.id} aria-label={project.name} inert={index !== current} className={styles.slide}>
            <div className={styles.info}>
              <h3 className="text-[30px] leading-[1.15] font-medium tracking-[-0.025em]">{project.name}</h3>
              <p className={styles.role}>{project.role}</p>
              <p className={styles.role}>{project.period}</p>
              <p className={styles.summary}>{project.summary}</p>
              <a href={project.link.href} target="_blank" rel="noopener" className="btn btn-light">
                {project.link.label}
              </a>
            </div>

            <ProjectScreens project={project} />

            <ul
              aria-label="Built with"
              className={styles.technologies}
              data-few={project.technologies.length < 6 ? "" : undefined}
            >
              {project.technologies.map((id) => (
                <li key={id}>
                  <TechnologyIcon id={id} />
                  {technologies[id].name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
