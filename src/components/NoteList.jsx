import { formatDate } from "../notes.js";
import { reveal } from "./ui.jsx";

/** Rows of posts: date · title · arrow. Used on the Notes page and on Home. */
export default function NoteList({ notes }) {
  return (
    <ol className="notes">
      {notes.map((n, i) => (
        <li key={n.slug} {...reveal(Math.min(i, 4))}>
          <a className="note" href={`#/notes/${n.slug}`}>
            <time className="note__date" dateTime={n.date}>{formatDate(n.date)}</time>
            <span className="note__title">
              {n.title}
              {n.draft && <span className="note__draft">draft</span>}
            </span>
            <span className="note__arrow" aria-hidden="true">→</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
