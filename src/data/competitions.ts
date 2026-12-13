const images = "/images/contests";

/** The journey, from the first competition to the last. */
export const competitions = [
  {
    id: "2023-qualification",
    year: "2023",
    title: "Where it started",
    event: "ECPC qualification",
    story:
      "My first try at the Egyptian Collegiate Programming Contest, where university teams compete for a place in the finals.",
    image: `${images}/2023-qualification.jpg`,
    alt: "Maged with a group of contestants at the 2023 ECPC qualification",
    focus: "50% 65%",
  },
  {
    id: "2024-qualification",
    year: "2024",
    title: "Back for more",
    event: "ECPC qualification",
    story: "My second year. Three teammates, one computer and a set of hard problems.",
    image: `${images}/2024-qualification.jpg`,
    alt: "Maged and two teammates at their desk during the 2024 ECPC qualification",
    focus: "50% 30%",
  },
  {
    id: "2025-qualification",
    year: "2025",
    title: "The breakthrough",
    event: "ECPC qualification",
    story: "My third qualification in three years. This time, we earned our place in the finals.",
    image: `${images}/2025-qualification.jpg`,
    alt: "Maged and two teammates at their desk during the 2025 ECPC qualification",
    focus: "50% 50%",
  },
  {
    id: "2025-finals",
    year: "2025",
    title: "Into the finals",
    event: "ECPC finals",
    story: "We competed with the teams that qualified from across Egypt. The next stop was even bigger.",
    image: `${images}/2025-finals.jpg`,
    alt: "Maged with a group of contestants at the ECPC 2025 evening event",
    focus: "50% 60%",
  },
  {
    id: "2025-acpc",
    year: "2025",
    title: "Honorable Mention",
    event: "ACPC, 12 to 16 December",
    story:
      "We competed at the Africa and Arab Collegiate Programming Championship. From my first qualification to here took two years.",
    image: `${images}/2025-acpc.jpg`,
    alt: "Maged and two teammates in orange shirts at their desk during ACPC 2025",
    focus: "50% 40%",
  },
] as const;
