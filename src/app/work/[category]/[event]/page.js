import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { categories } from "@/data/site";
import { listImages, placeholders } from "@/lib/images";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.flatMap((c) =>
    c.events.map((e) => ({ category: c.slug, event: e.slug }))
  );
}

function find(params) {
  const cat = categories.find((c) => c.slug === params.category);
  const ev = cat?.events.find((e) => e.slug === params.event);
  return { cat, ev };
}

export function generateMetadata({ params }) {
  const { cat, ev } = find(params);
  if (!ev) return {};
  return {
    title: `${ev.title}, ${cat.title}`,
    description: ev.description,
  };
}

export default function EventPage({ params }) {
  const { cat, ev } = find(params);
  if (!cat || !ev) notFound();

  const found = listImages([cat.slug, ev.slug], ev.title);
  const photos = found.length ? found : placeholders(9);

  return (
    <div className="wrap page">
      <p className="crumb">
        <Link href="/#work">All work</Link>
        <span aria-hidden="true"> / </span>
        <Link href={`/work/${cat.slug}`}>{cat.title}</Link>
      </p>
      <h1 className="page-title">{ev.title}</h1>
      <p className="meta">
        {[ev.date, ev.location].filter(Boolean).join(", ")}
      </p>
      {ev.description && <p className="lede">{ev.description}</p>}

      <Gallery photos={photos} />

      <p className="back-row">
        <Link className="text-link" href={`/work/${cat.slug}`}>
          More {cat.title.toLowerCase()} events
        </Link>
      </p>
    </div>
  );
}
