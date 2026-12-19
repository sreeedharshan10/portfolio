import SITE from "../content.js";
import { ProjectCard, reveal } from "../components/ui.jsx";
import NoteList from "../components/NoteList.jsx";
import { NOTES } from "../notes.js";

export default function Home() {
  const [first, ...rest] = SITE.name.split(" ");
  return (
    <>
      <section className="hero">
        <div className="hero__text">
          <p className="prompt"><span className="accent">$</span> whoami</p>
          <h1 className="hero__name" tabIndex={-1}>
            {first}
            {rest.length > 0 && <><br />{rest.join(" ")}</>}
            <span className="cursor" aria-hidden="true">_</span>
          </h1>
          <p className="hero__roles">{SITE.roles}</p>
          <p className="hero__intro">{SITE.intro}</p>
          <div className="actions">
            <a className="btn btn--primary" href="#/projects">view projects →</a>
            <a className="btn btn--ghost" href="#/contact">get in touch</a>
          </div>
        </div>

        {/* the ripple starts behind this window */}
        <div className="window hero__window" data-ripple-anchor>
          <div className="window__bar">
            <span className="window__dot" /><span className="window__dot" /><span className="window__dot" />
            <span className="window__title">about.md</span>
          </div>
          <div className="window__body">
            <p className="cmd"><b>$</b> cat about.md</p>
            <p className="window__bio">{SITE.about.bio}</p>
            {SITE.about.facts.map((f) => (
              <div key={f.k}>
                <p className="cmd"><b>$</b> cat {f.k}</p>
                <p className="out">{f.v}</p>
              </div>
            ))}
            <p className="cmd"><b>$</b> ls ./stack</p>
            <p className="out out--stack">{SITE.about.stack.join("  ")}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__head" {...reveal(0)}>
          <h2 className="section__title"><span className="accent">#</span> featured_projects</h2>
          <a className="link-quiet" href="#/projects">ls -a ./projects →</a>
        </div>
        <div className="grid-cards">
          {SITE.projects.slice(0, 3).map((p, i) => <ProjectCard key={i} project={p} index={i} />)}
        </div>
      </section>

      {NOTES.length > 0 && (
        <section className="section section--follow">
          <div className="section__head" {...reveal(0)}>
            <h2 className="section__title"><span className="accent">#</span> latest_notes</h2>
            <a className="link-quiet" href="#/notes">ls ./notes →</a>
          </div>
          <div className="panel notes-panel">
            <NoteList notes={NOTES.slice(0, 3)} />
          </div>
        </section>
      )}
    </>
  );
}
