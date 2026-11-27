import Link from "next/link";
import { notFound } from "next/navigation";
import Carousel from "@/components/Carousel";
import EventCards from "@/components/EventCards";
import { site, categories } from "@/data/site";
import { categorySlides } from "@/lib/images";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export function generateMetadata({ params }) {
  const cat = categories.find((c) => c.slug === params.category);
  if (!cat) return {};
  return { title: cat.title, description: cat.blurb };
}

export default function CategoryPage({ params }) {
  const index = categories.findIndex((c) => c.slug === params.category);
  if (index === -1) notFound();
  const cat = categories[index];
  const next = categories[(index + 1) % categories.length];
  const prev = categories[(index - 1 + categories.length) % categories.length];

  return (
    <>
      <div className="wrap page page-head">
        <p className="crumb">
          <Link href="/#work">All work</Link>
        </p>
        <h1 className="page-title">{cat.title}</h1>
        <p className="lede">{cat.blurb}</p>
      </div>

      <Carousel
        title={`Best of ${cat.title.toLowerCase()}`}
        slides={categorySlides(cat)}
      />

      <section className="section wrap">
        <h2 className="section-title">Choose an event</h2>
        <EventCards category={cat} />
      </section>

      <nav className="wrap cat-pager" aria-label="Other categories">
        <Link href={`/work/${prev.slug}`}>Previous: {prev.title}</Link>
        <Link href={`/work/${next.slug}`}>Next: {next.title}</Link>
      </nav>
    </>
  );
}
