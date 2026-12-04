export default function SectionHeader({
  eyebrow,
  title,
  muted,
  aside
}: {
  eyebrow: string;
  title: string;
  muted?: string;
  aside?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>
          {title}
          {muted ? (
            <>
              <br />
              <span>{muted}</span>
            </>
          ) : null}
        </h2>
      </div>
      {aside ? <p className="section-aside">{aside}</p> : null}
    </div>
  );
}
