import { useEffect, useState } from "react";
import { NOTES, findNote, formatDate, loadNoteHtml } from "../notes.js";

export default function NotePost({ slug }) {
  const note = findNote(slug);
  const [html, setHtml] = useState(null);

  useEffect(() => {
    let live = true;
    setHtml(null);
    loadNoteHtml(slug).then((h) => { if (live) setHtml(h); });
    return () => { live = false; };
  }, [slug]);

  if (!note) {
    return (
      <div className="page-head post-head">
        <a className="post-back" href="#/notes">← all notes</a>
        <h1 className="post-title" tabIndex={-1}><span data-ripple-anchor>Note not found</span></h1>
        <p className="lede">That note doesn’t exist, or hasn’t been published yet.</p>
      </div>
    );
  }

  // NOTES is newest first: the previous index is newer, the next is older.
  const i = NOTES.indexOf(note);
  const newer = NOTES[i - 1];
  const older = NOTES[i + 1];

  return (
    <>
      <div className="page-head post-head">
        <a className="post-back" href="#/notes">← all notes</a>
        <p className="eyebrow">
          <time dateTime={note.date}>{formatDate(note.date)}</time> · {note.minutes} min read
          {note.draft && <span className="note__draft">draft</span>}
        </p>
        <h1 className="post-title" tabIndex={-1}><span data-ripple-anchor>{note.title}</span></h1>
        {note.summary && <p className="lede">{note.summary}</p>}
      </div>
      <div className="page-body">
        {/* HTML is generated at build time from the site's own Markdown files */}
        <article className="panel prose" aria-busy={html === null} dangerouslySetInnerHTML={{ __html: html ?? "" }} />
        <nav className="post-nav" aria-label="More notes">
          {older ? <a href={`#/notes/${older.slug}`}><span>← older</span>{older.title}</a> : <span />}
          {newer ? <a className="post-nav__next" href={`#/notes/${newer.slug}`}><span>newer →</span>{newer.title}</a> : <span />}
        </nav>
      </div>
    </>
  );
}
