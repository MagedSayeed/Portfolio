import Image from "next/image";
import type { Project } from "@/data/projects";

export function ProjectLogo({ id }: { id: Project["id"] }) {
  const ring = "size-[30px] flex-none rounded-full shadow-[0_0_0_1px_var(--color-edge)]";

  if (id === "gamezone") {
    return (
      <Image
        src="/images/projects/gamezone-logo.png"
        alt=""
        width={48}
        height={48}
        className={`${ring} bg-[#10131f] object-contain p-[3px]`}
      />
    );
  }

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={ring}>
      <circle cx="32" cy="32" r="32" fill="#17130f" />
      <circle cx="32" cy="32" r="16.5" fill="none" stroke="#f7f2ea" strokeWidth="8.5" />
      <circle cx="46.5" cy="46.5" r="4.5" fill="#c8a16b" stroke="#17130f" strokeWidth="2" />
    </svg>
  );
}
