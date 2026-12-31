import { useState } from "react";
import SITE from "../content.js";
import { PageHead, ProjectCard, reveal } from "../components/ui.jsx";

const FILTERS = ["All", "Data Engineering", "Data Science", "AI / LLM"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  return (
    <>
      <PageHead
        eyebrow="~/projects"
        title="Projects"
        lede="Selected work across data platforms, machine learning and applied AI. Each one links to a short case study."
      />
      <div className="page-body">
        <div className="chips" {...reveal(0)} role="group" aria-label="Filter projects">
          {FILTERS.map((label) => (
            <button key={label} className="chip" type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>
              {label}
            </button>
          ))}
        </div>
        <div className="grid-cards" id="projects-grid">
          {SITE.projects.map((p, i) =>
            filter === "All" || p.cat === filter ? <ProjectCard key={i} project={p} index={i} /> : null
          )}
        </div>
      </div>
    </>
  );
}
