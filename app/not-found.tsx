import Link from "next/link";

export default function NotFound() {
  return (
    <section className="empty-state panel">
      <p className="eyebrow">Record unavailable</p>
      <h1>We couldn&apos;t find that patient.</h1>
      <p className="supporting-text">
        The patient may have been removed from local storage or the link is incomplete.
      </p>
      <Link className="button button-primary" href="/patients">
        Return to patient list
      </Link>
    </section>
  );
}
