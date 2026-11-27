import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page">
      <h1 className="page-title">Page not found</h1>
      <p className="lede">
        That page does not exist. Head back to the{" "}
        <Link className="text-link" href="/">
          home page
        </Link>{" "}
        or browse the{" "}
        <Link className="text-link" href="/#work">
          work
        </Link>
        .
      </p>
    </div>
  );
}
