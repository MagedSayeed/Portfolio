"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project, Screens } from "@/data/projects";
import styles from "./work.module.css";

type Language = "en" | "ar";

const languages: { id: Language; label: string }[] = [
  { id: "en", label: "English" },
  { id: "ar", label: "العربية" },
];

/** Real screenshots of a project. Bilingual projects can be seen in both languages. */
export function ProjectScreens({ project }: { project: Project }) {
  const [language, setLanguage] = useState<Language>("en");
  const { screens, arabicScreens } = project;
  const views: { id: Language; screens: Screens }[] = [
    { id: "en", screens },
    ...(arabicScreens ? [{ id: "ar" as const, screens: arabicScreens }] : []),
  ];

  // Every screen loads early, after the more urgent files, so nothing pops in while scrolling or switching.
  return (
    <div className={styles.shots} data-single={arabicScreens ? undefined : ""}>
      <div data-screen className={styles.screen}>
        {views.map((view) => (
          <Image
            key={view.id}
            src={view.screens.desktop}
            alt={view.screens.desktopAlt}
            fill
            sizes="(max-width: 820px) 100vw, 60vw"
            loading="eager"
            fetchPriority="low"
            className={view.id === language ? undefined : "invisible"}
          />
        ))}
      </div>

      {arabicScreens && (
        <div className={styles.languages} role="group" aria-label="Store language shown">
          {languages.map(({ id, label }) => (
            <button key={id} type="button" lang={id} aria-pressed={id === language} onClick={() => setLanguage(id)}>
              {label}
            </button>
          ))}
        </div>
      )}

      {views.map((view) => (
        <Image
          key={view.id}
          data-phone
          src={view.screens.phone}
          alt={view.screens.phoneAlt}
          width={780}
          height={1688}
          sizes="(max-width: 820px) 24vw, 14vw"
          loading="eager"
          fetchPriority="low"
          className={`${styles.phone} ${view.id === language ? "" : "invisible"}`}
        />
      ))}
    </div>
  );
}
