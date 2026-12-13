"use client";

import { useRef } from "react";
import { skillGroups } from "@/data/skills";
import { technologies } from "@/data/technologies";
import { gsap, media, scrub, smooth, useGSAP } from "@/lib/motion";
import { TechnologyIcon } from "./technology-icon";

/** Each skill lights up in its real colours while scrolling. `--on` goes from 0 (dim) to 1 (lit). */
export function Skills() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const skills = gsap.utils.toArray<HTMLElement>("[data-skill]");
      const mm = gsap.matchMedia();

      mm.add(media.wide, () => {
        gsap.fromTo(
          skills,
          { "--on": 0 },
          {
            "--on": 1,
            ease: smooth,
            duration: 3,
            stagger: 1,
            scrollTrigger: {
              trigger: section.current,
              start: "top 28%",
              end: () => `top+=${window.innerHeight} top`,
              scrub,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      mm.add(media.phone, () => {
        skills.forEach((skill) => {
          gsap.fromTo(
            skill,
            { "--on": 0 },
            { "--on": 1, ease: smooth, scrollTrigger: { trigger: skill, start: "top 90%", end: "top 66%", scrub: true } },
          );
        });
      });
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      aria-labelledby="skills-title"
      className="relative z-2 -mt-[100vh] h-[230vh] bg-night simple:mt-0 simple:h-auto"
    >
      {/* The menu link lands where every skill is lit. */}
      <span id="skills" className="absolute top-[112vh] left-0 simple:top-0" />

      <div className="px-page sticky top-0 flex h-svh min-h-[600px] flex-col pt-[clamp(88px,12.5vh,130px)] pb-[clamp(24px,4vh,44px)] simple:relative simple:h-auto simple:min-h-0 simple:pt-[50px] simple:pb-[60px]">
        <h2 id="skills-title" className="section-title">
          Skills
        </h2>

        <div className="mt-[clamp(14px,3vh,34px)] grid min-h-0 flex-1 auto-rows-fr simple:mt-[34px] simple:auto-rows-auto">
          {skillGroups.map(({ title, skills }) => (
            <div
              key={title}
              className="grid grid-cols-[minmax(170px,0.24fr)_1fr] items-center gap-x-[30px] gap-y-2.5 border-t border-line simple:py-[26px] phone:grid-cols-1 phone:gap-y-4"
            >
              <h3 className="text-muted">{title}</h3>
              <ul className="flex flex-wrap gap-x-[clamp(22px,2.6vw,44px)] gap-y-[clamp(8px,1.7vh,16px)] phone:gap-x-[26px] phone:gap-y-3.5">
                {skills.map((id) => (
                  <li
                    key={id}
                    data-skill
                    className="flex items-center gap-3 text-[clamp(20px,min(1.95vw,3.5vh),32px)] leading-tight tracking-[-0.025em] opacity-[calc(0.24+0.76*var(--on,1))]"
                  >
                    <TechnologyIcon id={id} className="size-[1.05em] shrink-0 grayscale-[calc(1-var(--on,1))]" />
                    {technologies[id].name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
