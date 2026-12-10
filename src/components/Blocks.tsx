import Image from "next/image";
import type { Block, Img } from "@/content/types";

function Figure({ image, sizes }: { image: Img; sizes: string }) {
  return (
    <a
      href={image.src}
      target="_blank"
      rel="noopener"
      aria-label={`Open full size: ${image.alt}`}
      className="block cursor-zoom-in overflow-hidden rounded-xl bg-tint"
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        className="h-auto w-full"
      />
    </a>
  );
}

function Caption({ text }: { text?: string }) {
  if (!text) return null;
  return <figcaption className="t-body mt-3 text-sm">{text}</figcaption>;
}

const gridCols = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return (
              <p key={i} className="t-body max-w-[68ch] text-[17px]">
                {block.text}
              </p>
            );
          case "list":
            return (
              <ul key={i} className="flex max-w-[68ch] flex-col gap-2">
                {block.items.map((item) => (
                  <li key={item} className="t-body flex gap-3 text-[17px]">
                    <span aria-hidden className="mt-[11px] size-1.5 shrink-0 rounded-full bg-muted" />
                    {item}
                  </li>
                ))}
              </ul>
            );
          case "image":
            return (
              <figure key={i} className="my-4">
                <Figure image={block.image} sizes="(min-width: 1280px) 1200px, 95vw" />
                <Caption text={block.caption} />
              </figure>
            );
          case "imagePair":
            return (
              <figure key={i} className="my-4">
                <div className="grid items-start gap-4 sm:grid-cols-2">
                  {block.images.map((image) => (
                    <Figure
                      key={image.src}
                      image={image}
                      sizes="(min-width: 1280px) 600px, (min-width: 640px) 48vw, 95vw"
                    />
                  ))}
                </div>
                <Caption text={block.caption} />
              </figure>
            );
          case "stats":
            return (
              <dl
                key={i}
                className="my-2 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]"
              >
                {block.items.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1 bg-surface p-6">
                    <dt className="t-label">{item.label}</dt>
                    <dd className="t-title mt-1">{item.value}</dd>
                    {item.note && <dd className="t-body text-sm">{item.note}</dd>}
                  </div>
                ))}
              </dl>
            );
          case "cards":
            return (
              <ul
                key={i}
                className={`my-2 grid gap-4 ${gridCols[block.columns ?? 3]}`}
              >
                {block.items.map((item) => (
                  <li
                    key={item.title}
                    className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-6"
                  >
                    {item.eyebrow && <p className="t-label">{item.eyebrow}</p>}
                    <h3 className="text-[17px] leading-snug font-semibold">{item.title}</h3>
                    {item.body && <p className="t-body text-[15px]">{item.body}</p>}
                    {item.points && (
                      <ul className="flex flex-col gap-2">
                        {item.points.map((point) => (
                          <li key={point} className="t-body text-[15px]">
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            );
        }
      })}
    </div>
  );
}
