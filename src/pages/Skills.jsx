import SITE from "../content.js";
import { PageHead, Tags, reveal } from "../components/ui.jsx";

export default function Skills() {
  return (
    <>
      <PageHead
        eyebrow="~/skills"
        title="Skills & stack"
        lede="The tools I reach for across the data lifecycle, from ingestion to deployed models."
      />
      <div className="page-body skills">
        <div className="skill-groups">
          {SITE.skillGroups.map((g, i) => (
            <div className="panel skill" key={g.title} {...reveal(i % 2)}>
              <h3 className="skill__title">{g.title}</h3>
              <div className="rule" />
              <Tags items={g.items} />
            </div>
          ))}
        </div>
        <div className="panel learning" {...reveal(0)}>
          <span>$ currently --learning</span>
          <span>{SITE.learning}</span>
        </div>
      </div>
    </>
  );
}
