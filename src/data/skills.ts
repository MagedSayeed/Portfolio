import type { TechnologyId } from "./technologies";

/** The same groups and order as "Technical Skills" in the CV. */
export const skillGroups: { title: string; skills: TechnologyId[] }[] = [
  { title: "Languages", skills: ["cplusplus", "javascript", "typescript", "sql"] },
  { title: "Front-end", skills: ["html5", "css", "nextdotjs", "react", "redux", "reactrouter"] },
  { title: "Styling", skills: ["tailwindcss", "mui", "bootstrap", "shadcnui"] },
  {
    title: "Back-end & Tools",
    skills: ["nodedotjs", "express", "restapi", "postgresql", "supabase", "nodemailer", "git", "github"],
  },
];
