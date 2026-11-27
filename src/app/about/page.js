import Link from "next/link";
import Picture from "@/components/Picture";
import { site, about, categories } from "@/data/site";
import { listImages, firstNamed } from "@/lib/images";

export const metadata = {
  title: "About me",
  description: `About ${site.name}, ${site.role} in ${site.location}.`,
};

export default function About() {
  const portrait =
    firstNamed(listImages([], `Portrait of ${site.name}`), "about") ?? {
      placeholder: true,
      tone: 1,
      label: "Your portrait goes here",
      alt: "Portrait placeholder",
    };

  return (
    <div className="wrap page about">
      <div className="about-grid">
        <div className="about-photo">
          <Picture item={portrait} priority sizes="(max-width: 900px) 100vw, 40vw" />
        </div>
        <div className="about-text">
          <h1 className="page-title">{about.heading}</h1>
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p>
            <a className="text-link" href={`mailto:${site.email}`}>
              Email {site.name}
            </a>
          </p>
          <h2 className="mini-title">Explore the work</h2>
          <ul className="about-links">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/work/${c.slug}`}>{c.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/content-creation">Content creation</Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
