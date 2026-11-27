import Picture from "./Picture";
import { content } from "@/data/site";
import { listImages, placeholders } from "@/lib/images";

// Content-creation pieces. Pass `limit` to show only the first few.
export default function ContentCards({ limit }) {
  const thumbs = listImages(["content"], "Content creation");
  const items = typeof limit === "number" ? content.slice(0, limit) : content;

  return (
    <ul className="cards content-cards">
      {items.map((item, i) => {
        const thumb =
          thumbs.find((t) => t.name === item.image) ?? placeholders(i + 1)[i];
        return (
          <li key={item.title}>
            <a
              href={item.url}
              className="card"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="thumb thumb-portrait">
                <Picture
                  item={thumb}
                  sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                />
              </div>
              <h3>{item.title}</h3>
              <p>
                {item.platform}
                {item.blurb ? `. ${item.blurb}` : ""}
              </p>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
