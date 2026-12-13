import type { TechnologyId } from "./technologies";

export const skillGroups: { title: string; skills: TechnologyId[] }[] = [
  { title: "Languages", skills: ["javascript", "typescript", "html5", "css", "cplusplus", "python"] },
  { title: "Front-end", skills: ["react", "nextdotjs", "redux", "reactrouter"] },
  { title: "Styling", skills: ["tailwindcss", "sass", "bootstrap", "mui", "shadcnui"] },
  { title: "Back-end", skills: ["nodedotjs", "supabase", "postgresql"] },
  { title: "Tools", skills: ["git", "github", "vercel", "cloudflare"] },
];
