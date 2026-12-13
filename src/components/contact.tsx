import { Mail, Phone } from "lucide-react";
import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { ContactChat } from "./contact-chat";

const links = [
  { name: "Email", label: site.email, href: `mailto:${site.email}`, icon: <Mail strokeWidth={1.7} aria-hidden="true" />, external: false },
  { name: "Phone", ...site.phone, icon: <Phone strokeWidth={1.7} aria-hidden="true" />, external: false },
  { name: "LinkedIn", ...site.linkedIn, icon: <LinkedInIcon />, external: true },
  { name: "GitHub", ...site.gitHub, icon: <GitHubIcon />, external: true },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="px-page grid min-h-svh grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center gap-x-[clamp(50px,8vw,130px)] gap-y-10 bg-night pt-[clamp(90px,15vh,150px)] pb-[clamp(40px,7vh,80px)] phone:block phone:min-h-0 phone:pt-[60px]"
    >
      <div>
        <h2
          id="contact-title"
          className="text-[clamp(44px,min(6.2vw,11.5vh),100px)] leading-none tracking-[-0.05em] text-balance"
        >
          Let’s work together
        </h2>
        <p className="mt-6 mb-[clamp(26px,5vh,48px)] max-w-[27em] text-muted">
          Have a job or a project in mind? Send me a message.
        </p>
        <ul className="grid gap-1">
          {links.map(({ name, label, href, icon, external }) => (
            <li key={name}>
              <a
                href={href}
                aria-label={`${name}: ${label}`}
                {...(external && { target: "_blank", rel: "noopener" })}
                className="inline-flex min-h-[46px] items-center gap-4 wrap-anywhere transition-colors hover:text-peach [&>svg]:size-[21px] [&>svg]:flex-none"
              >
                {icon}
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <ContactChat />
    </section>
  );
}
