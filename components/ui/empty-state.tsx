import Link from "next/link";

type EmptyStateProps = {
  title: string;
  description: string;
  ctaHref: string;
  ctaLabel: string;
};

export function EmptyState({ title, description, ctaHref, ctaLabel }: EmptyStateProps) {
  return (
    <div className="empty-state panel">
      <p className="eyebrow">Nothing to show yet</p>
      <h2>{title}</h2>
      <p className="supporting-text">{description}</p>
      <Link className="button button-primary" href={ctaHref}>
        {ctaLabel}
      </Link>
    </div>
  );
}
