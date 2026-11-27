import ContentCards from "@/components/ContentCards";
import { site, contentIntro } from "@/data/site";

export const metadata = {
  title: "Content creation",
  description: `Short videos and behind-the-scenes content by ${site.name}.`,
};

export default function ContentCreation() {
  return (
    <div className="wrap page">
      <h1 className="page-title">Content creation</h1>
      <p className="lede">{contentIntro}</p>
      <ContentCards />
    </div>
  );
}
