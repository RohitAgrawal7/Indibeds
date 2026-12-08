import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-hero wrap">
      <p className="eyebrow">404</p>
      <h1>That page is not in the house.</h1>
      <p className="lede">The link may be old, or the cloth may have moved. The shop is still open.</p>
      <div className="hero-actions">
        <Link className="btn btn-solid" href="/">
          Back to the bed
        </Link>
        <Link className="btn btn-line" href="/solid-bedsheets">
          Browse bedsheets
        </Link>
      </div>
    </div>
  );
}
