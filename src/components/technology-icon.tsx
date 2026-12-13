import { technologies, type TechnologyId } from "@/data/technologies";

export function TechnologyIcon({ id, className }: { id: TechnologyId; className?: string }) {
  const { color, path } = technologies[id];

  return (
    <svg viewBox="0 0 24 24" fill={color} aria-hidden="true" className={className}>
      <path d={path} />
    </svg>
  );
}
