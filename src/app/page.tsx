import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { ProjectCard, ProjectRow } from "@/components/ProjectCard";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function Home() {
  const featured = projects.filter((p) => p.tier === "featured");
  const selected = projects.filter((p) => p.tier === "selected");
  const earlier = projects.filter((p) => p.tier === "earlier");

  return (
    <>
      <section className="container-page pt-20 pb-16 sm:pt-28 sm:pb-24">
        <p className="t-ui inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[13px]">
          <span aria-hidden className="size-2 rounded-full bg-accent" />
          {site.status}
        </p>
        <h1 className="t-display mt-7 max-w-[17ch]">{site.hero.title}</h1>
        <p className="t-lead mt-6 max-w-[58ch]">{site.hero.lead}</p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            href="/#work"
            className="t-ui rounded-full bg-ink px-6 py-3.5 text-bg transition-opacity hover:opacity-85"
          >
            See selected work
          </Link>
          <Link href="/#contact" className="t-ui link-underline">
            Get in touch
          </Link>
        </div>
      </section>

      <section aria-label="Worked with" className="container-page">
        <div className="flex flex-col gap-6 border-y border-line py-8 sm:flex-row sm:items-center sm:gap-16">
          <p className="t-label shrink-0">Worked with</p>
          <ul className="flex flex-wrap items-center gap-x-12 gap-y-6">
            {site.clients.map((client) => (
              <li key={client.name}>
                <Image
                  src={client.src}
                  alt={client.name}
                  width={client.width}
                  height={client.height}
                  style={{ height: client.displayHeight, width: "auto" }}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="work" className="container-page pt-20 sm:pt-28">
        <div className="flex items-baseline justify-between gap-6">
          <h2 className="t-heading">Selected work</h2>
          <p className="t-label">2020 — 2026</p>
        </div>

        <div className="mt-10 flex flex-col gap-16 sm:mt-14">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="featured" priority />
          ))}
          <div className="grid gap-16 sm:grid-cols-2 sm:gap-8">
            {selected.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h3 className="t-label mb-4">Earlier work</h3>
          <div className="border-b border-line">
            {earlier.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="container-page grid gap-6 pt-24 sm:pt-32 lg:grid-cols-[280px_1fr] lg:gap-10"
      >
        <h2 className="t-label">About</h2>
        <div className="max-w-[760px]">
          <p className="t-title !text-[26px] sm:!text-[32px] !leading-[1.25]">{site.about.title}</p>
          <p className="t-body mt-6 text-[17px]">{site.about.body}</p>
        </div>
      </section>

      <section id="contact" className="container-page pt-24 pb-24 sm:pt-32 sm:pb-32">
        <div className="grid gap-12 rounded-2xl bg-surface px-6 py-14 sm:px-14 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="t-heading">{site.contact.title}</h2>
            <p className="t-lead mt-4 max-w-[40ch]">{site.contact.body}</p>
            <p className="t-label mt-10">Or email</p>
            <a
              href={`mailto:${site.email}`}
              className="link-underline mt-2 inline-block text-[18px] font-semibold tracking-[-0.02em] break-all sm:text-[20px]"
            >
              {site.email}
            </a>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
