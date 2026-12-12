import { Container } from "@/components/Container";

const audiences = [
  { title: "Founders", description: "Scope a first version and put it in front of real users." },
  { title: "Small teams", description: "Build an internal tool for the work your existing software doesn’t cover." },
  { title: "Product teams", description: "Prototype a feature or build a focused addition to an existing product." },
  { title: "Independent businesses", description: "Turn a manual customer experience into something people can do online." },
];

export function Audience() {
  return (
    <section id="audience" tabIndex={-1} aria-labelledby="audience-heading" className="section-shell audience-section">
      <Container className="section-grid">
        <div><p className="eyebrow">05 / WHO WE WORK WITH</p><p className="audience-aside">Start with a clear brief or a problem you’re still working through.</p></div>
        <div><h2 id="audience-heading" className="section-title">For founders and small teams.</h2><ul className="audience-list">{audiences.map((audience, index) => <li key={audience.title}><span className="audience-number" aria-hidden="true">0{index + 1}</span><div><h3>{audience.title}</h3><p>{audience.description}</p></div></li>)}</ul></div>
      </Container>
    </section>
  );
}
