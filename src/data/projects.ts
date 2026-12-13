import type { TechnologyId } from "./technologies";

export type Screens = { desktop: string; phone: string; desktopAlt: string; phoneAlt: string };

export type Project = {
  id: "oyamii" | "gamezone";
  name: string;
  role: string;
  period: string;
  summary: string;
  link: { label: string; href: string };
  technologies: TechnologyId[];
  screens: Screens;
  /** The same screens in Arabic, for projects that support it. */
  arabicScreens?: Screens;
};

const images = "/images/projects";

export const projects: Project[] = [
  {
    id: "oyamii",
    name: "Oyamii",
    role: "Freelance full-stack developer and UI designer",
    period: "October to December 2026",
    summary: "An online clothing store for women, in Arabic and English.",
    link: { label: "Visit the store", href: "https://oyamii.shop/" },
    technologies: ["nextdotjs", "react", "typescript", "tailwindcss", "supabase", "postgresql", "cloudflare", "vercel"],
    screens: {
      desktop: `${images}/oyamii-desktop-en.webp`,
      phone: `${images}/oyamii-phone-shop-en.webp`,
      desktopAlt: "Oyamii homepage in English",
      phoneAlt: "Oyamii shop page on a phone in English",
    },
    arabicScreens: {
      desktop: `${images}/oyamii-desktop-ar.webp`,
      phone: `${images}/oyamii-phone-shop-ar.webp`,
      desktopAlt: "Oyamii homepage in Arabic",
      phoneAlt: "Oyamii shop page on a phone in Arabic",
    },
  },
  {
    id: "gamezone",
    name: "GameZone",
    role: "Graduation project",
    period: "January to July 2025",
    summary: "A website where players discover and download games, follow the news and create an account.",
    link: { label: "Visit the website", href: "https://game-zone-3v24.vercel.app/" },
    technologies: ["react", "tailwindcss", "bootstrap", "mui"],
    screens: {
      desktop: `${images}/gamezone-desktop.webp`,
      phone: `${images}/gamezone-phone.webp`,
      desktopAlt: "GameZone homepage",
      phoneAlt: "GameZone games page on a phone",
    },
  },
];
