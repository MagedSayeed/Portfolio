import { Competitions } from "@/components/competitions";
import { Contact } from "@/components/contact";
import { Intro } from "@/components/intro";
import { SiteHeader } from "@/components/site-header";
import { Skills } from "@/components/skills";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Intro />
        <Skills />
        <Work />
        <Competitions />
        <Contact />
      </main>
    </>
  );
}
