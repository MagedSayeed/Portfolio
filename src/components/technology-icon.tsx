import { technologies, type TechnologyId } from "@/data/technologies";

export function TechnologyIcon({ id, className }: { id: TechnologyId; className?: string }) {
  const technology = technologies[id];

  if ("icon" in technology) {
    const Icon = technology.icon;
    return <Icon color={technology.color} aria-hidden="true" className={className} />;
  }

  return (
    <svg viewBox="0 0 24 24" fill={technology.color} aria-hidden="true" className={className}>
      <path d={technology.path} />
    </svg>
  );
}
