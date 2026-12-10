import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";

type Variant = "featured" | "default";

const cover: Record<Variant, string> = {
  featured:
    "aspect-[4/3] px-6 pt-8 sm:aspect-auto sm:h-[440px] sm:px-16 sm:pt-12 lg:h-[560px] lg:px-24 lg:pt-16",
  default: "aspect-[4/3] px-6 pt-6 sm:aspect-auto sm:h-[380px] sm:px-10 sm:pt-10",
};

export function ProjectCard({
  project,
  variant = "default",
  priority = false,
}: {
  project: Project;
  variant?: Variant;
  priority?: boolean;
}) {
  return (
    <Link href={`/work/${project.slug}`} className="group block rounded-2xl">
      <div
        className={`overflow-hidden rounded-2xl bg-tint ${cover[variant]}`}
      >
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          priority={priority}
          sizes={
            variant === "featured"
              ? "(min-width: 1280px) 1008px, 90vw"
              : "(min-width: 1280px) 520px, (min-width: 810px) 45vw, 90vw"
          }
          className="mx-auto h-auto w-full rounded-t-lg object-cover object-top shadow-[0_1px_2px_rgba(22,21,20,0.06),0_12px_40px_rgba(22,21,20,0.10)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
        />
      </div>
      <div className="mt-5 max-w-2xl">
        <p className="t-label">
          {project.company} · {project.year}
        </p>
        <h3 className="t-title mt-2">{project.title}</h3>
        <p className="t-body mt-2">{project.summary}</p>
      </div>
    </Link>
  );
}

export function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-t border-line py-6 sm:grid-cols-[200px_1fr_auto]"
    >
      <span className="t-ui">{project.company}</span>
      <span className="t-ui order-last col-span-2 text-muted sm:order-none sm:col-span-1">
        {project.summary}
      </span>
      <span className="t-ui flex items-center gap-3 text-muted">
        {project.year}
        <span
          aria-hidden
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      </span>
    </Link>
  );
}
