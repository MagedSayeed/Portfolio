import { navigation, site } from "@/data/site";

export function SiteHeader() {
  return (
    <header className="px-page fixed inset-x-0 top-0 z-20 flex justify-between bg-linear-to-b from-night from-62% to-transparent pt-[26px] pb-[30px] text-base phone:absolute phone:bg-none phone:py-5 max-[560px]:text-[min(16px,3.9vw)]">
      {/* A plain link, so that "#" always returns to the very top. */}
      <a href="#" className="max-[560px]:hidden">
        {site.name}
      </a>
      <nav aria-label="Main" className="flex gap-[30px] phone:gap-[clamp(6px,2vw,18px)] max-[560px]:flex-1 max-[560px]:justify-between">
        {navigation.map(({ label, href }) => (
          <a key={href} href={href} className="whitespace-nowrap transition-colors hover:text-peach max-[560px]:py-1.5">
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
