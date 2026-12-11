import AIArtwork from "./AIArtwork";

export default function PageHero({
  variant,
  eyebrow,
  title,
  description,
  children,
  artwork,
  t = {},
}) {
  return (
    <section className="innerhero">
      <div className="wrap page-hero-grid">
        <div className="page-hero-copy">
          {eyebrow && <div className="eyebrow">{eyebrow}</div>}
          <h1>{title}</h1>
          {description && <p>{description}</p>}
          {children}
        </div>
        {artwork || <AIArtwork variant={variant} title={title} labels={t} />}
      </div>
    </section>
  );
}
