import Link from "next/link";
import Picture from "./Picture";
import { eventCover, placeholders } from "@/lib/images";

// "Choose an event" grid shown on each category page.
export default function EventCards({ category }) {
  return (
    <ul className="cards">
      {category.events.map((ev, i) => {
        const cover = eventCover(category, ev) ?? placeholders(i + 1)[i];
        return (
          <li key={ev.slug}>
            <Link href={`/work/${category.slug}/${ev.slug}`} className="card">
              <div className="thumb">
                <Picture
                  item={cover}
                  sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                />
              </div>
              <h3>{ev.title}</h3>
              <p>
                {[ev.date, ev.location].filter(Boolean).join(", ")}
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
