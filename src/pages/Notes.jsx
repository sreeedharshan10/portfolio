import { NOTES } from "../notes.js";
import { PageHead, reveal } from "../components/ui.jsx";
import NoteList from "../components/NoteList.jsx";
import NotePost from "./NotePost.jsx";

/* #/notes → list of posts, grouped by year. #/notes/<slug> → one post. */
export default function Notes({ slug }) {
  if (slug) return <NotePost slug={slug} />;

  const byYear = [];
  for (const n of NOTES) {
    const year = n.date.slice(0, 4) || "undated";
    const group = byYear[byYear.length - 1];
    if (group && group.year === year) group.notes.push(n);
    else byYear.push({ year, notes: [n] });
  }

  return (
    <>
      <PageHead
        eyebrow="~/notes"
        title="Sree’s Notes"
        lede="Writing on data engineering, machine learning and AI engineering: what I build, what breaks and what I learn."
      />
      <div className="page-body">
        <div className="panel notes-panel" {...reveal(0)}>
          <div className="notes-panel__bar"><b>$</b>ls -lt ./notes</div>
          {NOTES.length === 0 ? (
            <p className="notes-empty">Nothing published yet. The first notes are on their way.</p>
          ) : (
            byYear.map((g) => (
              <div key={g.year}>
                <p className="notes-year">{g.year}</p>
                <NoteList notes={g.notes} />
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
