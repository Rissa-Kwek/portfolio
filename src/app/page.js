import Link from "next/link";
import Picture from "@/components/Picture";
import Carousel from "@/components/Carousel";
import ContentCards from "@/components/ContentCards";
import { site, categories } from "@/data/site";
import {
  listImages,
  firstNamed,
  placeholders,
  categoryCover,
} from "@/lib/images";

export default function Home() {
  const rootImages = listImages([], site.name);
  const cover = firstNamed(rootImages, "cover") ?? { placeholder: true, tone: 4, label: "Your cover image goes here", alt: "Cover image placeholder" };

  const featured = listImages(["featured"], "Selected work");
  const slides = featured.length ? featured : placeholders(6);

  const [first, ...rest] = site.name.split(" ");

  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <Picture item={cover} priority sizes="100vw" />
        </div>
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-text">
          <h1>
            <span>{first}</span>
            <span>{rest.join(" ")}</span>
          </h1>
          <p>
            {site.role}, {site.location}
          </p>
        </div>
      </section>

      <Carousel
        title={site.homeFeaturedTitle}
        slides={slides}
      />

      <section className="section wrap" id="work">
        <h2 className="section-title">{site.homeBrowseTitle}</h2>
        <ul className="cat-list">
          {categories.map((cat) => {
            const thumb = categoryCover(cat);
            return (
              <li key={cat.slug}>
                <Link href={`/work/${cat.slug}`} className="cat-row">
                  <span className="cat-name">{cat.title}</span>
                  <span className="cat-count">
                    {cat.events.length}{" "}
                    {cat.events.length === 1 ? "event" : "events"}
                  </span>
                  <span className="cat-thumb">
                    <Picture
                      item={thumb ?? { placeholder: true, tone: 2, label: "", alt: "" }}
                      sizes="160px"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2 className="section-title">{site.homeContentTitle}</h2>
          <Link href="/content-creation" className="text-link">
            See all content
          </Link>
        </div>
        <p className="lede">{site.homeContentIntro}</p>
        <ContentCards limit={3} />
      </section>
    </>
  );
}
