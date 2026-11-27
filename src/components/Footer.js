import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap">
        <p className="footer-lead">Have a shoot in mind?</p>
        <a className="footer-mail" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <div className="footer-meta">
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">
            Instagram {site.instagramHandle}
          </a>
          <span>
            © {new Date().getFullYear()} {site.name}. All photographs are
            protected by copyright.
          </span>
        </div>
      </div>
    </footer>
  );
}
