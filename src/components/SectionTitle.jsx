function SectionTitle({ eyebrow, title, description }) {
  return (
    <header className="mb-8 sm:mb-10">
      {eyebrow ? <span className="section-tag">{eyebrow}</span> : null}
      <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {description}
        </p>
      ) : null}
    </header>
  );
}

export default SectionTitle;
