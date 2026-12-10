import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/Blocks";
import { getProject, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} (${project.company})`,
    description: project.summary,
    openGraph: { images: [project.hero.src] },
  };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <header className="container-page pt-12 sm:pt-16">
        <Link href="/#work" className="t-ui text-muted transition-colors hover:text-ink">
          ← All work
        </Link>
        <p className="t-label mt-12">
          {project.company} · {project.category}
        </p>
        <h1 className="t-display mt-4 max-w-[20ch]">{project.title}</h1>
        <p className="t-lead mt-6 max-w-[62ch]">{project.intro}</p>

        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 lg:grid-cols-4">
          {project.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="t-label">{fact.label}</dt>
              <dd className="t-ui mt-2 text-[15px] leading-snug">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="container-page mt-12 sm:mt-16">
        <div className="overflow-hidden rounded-2xl bg-tint">
          <Image
            src={project.hero.src}
            alt={project.hero.alt}
            width={project.hero.width}
            height={project.hero.height}
            priority
            sizes="(min-width: 1280px) 1200px, 95vw"
            className="h-auto w-full"
          />
        </div>
      </div>

      <div className="container-page mt-8 flex flex-col">
        {project.sections.map((section) => (
          <section
            key={section.title}
            className="grid gap-6 border-t border-line py-14 first:border-t-0 sm:py-20 lg:grid-cols-[280px_1fr] lg:gap-10"
          >
            <h2 className="t-title lg:sticky lg:top-24 lg:self-start">{section.title}</h2>
            <div className="min-w-0">
              <Blocks blocks={section.blocks} />
            </div>
          </section>
        ))}
      </div>

      <footer className="container-page pb-24 sm:pb-32">
        <Link
          href={`/work/${next.slug}`}
          className="group block rounded-2xl bg-surface px-6 py-10 sm:px-14 sm:py-14"
        >
          <p className="t-label">Next project · {next.company}</p>
          <p className="t-heading mt-3 flex items-baseline gap-4">
            {next.title}
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </p>
        </Link>
        <div className="mt-8 flex flex-wrap gap-6">
          <Link href="/#work" className="t-ui link-underline">
            Back to all work
          </Link>
          <Link href="/#contact" className="t-ui link-underline">
            Get in touch
          </Link>
        </div>
      </footer>
    </article>
  );
}
