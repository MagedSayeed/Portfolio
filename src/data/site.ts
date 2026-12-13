export const site = {
  name: "Maged Sayed",
  title: "Maged Sayed, software engineer",
  description: "Portfolio of Maged Sayed, a software engineer in Cairo who builds web apps with Next.js, React and TypeScript.",
  email: "magedsayed01@gmail.com",
  phone: { label: "+20 115 599 1667", href: "tel:+201155991667" },
  linkedIn: { label: "magedsayed01", href: "https://linkedin.com/in/magedsayed01" },
  gitHub: { label: "MagedSayeed", href: "https://github.com/MagedSayeed" },
  resume: "/Maged-Sayed-Resume.pdf",
  // Web3Forms access keys are public by design: they can only send messages to the inbox they belong to.
  formKey: "9d183c4f-9064-405d-9598-2e993d99ff39",
} as const;

export const navigation = [
  { label: "About me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Competitions", href: "#competitions" },
  { label: "Contact", href: "#contact" },
] as const;

export const about = {
  title: "I enjoy solving complex problems and learning new things.",
  paragraphs: [
    "I graduated in Computer Science from El Shorouk Academy in 2025, with a grade of Very Good with honors.",
    "I build responsive web apps with Next.js, React and TypeScript, and I coach students in competitive programming.",
  ],
} as const;
