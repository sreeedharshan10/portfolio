import SITE from "../content.js";
import { PageHead, Tags, reveal } from "../components/ui.jsx";

export default function Experience() {
  const last = SITE.jobs.length - 1;
  return (
    <>
      <PageHead eyebrow="~/experience" title="Experience" lede="Where I have worked and studied, most recent first." />
      <div className="page-body">
        <div className="timeline">
          {SITE.jobs.map((j, i) => (
            <div className="job" key={i} {...reveal(0)}>
              <div className="job__when">{j.when}</div>
              <div className="job__track">
                <span className="job__dot" />
                {i !== last && <span className="job__line" />}
              </div>
              <div className="job__body">
                <h3 className="job__role">{j.role}</h3>
                <span className="job__org">{j.org}</span>
                <ul className="job__points">
                  {j.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <Tags items={j.tags} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
