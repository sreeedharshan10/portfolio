/* Small shared pieces: tags, project cards, page header. */

export function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((t) => <span className="tag" key={t}>{t}</span>)}
    </div>
  );
}

/** Props that make an element fade up when scrolled into view (see useReveal). */
export const reveal = (i = 0) => ({ "data-reveal": "", style: { "--d": `${i * 120}ms` } });

/** "AI / LLM" → "ai-llm" (used as the mono category label). */
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function ProjectCard({ project, index }) {
  return (
    <article className="card" {...reveal(index % 3)}>
      {project.image && <img className="card__img" src={project.image} alt="" loading="lazy" />}
      <p className="card__cat">{slug(project.cat)}</p>
      <h3 className="card__title">{project.title}</h3>
      <p className="card__desc">{project.desc}</p>
      <Tags items={project.tags} />
      <a className="card__link" href={project.link || "#/projects"}>view case study →</a>
    </article>
  );
}

/** Page header. The title text is the ripple's anchor on inner pages. */
export function PageHead({ eyebrow, title, lede, titleClass = "" }) {
  return (
    <div className="page-head">
      <p className="eyebrow"><span className="accent">$</span> cd {eyebrow}</p>
      <h1 className={`page-title ${titleClass}`.trim()} tabIndex={-1}>
        <span data-ripple-anchor>{title}</span>
      </h1>
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}
